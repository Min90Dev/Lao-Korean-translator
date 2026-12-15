// 한·라 번역 — 화면, 다운로드, 텍스트 번역, 실시간 음성 번역
{
const NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const Prefs = (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) || null;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// ---------- 문구 (한국어 / 라오스어) ----------
const STR = {
  ko: {
    appName: '한·라 번역', tabText: '텍스트', tabVoice: '음성 대화', tabSetup: '다운로드·설정',
    korean: '한국어', lao: '라오스어', translate: '번역', clear: '지우기', copy: '복사', copied: '복사했어요',
    speak: '읽어주기', autoTranslate: '입력하면 바로 번역', translating: '번역 중…', outPh: '번역이 여기에 나와요',
    srcPh_ko: '번역할 한국어를 입력하세요', srcPh_lo: 'ພິມຂໍ້ຄວາມພາສາລາວທີ່ຈະແປ',
    autoSpeak: '번역 자동으로 읽기', partialOn: '말하는 중에도 미리 보기', clearLog: '대화 지우기',
    emptyVoice: '아래에서 말할 사람의 언어 버튼을 누르고 말하세요. 말을 잠깐 멈추면 바로 번역돼요. 한 번 더 누르면 멈춰요.',
    tapToTalk: '눌러서 시작', tapToStop: '듣는 중 · 눌러서 멈춤',
    listening: '듣는 중…', recognizing: '알아듣는 중…', translatingV: '번역 중…', loadingModel: '모델을 불러오는 중… (처음엔 30초쯤 걸려요)',
    micDenied: '마이크를 쓸 수 없어요. 브라우저 설정에서 이 사이트의 마이크를 허용해 주세요.',
    needModels: '먼저 다운로드·설정에서 모델을 받아 주세요. 한 번만 받으면 인터넷 없이 써요.', goSetup: '받으러 가기',
    needHttps: '이 앱은 https 주소에서 열어야 오프라인 저장과 마이크가 동작해요.',
    statusReady: '오프라인 준비 완료', statusNeed: '다운로드 필요', statusOfflineNeed: '인터넷 없음 · 모델 없음', offlineSuffix: ' · 인터넷 없음',
    setupTitle: '한 번만 받으면 인터넷 없이 써요',
    setupBody: '번역 모델과 음성 인식 모델을 이 기기에 저장해요. 용량이 크니 Wi-Fi에서 받으세요. 받는 동안 화면을 켜 두세요.',
    downloadAll: '모두 받기', download: '받기', delete: '삭제', dlTotalTxt: '합계 약 {n}',
    stNone: '아직 안 받음', stDownloading: '받는 중', stLoading: '불러오는 중', stReady: '준비됨', stCached: '저장됨', stError: '실패',
    mtName: '번역 모델 (NLLB-200)', mtDesc: '한국어 ↔ 라오스어 글을 번역해요.',
    asrName: '음성 인식 모델 (Whisper)', asrDesc: '말을 글자로 바꿔요. 크기를 고를 수 있어요.',
    small: '정확 · 약 250MB', base: '빠름 · 약 80MB',
    deviceTitle: '이 기기', storage: '사용 중 / 쓸 수 있는 공간', protect: '자동 삭제 보호',
    persistOk: '보호됨', persistNo: '공간이 부족하면 지워질 수 있어요',
    voiceKo: '한국어 읽기 음성', voiceLo: '라오스어 읽기 음성', voiceYes: '있음', voiceNo: '이 기기에 없음',
    speed: '계산 방식', threadsMulti: '멀티스레드 ({n}개)', threadsSingle: '단일 스레드 (느릴 수 있어요)',
    install: '앱 설치', installHint: '브라우저 메뉴에서 "홈 화면에 추가" 또는 "앱 설치"를 누르면 앱처럼 열 수 있어요.',
    limits: '알아둘 점',
    limit1: '라오스어 음성 인식은 아직 정확도가 낮아요. 라오스어 쪽은 중요한 말은 글로 입력해 확인하세요.',
    limit2: '기계 번역이라 틀릴 수 있어요. 존댓말·이름·숫자는 한 번 더 확인하세요.',
    limit3: '처음 받을 때만 인터넷이 필요해요. 받은 뒤엔 비행기 모드에서도 돼요.',
    limit4: '번역 모델(NLLB-200)은 비상업용 라이선스예요. 개인 용도로 쓰세요.',
    yes: '네', no: '아니요', confirmDelete: '{name}을(를) 이 기기에서 지울까요? 다시 쓰려면 새로 받아야 해요.',
    dlFailed: '받기에 실패했어요: {e}', noVoice: '이 기기에는 이 언어의 읽기 음성이 없어요.', nothing: '번역할 글이 없어요.',
    notHeard: '알아듣지 못했어요', noNet: '인터넷이 없어서 받을 수 없어요.',
  },
  lo: {
    appName: 'ແປ ເກົາຫຼີ·ລາວ', tabText: 'ຂໍ້ຄວາມ', tabVoice: 'ສົນທະນາດ້ວຍສຽງ', tabSetup: 'ດາວໂຫຼດ·ຕັ້ງຄ່າ',
    korean: 'ພາສາເກົາຫຼີ', lao: 'ພາສາລາວ', translate: 'ແປ', clear: 'ລຶບ', copy: 'ສຳເນົາ', copied: 'ສຳເນົາແລ້ວ',
    speak: 'ອ່ານອອກສຽງ', autoTranslate: 'ແປທັນທີເມື່ອພິມ', translating: 'ກຳລັງແປ…', outPh: 'ຄຳແປຈະສະແດງຢູ່ນີ້',
    srcPh_ko: '번역할 한국어를 입력하세요', srcPh_lo: 'ພິມຂໍ້ຄວາມພາສາລາວທີ່ຈະແປ',
    autoSpeak: 'ອ່ານຄຳແປອັດຕະໂນມັດ', partialOn: 'ສະແດງຂໍ້ຄວາມລະຫວ່າງເວົ້າ', clearLog: 'ລຶບການສົນທະນາ',
    emptyVoice: 'ກົດປຸ່ມພາສາຂອງຄົນທີ່ຈະເວົ້າຢູ່ລຸ່ມນີ້ ແລ້ວເວົ້າ. ເມື່ອຢຸດເວົ້າຈັກໜ້ອຍ ຈະແປໃຫ້ທັນທີ. ກົດອີກຄັ້ງເພື່ອຢຸດ.',
    tapToTalk: 'ກົດເພື່ອເລີ່ມ', tapToStop: 'ກຳລັງຟັງ · ກົດເພື່ອຢຸດ',
    listening: 'ກຳລັງຟັງ…', recognizing: 'ກຳລັງຖອດສຽງ…', translatingV: 'ກຳລັງແປ…', loadingModel: 'ກຳລັງໂຫຼດໂມເດວ… (ຄັ້ງທຳອິດປະມານ 30 ວິນາທີ)',
    micDenied: 'ບໍ່ສາມາດໃຊ້ໄມໂຄຣໂຟນໄດ້. ກະລຸນາອະນຸຍາດໄມໂຄຣໂຟນໃນການຕັ້ງຄ່າບຣາວເຊີ.',
    needModels: 'ກະລຸນາດາວໂຫຼດໂມເດວຢູ່ໜ້າ ດາວໂຫຼດ·ຕັ້ງຄ່າ ກ່ອນ. ດາວໂຫຼດຄັ້ງດຽວ ແລ້ວໃຊ້ໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ.', goSetup: 'ໄປດາວໂຫຼດ',
    needHttps: 'ແອັບນີ້ຕ້ອງເປີດຈາກທີ່ຢູ່ https ຈຶ່ງຈະບັນທຶກແບບອອບລາຍ ແລະ ໃຊ້ໄມໂຄຣໂຟນໄດ້.',
    statusReady: 'ພ້ອມໃຊ້ແບບອອບລາຍ', statusNeed: 'ຕ້ອງດາວໂຫຼດ', statusOfflineNeed: 'ບໍ່ມີອິນເຕີເນັດ · ບໍ່ມີໂມເດວ', offlineSuffix: ' · ບໍ່ມີອິນເຕີເນັດ',
    setupTitle: 'ດາວໂຫຼດຄັ້ງດຽວ ແລ້ວໃຊ້ໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ',
    setupBody: 'ໂມເດວແປພາສາ ແລະ ໂມເດວຮັບຮູ້ສຽງ ຈະຖືກບັນທຶກໄວ້ໃນອຸປະກອນນີ້. ໄຟລ໌ໃຫຍ່ ກະລຸນາໃຊ້ Wi-Fi ແລະ ເປີດໜ້າຈໍໄວ້ລະຫວ່າງດາວໂຫຼດ.',
    downloadAll: 'ດາວໂຫຼດທັງໝົດ', download: 'ດາວໂຫຼດ', delete: 'ລຶບ', dlTotalTxt: 'ລວມປະມານ {n}',
    stNone: 'ຍັງບໍ່ໄດ້ດາວໂຫຼດ', stDownloading: 'ກຳລັງດາວໂຫຼດ', stLoading: 'ກຳລັງໂຫຼດ', stReady: 'ພ້ອມແລ້ວ', stCached: 'ບັນທຶກແລ້ວ', stError: 'ລົ້ມເຫຼວ',
    mtName: 'ໂມເດວແປພາສາ (NLLB-200)', mtDesc: 'ແປຂໍ້ຄວາມ ເກົາຫຼີ ↔ ລາວ.',
    asrName: 'ໂມເດວຮັບຮູ້ສຽງ (Whisper)', asrDesc: 'ປ່ຽນສຽງເວົ້າເປັນຂໍ້ຄວາມ. ເລືອກຂະໜາດໄດ້.',
    small: 'ແມ່ນຍຳ · ປະມານ 250MB', base: 'ໄວ · ປະມານ 80MB',
    deviceTitle: 'ອຸປະກອນນີ້', storage: 'ໃຊ້ແລ້ວ / ບ່ອນທີ່ໃຊ້ໄດ້', protect: 'ປ້ອງກັນການລຶບອັດຕະໂນມັດ',
    persistOk: 'ປ້ອງກັນແລ້ວ', persistNo: 'ອາດຖືກລຶບ ຖ້າບ່ອນເກັບບໍ່ພໍ',
    voiceKo: 'ສຽງອ່ານພາສາເກົາຫຼີ', voiceLo: 'ສຽງອ່ານພາສາລາວ', voiceYes: 'ມີ', voiceNo: 'ບໍ່ມີໃນອຸປະກອນນີ້',
    speed: 'ວິທີຄຳນວນ', threadsMulti: 'ຫຼາຍເທຣດ ({n})', threadsSingle: 'ເທຣດດຽວ (ອາດຊ້າ)',
    install: 'ຕິດຕັ້ງແອັບ', installHint: 'ກົດ "ເພີ່ມໃສ່ໜ້າຈໍຫຼັກ" ຫຼື "ຕິດຕັ້ງແອັບ" ໃນເມນູບຣາວເຊີ ເພື່ອເປີດຄືແອັບ.',
    limits: 'ສິ່ງທີ່ຄວນຮູ້',
    limit1: 'ການຮັບຮູ້ສຽງພາສາລາວຍັງບໍ່ແມ່ນຍຳປານໃດ. ສຳລັບເລື່ອງສຳຄັນ ກະລຸນາພິມເປັນຂໍ້ຄວາມເພື່ອກວດເບິ່ງ.',
    limit2: 'ເປັນການແປດ້ວຍເຄື່ອງ ອາດມີຂໍ້ຜິດພາດ. ກະລຸນາກວດຊື່ ແລະ ຕົວເລກອີກຄັ້ງ.',
    limit3: 'ຕ້ອງໃຊ້ອິນເຕີເນັດສະເພາະຕອນດາວໂຫຼດຄັ້ງທຳອິດ. ຫຼັງຈາກນັ້ນໃຊ້ໄດ້ແມ່ນແຕ່ໃນໂໝດເຮືອບິນ.',
    limit4: 'ໂມເດວແປ (NLLB-200) ໃຊ້ໄດ້ສະເພາະບໍ່ແມ່ນທາງການຄ້າ. ກະລຸນາໃຊ້ສ່ວນຕົວ.',
    yes: 'ແມ່ນ', no: 'ບໍ່', confirmDelete: 'ລຶບ {name} ອອກຈາກອຸປະກອນນີ້ບໍ? ຖ້າຈະໃຊ້ອີກຕ້ອງດາວໂຫຼດໃໝ່.',
    dlFailed: 'ດາວໂຫຼດບໍ່ສຳເລັດ: {e}', noVoice: 'ອຸປະກອນນີ້ບໍ່ມີສຽງອ່ານສຳລັບພາສານີ້.', nothing: 'ບໍ່ມີຂໍ້ຄວາມທີ່ຈະແປ.',
    notHeard: 'ຟັງບໍ່ອອກ', noNet: 'ບໍ່ມີອິນເຕີເນັດ ດາວໂຫຼດບໍ່ໄດ້.',
  },
};

const store = {
  get(k, d) { try { const v = localStorage.getItem('hanla.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('hanla.' + k, JSON.stringify(v)); } catch (e) {} },
};
let ui = store.get('ui', (navigator.language || '').startsWith('lo') ? 'lo' : 'ko');
const t = (k, vars) => {
  let s = (STR[ui] && STR[ui][k]) ?? STR.ko[k] ?? k;
  if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace('{' + a + '}', b);
  return s;
};

// ---------- 모델 ----------
const NLLB = { ko: 'kor_Hang', lo: 'lao_Laoo' };
const MODELS = {
  mt: { id: 'Xenova/nllb-200-distilled-600M', mb: 895 },
  small: { id: 'onnx-community/whisper-small', mb: 250 },
  base: { id: 'onnx-community/whisper-base', mb: 78 },
};
const FILES = ['onnx/encoder_model_quantized.onnx', 'onnx/decoder_model_merged_quantized.onnx'];
let asrSize = store.get('asrSize', 'small');
const asrKey = () => asrSize;
const mb = (n) => (n >= 1000 ? (n / 1000).toFixed(2) + ' GB' : Math.round(n) + ' MB');

function idbKeys() {
  return new Promise((res) => {
    try {
      const r = indexedDB.open('hanla-cache', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('files');
      r.onsuccess = () => { const q = r.result.transaction('files').objectStore('files').getAllKeys(); q.onsuccess = () => res(q.result.map(String)); q.onerror = () => res([]); };
      r.onerror = () => res([]);
    } catch (e) { res([]); }
  });
}
async function idbDelete(match) {
  return new Promise((res) => {
    try {
      const r = indexedDB.open('hanla-cache', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('files');
      r.onsuccess = () => {
        const tx = r.result.transaction('files', 'readwrite'); const st = tx.objectStore('files');
        const q = st.getAllKeys(); q.onsuccess = () => { for (const k of q.result) if (String(k).includes(match)) st.delete(k); };
        tx.oncomplete = () => res(); tx.onerror = () => res();
      };
      r.onerror = () => res();
    } catch (e) { res(); }
  });
}
async function cachedModels() {
  const out = {};
  try {
    const urls = typeof caches === 'undefined' ? await idbKeys() : (await (await caches.open('transformers-cache')).keys()).map((r) => r.url);
    for (const [k, m] of Object.entries(MODELS)) {
      out[k] = FILES.every((f) => urls.some((u) => u.includes('/' + m.id + '/') && u.endsWith(f)));
    }
  } catch (e) {}
  return out;
}
let cached = {};

// ---------- 작업자(모델 실행) ----------
const W = {
  mt: { w: null, state: 'none', model: null, files: {}, ready: null, threads: 0, busy: 0 },
  asr: { w: null, state: 'none', model: null, files: {}, ready: null, threads: 0, busy: 0 },
};
const pending = new Map();
let seq = 0;

function worker(role) {
  const s = W[role];
  if (s.w) return s.w;
  s.w = new Worker('worker.js?role=' + role, { type: 'module' });
  s.w.onmessage = (e) => onWorker(role, e.data);
  s.w.onerror = (e) => { s.state = 'error'; s.err = e.message || 'worker error'; if (s.rej) s.rej(new Error(s.err)); renderSetup(); };
  return s.w;
}

function onWorker(role, m) {
  const s = W[role];
  if (m.type === 'alive') { s.threads = m.threads; renderDevice(); return; }
  if (m.type === 'progress') {
    s.files[m.file] = { loaded: m.loaded, total: m.total };
    const key = role === 'mt' ? 'mt' : asrKey();
    const st = cached[key] ? 'loading' : 'downloading'; // 저장된 파일을 읽는 중이면 '불러오는 중'
    if (s.state !== st) { s.state = st; renderSetup(); }
    renderProgress(role);
    return;
  }
  if (m.type === 'loading') { s.state = 'loading'; renderSetup(); return; }
  if (m.type === 'ready') {
    s.state = 'ready'; s.model = m.model; if (m.threads) s.threads = m.threads;
    if (s.res) s.res(); s.res = s.rej = null;
    refreshCache().then(renderAll);
    return;
  }
  if (m.type === 'unloaded') return;
  const p = pending.get(m.id);
  if (m.type === 'error' && m.op === 'load') {
    s.state = 'error'; s.err = m.message; s.ready = null;
    if (s.rej) s.rej(new Error(m.message)); s.res = s.rej = null;
    renderSetup();
    return;
  }
  if (!p) return;
  if (m.type === 'partial') { p.onPartial && p.onPartial(m.text); return; }
  if (m.type === 'result') { pending.delete(m.id); s.busy--; p.resolve(m); }
  if (m.type === 'error') { pending.delete(m.id); s.busy--; p.reject(new Error(m.message)); }
}

function modelFor(role) { return role === 'mt' ? MODELS.mt.id : MODELS[asrKey()].id; }

function ensure(role) {
  const s = W[role];
  const model = modelFor(role);
  if (s.state === 'ready' && s.model === model) return Promise.resolve();
  if (s.ready && s.want === model) return s.ready;
  s.want = model; s.files = {}; s.state = 'loading'; s.err = null;
  s.ready = new Promise((res, rej) => { s.res = res; s.rej = rej; });
  s.ready.catch(() => { s.ready = null; });
  worker(role).postMessage({ type: 'load', model, dtype: 'q8', online: navigator.onLine, mock: /[?&]mock=1/.test(location.search) });
  renderSetup();
  return s.ready;
}

function call(role, msg, onPartial, transfer) {
  const id = ++seq;
  const s = W[role];
  s.busy++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject, onPartial });
    worker(role).postMessage({ ...msg, id }, transfer || []);
  });
}

async function refreshCache() { cached = await cachedModels(); }
const haveMT = () => cached.mt || W.mt.state === 'ready';
const haveASR = () => cached[asrKey()] || (W.asr.state === 'ready' && W.asr.model === MODELS[asrKey()].id);

// ---------- 공통 화면 ----------
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }

function confirmBox(text) {
  return new Promise((res) => {
    const d = $('#dlg');
    $('#dlgText').textContent = text;
    const done = (v) => { d.close(); $('#dlgYes').onclick = $('#dlgNo').onclick = null; res(v); };
    $('#dlgYes').onclick = () => done(true);
    $('#dlgNo').onclick = () => done(false);
    d.showModal();
  });
}

function applyUI() {
  document.documentElement.lang = ui;
  for (const el of $$('[data-i]')) el.textContent = t(el.dataset.i);
  $('#uiKo').setAttribute('aria-pressed', ui === 'ko');
  $('#uiLo').setAttribute('aria-pressed', ui === 'lo');
  document.title = t('appName');
  $('#dlTotal').textContent = t('dlTotalTxt', { n: mb(MODELS.mt.mb + MODELS[asrKey()].mb) });
  renderDir();
  renderAll();
}

function renderStatus() {
  const ready = haveMT() && haveASR();
  const el = $('#status');
  el.className = 'pill ' + (ready ? 'ok' : navigator.onLine ? '' : 'off');
  let s = ready ? t('statusReady') : navigator.onLine ? t('statusNeed') : t('statusOfflineNeed');
  if (ready && !navigator.onLine) s += t('offlineSuffix');
  $('#statusText').textContent = s;
  const tab = currentTab;
  const need = (tab === 'text' && !haveMT()) || (tab === 'voice' && !(haveMT() && haveASR()));
  $('#needBanner').classList.toggle('hidden', !need);
  $('#httpsBanner').classList.toggle('hidden', NATIVE || window.isSecureContext);
}

let currentTab = 'text';
function showTab(name) {
  currentTab = name;
  for (const b of $$('nav button')) b.setAttribute('aria-selected', b.dataset.tab === name);
  for (const s of $$('main section')) s.classList.toggle('on', s.id === 's-' + name);
  if (name === 'voice' && haveMT() && haveASR()) { ensure('mt').catch(() => {}); ensure('asr').catch(() => {}); }
  if (name === 'text' && haveMT()) ensure('mt').catch(() => {});
  if (name === 'setup') { renderDevice(); }
  renderStatus();
}

// ---------- 다운로드·설정 ----------
function stateText(role, key) {
  const s = W[role];
  const isThis = role === 'mt' || s.want === MODELS[key].id || s.model === MODELS[key].id;
  if (isThis && s.state === 'error') return ['err', t('stError')];
  if (isThis && s.state === 'ready') return ['ready', t('stReady')];
  if (isThis && s.state === 'downloading') return ['', t('stDownloading')];
  if (isThis && s.state === 'loading') return ['', t('stLoading')];
  if (cached[key]) return ['ready', t('stCached')];
  return ['', t('stNone')];
}

function renderProgress(role) {
  const s = W[role];
  const key = role === 'mt' ? 'mt' : asrKey();
  const expect = MODELS[key].mb * 1e6;
  let loaded = 0, total = 0;
  for (const f of Object.values(s.files)) { loaded += f.loaded; total += f.total; }
  const denom = Math.max(total, expect);
  const pct = s.state === 'ready' || (cached[key] && s.state !== 'downloading') ? 100 : Math.min(99, (loaded / denom) * 100);
  $('#bar-' + role).style.width = pct + '%';
  if (s.state === 'downloading') {
    $('#st-' + role).textContent = t('stDownloading') + ' ' + Math.floor(pct) + '%';
    $('#sz-' + role).textContent = mb(loaded / 1e6) + ' / ' + mb(denom / 1e6);
  }
}

function renderSetup() {
  for (const role of ['mt', 'asr']) {
    const key = role === 'mt' ? 'mt' : asrKey();
    const [cls, txt] = stateText(role, key);
    const card = $('#c-' + role);
    card.className = 'card ' + cls;
    $('#st-' + role).textContent = txt + (cls === 'err' && W[role].err ? ' · ' + W[role].err.slice(0, 120) : '');
    $('#sz-' + role).textContent = '≈ ' + mb(MODELS[key].mb);
    const busy = ['downloading', 'loading'].includes(W[role].state) && (role === 'mt' || W[role].want === MODELS[key].id);
    $('#dl-' + role).disabled = busy || (cached[key] && W[role].state === 'ready' && W[role].model === MODELS[key].id) || cached[key];
    $('#rm-' + role).disabled = busy || !cached[key];
    renderProgress(role);
  }
  for (const r of $$('input[name=asrsize]')) r.checked = r.value === asrSize;
  $('#dlAll').disabled = haveMT() && haveASR() && cached.mt && cached[asrKey()];
  renderStatus();
}

async function renderDevice() {
  try {
    if (navigator.storage && navigator.storage.estimate) {
      const e = await navigator.storage.estimate();
      $('#storage').textContent = mb((e.usage || 0) / 1e6) + ' / ' + mb((e.quota || 0) / 1e6);
    }
    if (navigator.storage && navigator.storage.persisted) {
      $('#persist').textContent = (await navigator.storage.persisted()) ? t('persistOk') : t('persistNo');
    }
  } catch (e) {}
  $('#vKo').textContent = voiceFor('ko') ? t('voiceYes') : t('voiceNo');
  $('#vLo').textContent = voiceFor('lo') ? t('voiceYes') : t('voiceNo');
  const n = W.mt.threads || W.asr.threads || (crossOriginIsolated ? Math.max(1, Math.min(4, Math.floor((navigator.hardwareConcurrency || 2) / 2))) : 1);
  $('#threads').textContent = crossOriginIsolated && n > 1 ? t('threadsMulti', { n }) : t('threadsSingle');
}

function renderAll() { renderSetup(); renderStatus(); renderDir(); }

async function download(role) {
  if (!navigator.onLine) { toast(t('noNet')); return; }
  try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
  try { await ensure(role); }
  catch (e) { toast(t('dlFailed', { e: e.message.slice(0, 140) })); }
  await refreshCache(); renderAll(); renderDevice();
}

async function removeModel(role) {
  const key = role === 'mt' ? 'mt' : asrKey();
  const name = role === 'mt' ? t('mtName') : t('asrName');
  if (!(await confirmBox(t('confirmDelete', { name })))) return;
  const s = W[role];
  if (s.w && s.model === MODELS[key].id) { s.w.terminate(); s.w = null; s.state = 'none'; s.model = null; s.ready = null; s.busy = 0; }
  try {
    if (typeof caches === 'undefined') await idbDelete('/' + MODELS[key].id + '/');
    else { const c = await caches.open('transformers-cache'); for (const r of await c.keys()) if (r.url.includes('/' + MODELS[key].id + '/')) await c.delete(r); }
  } catch (e) {}
  await refreshCache(); renderAll(); renderDevice();
}

// ---------- 텍스트 번역 ----------
let dir = store.get('dir', 'ko');  // 원문 언어
const other = (l) => (l === 'ko' ? 'lo' : 'ko');
function renderDir() {
  const src = dir, tgt = other(dir);
  const sn = $('#srcName'), tn = $('#tgtName');
  sn.className = 'lang ' + src + (src === 'lo' ? ' lo-t' : '');
  tn.className = 'lang ' + tgt + (tgt === 'lo' ? ' lo-t' : '');
  sn.textContent = src === 'ko' ? t('korean') : t('lao');
  tn.textContent = tgt === 'ko' ? t('korean') : t('lao');
  const ta = $('#src');
  ta.placeholder = t('srcPh_' + src);
  ta.lang = src;
  $('#out').lang = tgt;
  $('#out').dataset.ph = t('outPh');
}

let textRunning = false, textDirty = false;
async function runText() {
  const text = $('#src').value.trim();
  const out = $('#out');
  if (!text) { out.textContent = ''; return; }
  if (!haveMT()) { renderStatus(); return; }
  if (textRunning) { textDirty = true; return; }
  textRunning = true; textDirty = false;
  out.classList.add('busy');
  if (W.mt.state !== 'ready') out.textContent = t('loadingModel');
  else if (!out.textContent) out.textContent = t('translating');
  const src = dir, tgt = other(dir);
  try {
    await ensure('mt');
    const r = await call('mt', { type: 'translate', text, src: NLLB[src], tgt: NLLB[tgt] }, (p) => { if (!textDirty) out.textContent = p; });
    if (!textDirty && dir === src) { out.textContent = r.text; saveLast(text, r.text, src); }
  } catch (e) {
    out.textContent = t('dlFailed', { e: e.message.slice(0, 160) });
  } finally {
    out.classList.remove('busy');
    textRunning = false;
    if (textDirty) runText();
  }
}

// ---------- 읽어주기 ----------
let voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } }
function voiceFor(lang) {
  const list = voices.filter((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith(lang));
  return list.find((v) => v.localService) || list[0] || null;
}
let speaking = false;
function speak(text, lang) {
  if (!text) return;
  const v = voiceFor(lang);
  if (!v || !('speechSynthesis' in window)) { toast(t('noVoice')); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v; u.lang = v.lang; u.rate = 0.95;
  u.onstart = () => { speaking = true; };
  u.onend = u.onerror = () => { speaking = false; };
  speechSynthesis.speak(u);
}

// ---------- 실시간 음성 번역 ----------
const RATE = 16000, WIN = 480; // 30ms
const rec = { on: false, lang: null, ctx: null, stream: null, node: null, rate: 48000, carry: new Float32Array(0), pos: 0, win: new Float32Array(0) };
const seg = { speaking: false, chunks: [], len: 0, speechMs: 0, silenceMs: 0, noise: 0.004, pre: [], lastPartialLen: 0, entry: null };
const asrQ = [];
let asrBusy = false;
const entries = new Map();

const WORKLET = `class R extends AudioWorkletProcessor{process(i){const c=i[0]&&i[0][0];if(c)this.port.postMessage(c.slice(0));return true}}registerProcessor('hanla-rec',R);`;

function concat(arrs, len) {
  const out = new Float32Array(len ?? arrs.reduce((a, b) => a + b.length, 0));
  let o = 0; for (const a of arrs) { out.set(a, o); o += a.length; }
  return out;
}

function resample(input) {
  const ratio = rec.rate / RATE;
  const data = rec.carry.length ? concat([rec.carry, input]) : input;
  const n = Math.max(0, Math.floor((data.length - rec.pos) / ratio));
  const out = new Float32Array(n);
  let p = rec.pos;
  for (let i = 0; i < n; i++) {
    const s = Math.floor(p), e = Math.min(data.length, Math.floor(p + ratio));
    let sum = 0; for (let k = s; k < e; k++) sum += data[k];
    out[i] = e > s ? sum / (e - s) : data[s] || 0;
    p += ratio;
  }
  const used = Math.floor(p);
  rec.carry = data.slice(used); rec.pos = p - used;
  return out;
}

function feed(raw) {
  const pcm = resample(raw);
  rec.win = rec.win.length ? concat([rec.win, pcm]) : pcm;
  while (rec.win.length >= WIN) {
    const w = rec.win.subarray(0, WIN);
    rec.win = rec.win.slice(WIN);
    onWindow(new Float32Array(w));
  }
}

function setLevel(rms) {
  const btn = $('.mic.rec .lvl');
  if (btn) btn.style.width = Math.min(100, rms * 900) + '%';
}

function onWindow(w) {
  let sq = 0; for (let i = 0; i < w.length; i++) sq += w[i] * w[i];
  const rms = Math.sqrt(sq / w.length);
  setLevel(rms);
  if (speaking) return; // 읽어주기 소리를 다시 듣지 않도록
  const th = Math.max(0.012, seg.noise * 3);
  const loud = rms > th;
  if (!seg.speaking) {
    seg.noise = seg.noise * 0.97 + Math.min(rms, 0.05) * 0.03;
    seg.pre.push(w); if (seg.pre.length > 10) seg.pre.shift();
    if (loud) { seg.speechMs += 30; if (seg.speechMs >= 90) startSegment(); }
    else seg.speechMs = Math.max(0, seg.speechMs - 30);
    return;
  }
  seg.chunks.push(w); seg.len += w.length;
  if (loud) { seg.silenceMs = 0; seg.speechMs += 30; } else seg.silenceMs += 30;
  if (seg.silenceMs >= 750 || seg.len >= RATE * 12) endSegment();
  else maybePartial();
}

function startSegment() {
  seg.speaking = true;
  seg.chunks = [...seg.pre]; seg.len = seg.chunks.reduce((a, b) => a + b.length, 0);
  seg.pre = []; seg.silenceMs = 0; seg.lastPartialLen = 0;
  seg.entry = addEntry(rec.lang);
  setVState(t('listening'));
}

function endSegment() {
  const audio = concat(seg.chunks, seg.len);
  const e = seg.entry;
  const speechMs = seg.speechMs;
  seg.speaking = false; seg.chunks = []; seg.len = 0; seg.speechMs = 0; seg.silenceMs = 0; seg.entry = null;
  if (!e) return;
  if (speechMs < 300) { removeEntry(e.id); return; }
  e.finalQueued = true;
  asrQ.push({ id: e.id, audio, lang: e.lang, final: true });
  pumpASR();
}

function maybePartial() {
  if (!$('#partials').checked || asrBusy || asrQ.length || W.asr.state !== 'ready') return;
  if (seg.len - seg.lastPartialLen < RATE * 1.6) return;
  seg.lastPartialLen = seg.len;
  asrQ.push({ id: seg.entry.id, audio: concat(seg.chunks, seg.len), lang: seg.entry.lang, final: false });
  pumpASR();
}

async function pumpASR() {
  if (asrBusy || !asrQ.length) return;
  asrBusy = true;
  const job = asrQ.shift();
  try {
    if (W.asr.state !== 'ready') setVState(t('loadingModel'));
    await ensure('asr');
    if (job.final) setVState(t('recognizing'));
    const r = await call('asr', { type: 'transcribe', audio: job.audio, language: job.lang, final: job.final }, null, [job.audio.buffer]);
    const e = entries.get(job.id);
    if (e) {
      if (job.final) {
        if (!r.text) { removeEntry(e.id); }
        else { e.src = r.text; e.part = false; renderEntry(e); translateEntry(e); }
      } else if (e.part && r.text) { e.src = r.text; renderEntry(e); }
    }
  } catch (err) {
    const e = entries.get(job.id);
    if (e && job.final) { e.src = ''; e.tr = t('dlFailed', { e: err.message.slice(0, 120) }); e.trWait = false; renderEntry(e); }
  } finally {
    asrBusy = false;
    setVState(rec.on ? (seg.speaking ? t('listening') : '') : '');
    pumpASR();
  }
}

async function translateEntry(e) {
  e.trWait = true; e.tr = t('translatingV'); renderEntry(e);
  try {
    await ensure('mt');
    const tgt = other(e.lang);
    const r = await call('mt', { type: 'translate', text: e.src, src: NLLB[e.lang], tgt: NLLB[tgt] }, (p) => { e.tr = p; e.trWait = false; renderEntry(e); });
    e.tr = r.text; e.trWait = false; renderEntry(e);
    saveLast(e.src, e.tr, e.lang);
    if ($('#autoSpeak').checked) speak(e.tr, tgt);
  } catch (err) {
    e.tr = t('dlFailed', { e: err.message.slice(0, 120) }); e.trWait = false; renderEntry(e);
  }
}

function addEntry(lang) {
  const id = ++seq;
  const el = document.createElement('div');
  el.className = 'msg ' + lang;
  el.innerHTML = '<div class="src part"></div><div class="tr wait"></div><div class="act hidden"><button data-a="say"></button><button data-a="copy"></button></div>';
  const e = { id, lang, src: '', part: true, tr: '', trWait: true, el };
  el.querySelector('[data-a=say]').onclick = () => speak(e.tr, other(e.lang));
  el.querySelector('[data-a=copy]').onclick = () => copyText(e.src + '\n' + e.tr);
  entries.set(id, e);
  const log = $('#log');
  const empty = log.querySelector('.empty'); if (empty) empty.remove();
  log.appendChild(el);
  renderEntry(e);
  return e;
}
function removeEntry(id) {
  const e = entries.get(id); if (!e) return;
  e.el.remove(); entries.delete(id);
  if (!entries.size) $('#log').innerHTML = '<p class="empty">' + t('emptyVoice') + '</p>';
}
function renderEntry(e) {
  const s = e.el.querySelector('.src'), tr = e.el.querySelector('.tr');
  s.lang = e.lang; tr.lang = other(e.lang);
  s.className = 'src' + (e.part ? ' part' : '');
  s.textContent = e.src || '…';
  tr.className = 'tr' + (e.trWait ? ' wait' : '');
  tr.textContent = e.part ? '' : e.tr;
  const act = e.el.querySelector('.act');
  act.classList.toggle('hidden', e.trWait || !e.tr);
  act.querySelector('[data-a=say]').textContent = t('speak');
  act.querySelector('[data-a=copy]').textContent = t('copy');
  const log = $('#log'); log.scrollTop = log.scrollHeight;
}

function setVState(s) { $('#vstate').textContent = s || ''; }

async function startRec(lang) {
  if (!(haveMT() && haveASR())) { renderStatus(); return; }
  ensure('asr').catch(() => {}); ensure('mt').catch(() => {});
  try {
    rec.stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  } catch (e) { toast(t('micDenied')); return; }
  rec.ctx = new (window.AudioContext || window.webkitAudioContext)();
  rec.rate = rec.ctx.sampleRate;
  const url = URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }));
  await rec.ctx.audioWorklet.addModule(url);
  const srcNode = rec.ctx.createMediaStreamSource(rec.stream);
  rec.node = new AudioWorkletNode(rec.ctx, 'hanla-rec');
  const mute = rec.ctx.createGain(); mute.gain.value = 0;
  srcNode.connect(rec.node); rec.node.connect(mute); mute.connect(rec.ctx.destination);
  rec.node.port.onmessage = (ev) => { if (rec.on) feed(ev.data); };
  rec.carry = new Float32Array(0); rec.pos = 0; rec.win = new Float32Array(0);
  Object.assign(seg, { speaking: false, chunks: [], len: 0, speechMs: 0, silenceMs: 0, pre: [], entry: null });
  rec.on = true; rec.lang = lang;
  for (const b of $$('.mic')) {
    const me = b.dataset.lang === lang;
    b.classList.toggle('rec', me);
    b.disabled = !me;
    b.querySelector('small').textContent = me ? t('tapToStop') : t('tapToTalk');
  }
  setVState(W.asr.state === 'ready' ? t('listening') : t('loadingModel'));
}

