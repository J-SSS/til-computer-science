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
- `npm run dev`: 개발 서버 (http://localhost:4321 고정, 저장하면 바로 반영. 이미 떠 있는 서버는 `--force`로 교체)
- `npm run build`: 정적 빌드 + 검색 인덱스 생성
- `npm run preview`: 빌드 결과 확인 (검색 기능은 여기서 확인)

## 디렉터리 구조
- `src/content/docs/`: 문서. 폴더가 LNB 분류
  - `index.mdx`: 홈 (splash 템플릿)
  - `about.md`: 소개
  - `<분류>/index.md`: 분류 Overview (`sidebar.label: Overview`, `order: 0`). 분류 설명 + `## 주제` 체크리스트
- `src/data/categories.mjs`: 분류 정의. LNB(`toSidebar()`), 홈 카드, 전체 문서 페이지가 함께 사용
- `src/components/Header.astro`: GNB (Starlight Header를 대체). 메뉴는 `gnb` 배열에서 수정
- `src/components/PageTitle.astro`: 문서 제목 + 등록일·수정일 + 연관 문서 칩 (하단 기본 표시는 `Empty.astro`로 숨김)
- `src/components/MindMap.astro`: 홈 지식 지도 (d3-force 마인드맵. 분류 → 문서·예정 주제, 연관 관계 점선. 노드 크기는 하위 노드 수·연관 문서 수 점수를 같은 종류끼리 비교해 0.8~1.5배)
- `src/data/graph.ts`: 마인드맵 그래프 데이터와 연관 문서(역방향 포함) 계산
- `src/components/Sidebar.astro`: LNB (Starlight Sidebar를 감싸서 분류별 아이콘 추가)
- `src/components/CategoryCards.astro`: 홈 분류 카드 (문서 수 표시, LNB와 같은 아이콘)
- `src/components/diagrams/`: 테마 대응 SVG 도식 컴포넌트
- `src/pages/wiki.astro`: 전체 문서 목록 (`/wiki/`). GNB에는 없고 홈의 "전체 문서 보기" 버튼으로 진입
- `src/styles/custom.css`: 폰트, 포인트 색상, 본문 너비(`--sl-content-width: 56rem`), 도식 프레임
- `src/content.config.ts`: frontmatter 스키마 (`tags`, `created`, `related` 확장)
- `template/default.md`: 새 문서 템플릿 (개념 문서)
- `template/troubleshooting.md`: 트러블슈팅 사례 템플릿

## 현재 분류
- 분류명(LNB, 홈 카드, 분류 개요 제목)은 영문으로 표기
- `network` Network, `os` Operating System, `data-structure` Data Structure, `algorithm` Algorithm
- `database` Database, `web` Web, `java` Java, `spring` Spring, `ai` AI
- `troubleshooting` Troubleshooting: 주제가 아닌 사례(경험) 분류. 아래 "트러블슈팅 문서 규칙" 참고
- 분류 Overview 페이지의 LNB 이름은 `Overview`
  - Overview는 문서 수 칩·홈 카드·전체 문서 목록에서 제외 (`categories.mjs`의 `isMetaDoc`)
  - `## 주제` 제목 옆 진행 상황(완료 / 전체)은 `src/plugins/remark-topic-progress.mjs`가 자동으로 붙임

## 문서 작성 규칙
- 위치: `src/content/docs/<분류>/<slug>.md(x)`
- 파일명: 영문 소문자 kebab-case (예: `tls-handshake.mdx`)
- frontmatter 필수 항목
  - `title`: 문서 제목 (본문에 `# 제목`을 따로 쓰지 않음)
  - `description`: 한 문장 요약 (검색 결과와 전체 문서 목록에 표시)
  - `tags`: 키워드 배열 (한국어 검색 보완용으로 조사 없는 핵심어 사용)
  - `created`: 처음 작성한 날짜 (`YYYY-MM-DD`)
- `related`: 연관 문서 id 배열 (예: `[web/tls-handshake]`). 선택 항목이지만 관련 문서가 있으면 반드시 적음
  - 한쪽 문서에만 적으면 됨. 역방향(이 문서를 참조하는 문서)은 자동으로 표시
  - 없는 문서 id를 적으면 빌드가 실패하므로, 아직 없는 주제는 적지 않음
  - 제목 아래 연관 문서 칩과 홈 마인드맵의 연관 관계 선에 사용
- 기존 문서의 내용을 수정하면 frontmatter에 `lastUpdated: YYYY-MM-DD`를 추가하거나 오늘 날짜로 갱신
  - 제목 아래 등록일·수정일 표시는 `src/components/PageTitle.astro`가 담당 (frontmatter 우선, 없으면 Git 기록)
  - Vercel은 Git 이력을 일부만 받아올 수 있으므로 날짜는 frontmatter에 직접 적는 것을 원칙으로 함
- 구성은 `template/default.md`를 따름: 요약 → 동작 원리 → 예시 → 정리/실무 포인트 → 핵심 질문
- 핵심 질문 (개념 이해 점검 + 면접 대비. 모든 문서 맨 끝에 둠)
  - 문서 내용에서 실제로 자주 나오는 질문 3~7개
  - 질문은 `<details><summary>`로 접고, 답은 펼쳐야 보이게 함 (먼저 떠올려 보고 확인하는 용도)
  - 답은 3~5문장, 말로 할 수 있는 문장으로. 이어질 질문이 있으면 `**꼬리 질문** · 질문 → 짧은 답`
  - 문서 본문에 없는 내용을 답에 쓰면 본문에도 보완
- 한 문서에는 한 개념만 다룸
- 문서를 작성하면 해당 분류 `index.md`의 `## 주제` 항목을 `- [x] [제목](/경로/)`로 바꿈. 목록에 없던 주제면 추가한 뒤 체크
- 문체: `~이다`, `~한다` 체로 통일
- 주의·팁은 Starlight `Aside` 컴포넌트 사용 (`.mdx`)
- 새 분류 추가
  - `src/data/categories.mjs`에 항목 추가 (`glyph`에 아이콘 SVG 포함)
    - 아이콘: 24x24 viewBox, 선(stroke) 방식, 색 지정 없음. 분류의 의미가 바로 떠오르는 단순한 모양
  - `src/content/docs/<분류>/index.md` 생성

## 트러블슈팅 문서 규칙
- 위치: `src/content/docs/troubleshooting/<slug>.md(x)`. 하위 폴더를 만들지 않음 (기술 구분은 `tags`로)
- 구성은 `template/troubleshooting.md`를 따름: 요약(현상·원인·해결) → 문제 상황 → 원인 분석 → 해결 → 배운 점/재발 방지 → 핵심 질문
  - 핵심 질문은 경험 질문(어떻게 찾고 해결했나, 다시 겪으면 어떻게 하나) 위주. 상황 → 원인 → 해결 → 결과(수치) 순서로 1분 안에 말할 수 있게
- 원인 분석에는 세운 가설과 확인 과정을 순서대로 남김 (해결책만 적지 않음)
- 관련 개념 문서는 `related`로 연결 (마인드맵에서 분류 간 연결선으로 표시)
- 공개 사이트이므로 회사 정보는 일반화
  - 사내 서비스명, 도메인, IP, 코드 원문, 고객·사용자 정보, 내부 인원 이름을 적지 않음
  - 예: "A 서비스의 주문 API", 코드는 재현에 필요한 부분만 새로 작성
  - 작성 전에 민감 정보가 포함됐는지 확인하고, 애매하면 사용자에게 물어봄
- Overview(`troubleshooting/index.md`)는 `## 주제` 체크리스트 대신 `## 사례` 목록(`- [제목](/troubleshooting/<slug>/)`)을 사용
  - 체크리스트가 아니므로 진행 상황 칩과 마인드맵 예정 노드가 생기지 않음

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

## 커밋 규칙
- 커밋·푸시는 사용자가 요청할 때만 진행
- `main` 브랜치에 바로 푸시해도 됨 (Vercel이 `main` 푸시마다 자동 배포)
- **AI 흔적 금지**: `Co-Authored-By: Claude ...`, `Generated with Claude Code` 같은 문구를 넣지 않음
- Conventional Commits 관례를 따름. 위키 본문은 "제품"으로 취급함
- 형식
  ```
  <type>(<scope>): <설명>

  - 변경 내용 (선택, 개조식)
  ```
  - type·scope는 영문 소문자, 설명은 한국어
  - 콜론(`:`) 뒤에 공백 한 칸
- type
  - `feat`: 새 문서 작성, 기존 문서에 내용·도식 추가 / 사이트 새 기능
  - `fix`: 틀린 내용·오타 정정 / 사이트 버그 수정
  - `refactor`: 문서 위치·이름 변경, 분류 개편 / 동작 변화 없는 코드·구조 정리
  - `docs`: README, CLAUDE.md 같은 저장소 안내 문서 (위키 본문에는 쓰지 않음)
  - `chore`: 패키지 업데이트 등 그 밖의 잡무 (`chore(deps)`)
  - `build`: 빌드·배포 설정 (`astro.config.mjs`, Vercel 설정)
- scope: 바꾼 파일의 경로로 정함
  - `src/content/docs/<폴더>/` 안의 문서 → 폴더 이름 (하위 폴더면 마지막 이름)
    - `network`, `os`, `data-structure`, `algorithm`, `database`, `web`, `java`, `spring`, `ai`, `troubleshooting`
  - 화면·컴포넌트·스타일 (`src/components/`, `src/styles/`, `src/pages/`) → `ui`
  - 설정 파일 (`astro.config.mjs`, `content.config.ts`, `categories.mjs`) → `config`
  - 패키지 (`package.json`, `package-lock.json`) → `deps`
  - `docs`, `build`처럼 범위가 분명한 type은 scope를 생략해도 됨
  - 새 분류를 추가하면 이 목록도 함께 갱신
- 신규와 보완은 설명의 동사로 구분
  - 새 문서: `~ 문서 추가`
  - 기존 문서 보완: `~에 ~ 추가`, `~ 보완`
- 단위: 커밋 하나에 문서 하나를 원칙으로 함
  - 여러 분류를 한 번에 바꾸면 `(network, web)`처럼 쉼표로 나열
- 호환성을 깨는 변경(URL 구조 변경 등)은 type 뒤에 `!`를 붙임 (예: `refactor(config)!: ...`)
- 예시
  ```
  feat(network): TCP 3-way handshake 문서 추가
  feat(web): TLS 핸드셰이크에 TLS 1.3 SVG 도식 추가
  fix(spring): WebServerFactoryCustomizer 오타 정정
  refactor(os): 프로세스 문서를 os/process로 분리
  feat(ui): 전체 문서 페이지에 태그 필터 추가
  fix(ui): 홈 화면 404 오류 수정
  docs: CLAUDE.md에 커밋 규칙 추가
  chore(deps): astro 7.5로 업그레이드
  build: Vercel 배포 설정 변경
  ```
