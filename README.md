# 남해 윤슬스테이

가상의 남해 펜션 독립 홈페이지. 실제 숙박, 예약, 결제, 개인정보 수집은 제공하지 않습니다. 공간 이미지는 자체 제작 벡터 콘셉트 일러스트이며 실제 사진이 아닙니다.

## Build
Node.js 22 및 Python 3 필요. `npm ci && npm run build && npm test` 실행. 결과 `dist/`. 이미지 SVG는 빌드 시 `src/assets/generate.py`로 재생성합니다.

## Cloudflare
Git 연동 프로젝트 `namhae-yunseul-stay-preview`. main 운영 자동 배포 비활성화, preview 브랜치만 미리보기 빌드. 기존 직접 업로드 프로젝트와 넵터스랩 서비스는 변경하지 않습니다.

## Routes
`/`, `/rooms/`, `/rooms/sea/`, `/rooms/sunset/`, `/rooms/garden/`, `/guide/`, `/reservation/`.
