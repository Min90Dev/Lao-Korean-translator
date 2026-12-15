// 번역/음성인식 모델을 돌리는 작업자. role=mt(번역) 또는 asr(음성 인식).
import { pipeline, env } from './lib/transformers.min.js';

env.allowLocalModels = false;
env.useWasmCache = false; // 서비스 워커가 lib/ 파일을 이미 저장해 둠
env.backends.onnx.wasm.wasmPaths = new URL('./lib/', self.location.href).href;

const role = new URL(self.location.href).searchParams.get('role') || 'mt';
const cores = navigator.hardwareConcurrency || 2;
env.backends.onnx.wasm.numThreads = self.crossOriginIsolated
  ? Math.max(1, Math.min(4, Math.floor(cores / 2)))
  : 1;

// iOS 앱(WKWebView)처럼 Cache API가 없는 곳에서는 IndexedDB에 모델을 저장
const idbCache = {
  db: null,
  open() {
    if (this.db) return this.db;
    this.db = new Promise((res, rej) => {
      const r = indexedDB.open('hanla-cache', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('files');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return this.db;
  },
  async match(key) {
    const db = await this.open();
    const v = await new Promise((res) => { const q = db.transaction('files').objectStore('files').get(String(key)); q.onsuccess = () => res(q.result); q.onerror = () => res(undefined); });
    return v ? new Response(v.blob, { headers: { 'content-type': v.type || 'application/octet-stream', 'content-length': String(v.blob.size) } }) : undefined;
  },
  async put(key, response) {
    const blob = await response.blob();
    const db = await this.open();
    await new Promise((res, rej) => { const tx = db.transaction('files', 'readwrite'); tx.objectStore('files').put({ blob, type: response.headers.get('content-type') }, String(key)); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
  },
};
if (typeof caches === 'undefined') { env.useBrowserCache = false; env.useCustomCache = true; env.customCache = idbCache; }

let pipe = null;
let modelId = null;

// Whisper가 조용한 구간에서 자주 지어내는 문장들
const HALLUCINATIONS = [
  '시청해주셔서 감사합니다', '시청해 주셔서 감사합니다', '구독과 좋아요', '구독과 좋아요 부탁드립니다',
  'mbc 뉴스', 'kbs 뉴스', '다음 영상에서 만나요', '감사합니다', '자막 제공', 'thank you', 'thanks for watching', 'you'
];
function isHallucination(t) {
  const s = t.toLowerCase().replace(/[.!?。,·…\s]+/g, ' ').trim();
  if (!s) return true;
  return HALLUCINATIONS.some((h) => s === h.replace(/[.!?。,·…\s]+/g, ' ').trim());
}

function post(type, data = {}) { self.postMessage({ type, role, ...data }); }

let mock = false; // 테스트용 가짜 모델 (?mock=1)
async function load({ model, dtype, online, mock: m }) {
  env.allowRemoteModels = online !== false;
  if (m) {
    mock = true; modelId = model;
    const c = typeof caches === 'undefined' ? idbCache : await caches.open('transformers-cache');
    for (const f of ['onnx/encoder_model_quantized.onnx', 'onnx/decoder_model_merged_quantized.onnx']) {
      for (let i = 1; i <= 4; i++) { post('progress', { model, file: f, loaded: i * 25e6, total: 100e6 }); await new Promise((r) => setTimeout(r, 60)); }
      await c.put('https://huggingface.co/' + model + '/resolve/main/' + f, new Response('x'));
    }
    pipe = async (x, o) => (role === 'asr' ? { text: '테스트 문장 ' + (x.length / 16000).toFixed(1) + '초' } : [{ translation_text: '[' + o.tgt_lang + '] ' + x }]);
    pipe.dispose = async () => {};
    post('ready', { model, threads: env.backends.onnx.wasm.numThreads });
    return;
  }
  if (pipe && modelId === model) { post('ready', { model }); return; }
  if (pipe) { try { await pipe.dispose(); } catch (e) {} pipe = null; }
  const task = role === 'asr' ? 'automatic-speech-recognition' : 'translation';
  pipe = await pipeline(task, model, {
    dtype: dtype || 'q8',
    device: 'wasm',
    progress_callback: (p) => {
      if (p.status === 'progress') post('progress', { model, file: p.file, loaded: p.loaded || 0, total: p.total || 0 });
      else if (p.status === 'done') post('filedone', { model, file: p.file });
      else if (p.status === 'ready') post('loading', { model });
    },
  });
  modelId = model;
  post('ready', { model, threads: env.backends.onnx.wasm.numThreads });
}

// 긴 글을 문장 단위로 잘라서 번역 (NLLB는 한 번에 짧은 글이 잘 됨)
function splitText(text) {
  const out = [];
  for (const line of text.split(/\n/)) {
    if (!line.trim()) { out.push({ text: '', nl: true }); continue; }
    const parts = line.match(/[^.!?。？！]+[.!?。？！]*\s*/g) || [line];
    let buf = '';
    for (const p of parts) {
      if ((buf + p).length > 220 && buf) { out.push({ text: buf.trim() }); buf = ''; }
      if (p.length > 220) {
        // 너무 긴 문장은 띄어쓰기에서 자름 (라오스어는 구절 사이에 띄어씀)
        let cur = '';
        for (const w of p.split(/(\s+)/)) {
          if ((cur + w).length > 220 && cur.trim()) { out.push({ text: cur.trim() }); cur = ''; }
          cur += w;
        }
        buf += cur;
      } else buf += p;
    }
    if (buf.trim()) out.push({ text: buf.trim() });
    out.push({ text: '', nl: true });
  }
  if (out.length && out[out.length - 1].nl) out.pop();
  return out;
}

async function translate({ id, text, src, tgt }) {
  const pieces = splitText(text);
  let result = '';
  for (const piece of pieces) {
    if (piece.nl) { result += '\n'; continue; }
    const r = await pipe(piece.text, { src_lang: src, tgt_lang: tgt, max_new_tokens: 400, repetition_penalty: 1.1 });
    const t = (Array.isArray(r) ? r[0] : r).translation_text || '';
    result += (result && !result.endsWith('\n') ? ' ' : '') + t.trim();
    post('partial', { id, text: result });
  }
  post('result', { id, text: result });
}

async function transcribe({ id, audio, language, final }) {
  const opts = { language, task: 'transcribe' };
  if (audio.length > 30 * 16000) { opts.chunk_length_s = 30; opts.stride_length_s = 5; }
  const r = await pipe(audio, opts);
  let text = (r && r.text ? r.text : '').trim();
  if (isHallucination(text)) text = '';
  post('result', { id, text, final });
}

let queue = Promise.resolve();
self.onmessage = (e) => {
  const msg = e.data;
  queue = queue.then(async () => {
    try {
      if (msg.type === 'load') await load(msg);
      else if (msg.type === 'translate') await translate(msg);
      else if (msg.type === 'transcribe') await transcribe(msg);
      else if (msg.type === 'unload') { if (pipe) await pipe.dispose(); pipe = null; modelId = null; post('unloaded'); }
    } catch (err) {
      post('error', { id: msg.id, op: msg.type, message: String(err && err.message ? err.message : err) });
    }
  });
};
post('alive', { isolated: self.crossOriginIsolated, threads: env.backends.onnx.wasm.numThreads });
