# SOLE ATELIER — 편집샵 웹사이트

## 프로젝트
- 가상의 스니커즈 편집샵 **SOLE ATELIER**의 웹사이트 (정적 사이트). 신발에서 여성복·남성복까지 넓히는 중.
- 페이지: 홈, New, Woman, Man, Brands, Sale. 옷 카테고리는 아우터·상의·하의·신발·악세사리.
- 구조 참고: `~/Downloads/홈페이지 구조 기획서 (커머스형 메인 레이아웃).md` + 사용자가 보낸 커머스형 레이아웃 이미지.
- 홈 섹션 순서: 헤더 → 프로모션 바 → 히어로 → 시즌 컬렉션(가로 스크롤) → Trending Now(2×2) → SPOTLIGHT(원형 상품 6개) → 아틀리에 스토리(가로 스크롤) → 뉴스레터 → 푸터.

## 문서 구조
- `CLAUDE.md` (이 파일): 작업 원칙과 판단 기준. 프로젝트 전체에 공통.
- `PRD.md`: 페이지/기능별 기획 (무엇을 만드는지). 페이지나 기능이 늘어나면 PRD를 따로 만든다.
  - 메인 페이지: [PRD.md](PRD.md)
  - 상품 목록 5개 페이지: [PRD-상품목록.md](PRD-상품목록.md)
  - 새 페이지 예: `PRD-상품상세.md`처럼 이름을 붙이고, 이 목록에 추가한다.
- 작업 전에 해당 PRD를 먼저 읽고, 작업 후 PRD의 상태·남은 일을 갱신한다.

## 파일
- `index.html`: 홈. `new.html` `woman.html` `man.html` `brands.html` `sale.html`: 상품 목록 (빌드 과정 없음).
- `js/common.js`: 모든 페이지의 헤더·메뉴·프로모션 바·푸터. 메뉴는 여기 한 곳만 고친다.
- `js/products.js`: 상품 데이터. `js/shop.js`: 목록 페이지 화면·필터·정렬.
- `css/style.css`: 공통 + 홈 스타일. `css/shop.css`: 목록 페이지 스타일.
- `images/`: 웹용으로 줄인 사진 (긴 변 1100~1800px, JPEG 품질 78). 페이지는 이 폴더 사진만 사용.
- 새 사진은 사용자가 `편집샵` 폴더 최상단에 이름 상관없이 넣는다. Claude가 열어 분류하고, 이름을 바꿔 웹용으로 줄인 뒤 `images/`에 넣는다.
- 폴더 최상단과 `originals/`의 원본 사진은 보관용이라 git에 올리지 않음 (`.gitignore`).

## 디자인 규칙
- 목록 페이지: 왼쪽 카테고리·필터, 3열 그리드(모바일 2열), 첫 줄 가운데 홍보 타일.
- 홈의 모든 칸(20칸)은 서로 다른 사진을 쓴다. 가로 350px 미만 사진은 흐려 보여서 쓰지 않는다. 사진이 없는 상품은 "사진 준비 중"으로 두고 다른 사진으로 대신하지 않는다.
- 깔끔하고 세련된 톤: 흰 바탕, 블랙 타이포, 넓은 여백. 사진 색이 돋보이게.
- 폰트: Pretendard (`cdn.jsdelivr.net/npm/pretendard@1.3.9/...` — 아티팩트 허용 주소라 이 경로 유지).
- 히어로: 사진 한 장(`images/tan.jpg`) 위에 시즌 문구, 좌하단 정렬, 흰 버튼.
  - 현재 문구: `2026 Fall · Winter Edit` / 계절을 채우는 클래식 무드
- 새 사진 추가 시 `sips -Z <px> -s formatOptions 78`로 줄여서 `images/`에 넣기.
- 데스크톱(1280×800)과 모바일(375px)에서 모두 확인. 히어로 버튼이 첫 화면에서 잘리지 않게.

## 작업 규칙
- 사용자에게는 **한국어로만** 답한다.
- 사이트 파일(HTML·`css/`·`js/`·`images/`)을 수정하면 **아티팩트도 같이 업데이트**한다.
  - 아티팩트: https://claude.ai/artifact/8f6hoLVW3sjqdbTDnUuQ5a (slug `3e01bfad-a08a-49fb-9777-7dbdd8064335`, 현재 나만 보기)
  - 공개 범위는 사용자가 claude.ai의 Share 메뉴에서 직접 바꾼다.
- 사용자가 새 지시나 규칙을 주면 이 파일에 바로 반영한다.

## Git / 배포
- 브랜치: `main`. 원격: `https://github.com/caseorin2609-jpg/-.git`
  - 한글 이름 때문에 저장소 이름이 `-`가 됨. `sole-atelier` 등으로 이름을 바꾸면 원격 주소도 맞춰 고친다.
- push는 사용자가 **GitHub Desktop**에서 한다 (터미널 HTTPS는 토큰이 필요해서 사용 안 함).
- 배포: GitHub Pages (Settings → Pages → main / root). 무료 Pages는 Public 저장소여야 함.
