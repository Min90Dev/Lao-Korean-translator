# 한·라 번역 (오프라인 한국어 ↔ 라오스어)

인터넷 없이 쓰는 한국어·라오스어 번역 앱입니다. 글 번역과 실시간 음성 인식·번역을 지원하고, 앱 화면은 한국어/라오스어로 바꿀 수 있습니다.

- 번역 모델: NLLB-200 600M (약 0.9GB, 비상업 라이선스 CC-BY-NC-4.0)
- 음성 인식: Whisper small(약 250MB) 또는 base(약 80MB)
- 처음 한 번 인터넷에서 모델을 받으면 그 뒤로는 비행기 모드에서도 동작합니다.

## 설치 파일
`main`에 올릴 때마다 GitHub Actions가 빌드해서 **Releases**에 올립니다.
- `hanla-translator.apk`: 안드로이드에 바로 설치(디버그 서명). "출처를 알 수 없는 앱 설치"를 허용해야 합니다.
- `hanla-translator-unsigned.ipa`: 서명되지 않은 iOS 앱. 아이폰에 설치하려면 Apple 개발자 계정으로 서명하거나 AltStore·Sideloadly 같은 도구로 본인 Apple ID 서명을 해야 합니다.

## 홈 화면 위젯
- 안드로이드: 홈 화면 길게 누르기 → 위젯 → "한·라 번역 바로가기". 한국어 말하기 / ລາວ 말하기 / 글 번역 버튼과 마지막 번역 결과가 보입니다.
- iOS: 홈 화면 길게 누르기 → + → "한·라 번역". 버튼을 누르면 해당 모드로 앱이 열립니다.

## 구조
- `web/`: 앱 본체(PWA). 브라우저에서도 그대로 동작합니다. 자세한 내용은 `WEB_README.md`.
- `android/`, `ios/`: Capacitor 9 네이티브 프로젝트. 위젯 코드는 `android/app/src/main/java/app/hanla/translator/HanlaWidget.java`, `ios/App/HanlaWidget/`.
- `scripts/add_ios_widget.rb`: iOS 프로젝트에 위젯 타깃을 추가하는 스크립트(이미 적용됨).

## 직접 빌드
```
npm ci
npx cap sync
cd android && ./gradlew assembleDebug
```
iOS는 Xcode에서 `ios/App/App.xcodeproj`를 열어 서명 팀을 고른 뒤 빌드합니다.

## 한계
- 라오스어 음성 인식은 정확도가 낮을 수 있습니다(Whisper의 라오스어 학습량이 적음).
- 모델이 커서 메모리 4GB 이상 휴대폰을 권장합니다.
