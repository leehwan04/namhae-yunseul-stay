# 남해 윤슬스테이

가상의 남해 펜션 독립 홈페이지. 실제 숙박, 예약, 결제, 개인정보 수집은 제공하지 않습니다. 공간 이미지는 Unsplash License에 따라 사용한 서로 다른 장소의 참고 이미지입니다. 한 숙소의 실제 모습이 아닙니다. 이미지 출처는 /photo-credits/ 및 src/photos.mjs에 표기됩니다.

## Build
Node.js 22 필요. 빌드 시 사용 허가된 참고 JPEG를 다운로드하고 유효성을 검증합니다. `npm ci && npm run build && npm test` 실행. 결과 `dist/`. 

## Cloudflare
Git 연동 프로젝트 `namhae-yunseul-stay-preview`. main 운영 자동 배포 비활성화, preview 브랜치만 미리보기 빌드. 기존 직접 업로드 프로젝트와 넵터스랩 서비스는 변경하지 않습니다.

## Routes
`/`, `/rooms/`, `/rooms/sea/`, `/rooms/sunset/`, `/rooms/garden/`, `/guide/`, `/reservation/`.

## Showcase
`/compare/` 객실 조건 비교, `/journey/` 체류 경험, `/studio/` 운영 체험. 운영 캘린더, 가상 요금, 예시 지표, 콘텐츠 편집은 로컬 저장소만 사용하며 실제 예약·결제·개인정보·서버 저장은 구현하지 않습니다. CMS 미리보기는 동일 브라우저에서만 적용됩니다.

## Design v2
Editorial split composition, bespoke sun-and-ripple mark, accessible room tabs and time-of-day image explorer. Existing reservation and operator demo logic preserved. Photos remain illustrative stock imagery.

## Portfolio edition
`/case-study/` documents scope and limitations. Operator settings and mock estimates share a validated local model; no reservation transaction, payment or PII. Stock images remain concept references. Automated tests include quote validation and local state normalization.

## Server-backed demo
Preview-only Pages Functions and isolated D1 database. Explicit save creates a 24-hour workspace cookie (hashed identifier in D1); only validated structured demo rates/status/blocked dates are stored. No real bookings, PII fields, CMS text, or payment. Expired rows become inaccessible immediately and are cleaned on new workspace creation. Reset deletes the current server workspace. Browser-only mode remains functional. Production deployment disabled.