function stopRec() {
  if (!rec.on) return;
  rec.on = false;
  if (seg.speaking) endSegment();
  try { rec.node && rec.node.disconnect(); } catch (e) {}
  try { rec.stream && rec.stream.getTracks().forEach((tr) => tr.stop()); } catch (e) {}
  try { rec.ctx && rec.ctx.close(); } catch (e) {}
  rec.ctx = rec.node = rec.stream = null;
  for (const b of $$('.mic')) { b.classList.remove('rec'); b.disabled = false; b.querySelector('small').textContent = t('tapToTalk'); b.querySelector('.lvl').style.width = '0'; }
  if (!asrBusy && !asrQ.length) setVState('');
}

function copyText(s) {
  navigator.clipboard.writeText(s).then(() => toast(t('copied')), () => toast(s.slice(0, 60)));
}

// ---------- 이벤트 ----------
$('#uiKo').onclick = () => { ui = 'ko'; store.set('ui', ui); applyUI(); };
$('#uiLo').onclick = () => { ui = 'lo'; store.set('ui', ui); applyUI(); };
for (const b of $$('nav button')) b.onclick = () => showTab(b.dataset.tab);
for (const b of $$('[data-goto]')) b.onclick = () => showTab(b.dataset.goto);

let deb;
$('#src').addEventListener('input', () => {
  store.set('draft', $('#src').value);
  if (!$('#auto').checked) return;
  clearTimeout(deb); deb = setTimeout(runText, 900);
});
$('#go').onclick = () => { if (!$('#src').value.trim()) toast(t('nothing')); runText(); };
$('#swap').onclick = () => {
  const out = $('#out').textContent;
  dir = other(dir); store.set('dir', dir);
  if (out && out !== t('translating') && out !== t('loadingModel')) $('#src').value = out;
  $('#out').textContent = '';
  renderDir();
  if ($('#src').value.trim()) runText();
};
$('#clear').onclick = () => { $('#src').value = ''; $('#out').textContent = ''; store.set('draft', ''); $('#src').focus(); };
$('#copy').onclick = () => { const s = $('#out').textContent; if (s) copyText(s); };
$('#say').onclick = () => speak($('#out').textContent, other(dir));
$('#auto').onchange = () => store.set('auto', $('#auto').checked);
$('#autoSpeak').onchange = () => store.set('autoSpeak', $('#autoSpeak').checked);
$('#partials').onchange = () => store.set('partials', $('#partials').checked);

