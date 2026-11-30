# til-computer-science

공부한 컴퓨터과학 지식을 정리하는 위키 (Astro + Starlight, Vercel 배포)

## 실행

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 생성 + 검색 인덱스(Pagefind)
```

## 구조

```
src/
├─ content/docs/          # 문서 (폴더 = LNB 분류)
│  ├─ index.mdx           # 홈
│  ├─ network/ os/ data-structure/ algorithm/ database/ web/ java/spring/
├─ data/categories.mjs    # 분류 정의 (LNB·홈·전체 문서가 공유)
├─ components/
│  ├─ Header.astro        # GNB
│  ├─ CategoryCards.astro
│  └─ diagrams/           # 테마 대응 SVG 도식
├─ pages/wiki.astro       # 전체 문서 목록
└─ styles/custom.css
template/default.md       # 새 문서 템플릿
```

## 문서 추가

1. `template/default.md`를 참고해 `src/content/docs/<분류>/<slug>.md`를 만든다.
2. 컴포넌트(도식, Aside, Tabs 등)가 필요하면 확장자를 `.mdx`로 쓴다.
3. 새 분류는 `src/data/categories.mjs`에 추가하고 `<분류>/index.md`를 만든다.

## 배포

Vercel에 저장소를 연결하면 Framework Preset이 Astro로 자동 인식된다 (Build: `npm run build`, Output: `dist`).
