# CLAUDE.md

## 프로젝트 개요
- 공부한 컴퓨터과학(CS) 지식을 모아 정리하는 개인 위키
- 목적: 지식 정리 + 포트폴리오로 CS 역량 어필
- 백엔드 없는 정적 사이트, Vercel로 배포
- 사용자가 에디터로 직접 쓰지 않고, Claude와 대화하면서 Claude가 문서를 작성·수정함

## 소통 규칙
- 모든 응답은 한국어로 작성 (진행 상황 안내 포함)
- 문서 본문도 한국어로 작성. 기술 용어는 원어 병기 가능 (예: 핸드셰이크(Handshake))

## 기술 스택
- Astro 7 + Starlight 0.43 (문서 테마, UI 언어는 `ko`)
- Markdown / MDX (컴포넌트가 필요한 문서만 `.mdx`)
- 검색: Pagefind (빌드할 때 인덱스 생성, 정적 검색)
- 도식: SVG 컴포넌트, Mermaid (`astro-mermaid`)
- 수식: KaTeX (`remark-math`, `rehype-katex`)
- 배포: Vercel (Build `npm run build`, Output `dist`)

## 명령어
- `npm run dev`: 개발 서버 (http://localhost:4321, 저장하면 바로 반영)
- `npm run build`: 정적 빌드 + 검색 인덱스 생성
- `npm run preview`: 빌드 결과 확인 (검색 기능은 여기서 확인)

## 디렉터리 구조
- `src/content/docs/`: 문서. 폴더가 LNB 분류
  - `index.mdx`: 홈 (splash 템플릿)
  - `about.md`: 소개
  - `<분류>/index.md`: 분류 개요 (`sidebar.label: 개요`, `order: 0`)
- `src/data/categories.mjs`: 분류 정의. LNB(`toSidebar()`), 홈 카드, 전체 문서 페이지가 함께 사용
- `src/components/Header.astro`: GNB (Starlight Header를 대체). 메뉴는 `gnb` 배열에서 수정
- `src/components/CategoryCards.astro`: 홈 분류 카드 (문서 수 표시)
- `src/components/diagrams/`: 테마 대응 SVG 도식 컴포넌트
- `src/pages/wiki.astro`: 전체 문서 목록 (`/wiki/`)
- `src/styles/custom.css`: 폰트, 포인트 색상, 본문 너비(`--sl-content-width: 56rem`), 도식 프레임
- `src/content.config.ts`: frontmatter 스키마 (`tags`, `created` 확장)
- `template/default.md`: 새 문서 템플릿

## 현재 분류
- `network` 네트워크, `os` 운영체제, `data-structure` 자료구조, `algorithm` 알고리즘
- `database` 데이터베이스, `web` 웹, `java` Java (`java/spring` 하위 그룹)

## 문서 작성 규칙
- 위치: `src/content/docs/<분류>/<slug>.md(x)`
- 파일명: 영문 소문자 kebab-case (예: `tls-handshake.mdx`)
- frontmatter 필수 항목
  - `title`: 문서 제목 (본문에 `# 제목`을 따로 쓰지 않음)
  - `description`: 한 문장 요약 (검색 결과와 전체 문서 목록에 표시)
  - `tags`: 키워드 배열 (한국어 검색 보완용으로 조사 없는 핵심어 사용)
- 구성은 `template/default.md`를 따름: 요약 → 동작 원리 → 예시 → 정리/실무 포인트
- 한 문서에는 한 개념만 다룸
- 문체: `~이다`, `~한다` 체로 통일
- 주의·팁은 Starlight `Aside` 컴포넌트 사용 (`.mdx`)
- 새 분류 추가
  - `src/data/categories.mjs`에 항목 추가
  - `src/content/docs/<분류>/index.md` 생성

## 도식 작성 규칙
- 단순한 흐름은 Mermaid 코드 블록
- 구조를 보여 주는 핵심 도식은 `src/components/diagrams/`에 SVG 컴포넌트로 작성
  - 색은 Starlight CSS 변수만 사용 (`--sl-color-white`, `--sl-color-gray-*`, `--sl-color-accent*`)해서 라이트/다크 테마에 대응
  - `<figure class="diagram">`로 감싸고 `figcaption`에 설명 작성
  - 접근성: `<title>`, `<desc>`, `role="img"` 포함
  - 참고 예시: `Tls13Handshake.astro`
- 동작 과정을 보여 줘야 하면 애니메이션 또는 인터랙티브 컴포넌트 검토

## 주의사항 (버전 관련)
- Starlight 0.39 이후로 `{ label, autogenerate }` 형식은 사용 불가
  - `{ label, items: [{ autogenerate: { directory } }] }` 형식 사용
- Astro 7에서 remark/rehype 플러그인을 쓰려면 `@astrojs/markdown-remark` 패키지 필요
- `astro-mermaid`는 integrations에서 Starlight보다 먼저 등록
- Git `core.autocrlf=true`라서 파일이 CRLF일 수 있음. 스크립트로 문자열을 치환할 때 주의

## 작업 후 확인
- 문서나 설정을 바꾼 뒤 `npm run build`로 오류 확인
- 커밋은 사용자가 요청할 때만 진행