for (const b of $$('.mic')) b.onclick = () => (rec.on ? stopRec() : startRec(b.dataset.lang));
$('#clearLog').onclick = () => { for (const id of [...entries.keys()]) removeEntry(id); };

$('#dl-mt').onclick = () => download('mt');
$('#dl-asr').onclick = () => download('asr');
$('#rm-mt').onclick = () => removeModel('mt');
$('#rm-asr').onclick = () => removeModel('asr');
$('#dlAll').onclick = async () => {
  if (!cached.mt) await download('mt'); else ensure('mt').catch(() => {});
  if (!cached[asrKey()]) await download('asr');
};
for (const r of $$('input[name=asrsize]')) r.onchange = () => {
  asrSize = r.value; store.set('asrSize', asrSize);
  if (W.asr.state === 'ready' && W.asr.model !== MODELS[asrSize].id) { W.asr.state = 'none'; W.asr.ready = null; }
  applyUI();
};

let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; $('#install').classList.remove('hidden'); });
$('#install').onclick = async () => { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) {} installEvt = null; $('#install').classList.add('hidden'); };
window.addEventListener('online', renderStatus);
window.addEventListener('offline', renderStatus);
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); renderDevice(); }; }

// ---------- 위젯·바로가기에서 열기 (#text, #voice-ko, #voice-lo, #setup) ----------
function saveLast(src, tr, lang) {
  const v = JSON.stringify({ src: src.slice(0, 300), tr: tr.slice(0, 300), lang, at: Date.now() });
  store.set('last', v);
  if (Prefs) Prefs.set({ key: 'lastPair', value: v }).catch(() => {});
}
function openMode(m) {
  if (!m) return;
  if (m === 'text') { showTab('text'); setTimeout(() => $('#src').focus(), 50); }
  else if (m === 'setup') showTab('setup');
  else if (m.startsWith('voice')) {
    showTab('voice');
    const lang = m.endsWith('-lo') ? 'lo' : m.endsWith('-ko') ? 'ko' : null;
    if (lang && !rec.on) startRec(lang).catch(() => {});
  }
}
async function checkPending() {
  if (!Prefs) return;
  try {
    const r = await Prefs.get({ key: 'pendingMode' });
    if (r && r.value) { await Prefs.remove({ key: 'pendingMode' }); openMode(r.value); }
  } catch (e) {}
}
window.__hanlaCheckPending = checkPending;
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkPending(); });
window.addEventListener('hashchange', () => openMode(location.hash.slice(1)));

// ---------- 시작 ----------
$('#src').value = store.get('draft', '');
$('#auto').checked = store.get('auto', true);
$('#autoSpeak').checked = store.get('autoSpeak', false);
$('#partials').checked = store.get('partials', true);

// 서비스 워커: 오프라인 저장 + 멀티스레드용 격리. 처음 한 번은 새로고침해야 격리가 켜짐.
if (!NATIVE && 'serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    if (!crossOriginIsolated && navigator.serviceWorker.controller && !sessionStorage.getItem('hanla.reloaded')) {
      sessionStorage.setItem('hanla.reloaded', '1'); location.reload();
    }
  }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!crossOriginIsolated && !sessionStorage.getItem('hanla.reloaded')) { sessionStorage.setItem('hanla.reloaded', '1'); location.reload(); }
  });
}

applyUI();
if (location.hash.length > 1) openMode(location.hash.slice(1));
refreshCache().then(() => {
  checkPending();
  renderAll(); renderDevice();
  if (cached.mt) {
    ensure('mt').then(() => { if ($('#src').value.trim()) runText(); }).catch(() => {});
  }
});

// 테스트용 내부 접근
window.__hanla = { W, cached: () => cached, ensure, call, feed, entries, MODELS };
}
