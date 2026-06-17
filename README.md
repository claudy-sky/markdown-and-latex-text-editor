# Markdown & LaTeX Text Editor

Obsidian × Google Docs를 결합한 웹 문서 편집기입니다. Google Docs식 WYSIWYG 편집
경험에 Obsidian의 **마크다운 단축 입력**과 **네이티브 LaTeX 렌더링**을 얹고, 인쇄·제출을
위한 **A4 템플릿**과 **PDF 내보내기**를 지원합니다.

## 주요 기능

- **Google Docs식 편집** — 리본 툴바, 폰트/크기/색상, 정렬, 목록, 표, 이미지 삽입
- **마크다운 단축 입력** — `# 제목`, `**굵게**`, `- 목록`, `> 인용` 등을 타이핑하면 즉시 서식 적용
- **LaTeX 렌더링** — 인라인 `$E=mc^2$` 및 블록 `$$…$$` 수식을 KaTeX로 렌더링
- **이미지 삽입** — 이미지를 base64로 문서에 임베딩(오프라인·PDF 안전)
- **A4 페이지 + PDF** — A4 캔버스, 수동 페이지 나누기, 브라우저 인쇄로 PDF 내보내기
- **로컬 우선 저장** — 모든 문서를 브라우저 `localStorage`에 자동 저장(백엔드 불필요)
- **마크다운 가져오기/내보내기** — `.md` 파일 입출력

## 기술 스택

- Vite + React + TypeScript
- TipTap (ProseMirror) WYSIWYG 에디터
- KaTeX (수식 렌더링), tiptap-markdown (마크다운 입출력)

## 개발

```bash
npm install
npm run dev      # http://localhost:5173/markdown-and-latex-text-editor/
npm run build    # 타입 체크 + 프로덕션 빌드 (dist/)
```

## 사용법

- 줄 앞에 `# ` / `## ` 등을 입력해 제목을, `- ` / `1. `로 목록을 만듭니다.
- `$...$`를 입력하거나 툴바의 `$x$` 버튼으로 인라인 수식을, `$$` 버튼으로 블록 수식을 넣습니다.
  수식을 **더블클릭**하면 LaTeX를 다시 편집할 수 있습니다.
- 툴바의 🖼 버튼으로 이미지를, ▦ 버튼으로 표를 삽입합니다.
- `⤓ 페이지 나누기`로 인쇄 시 페이지 경계를 추가합니다.
- **PDF 내보내기** 버튼(또는 Ctrl/Cmd+P) → 대상에서 "PDF로 저장"을 선택합니다.

## 배포 (GitHub Pages — Deploy from a branch)

`.github/workflows/deploy.yml`이 `main`(및 작업 브랜치)에 push될 때 빌드 후 결과물(`dist/`)을
**`gh-pages` 브랜치**로 publish합니다. 최초 1회 GitHub 웹에서 아래 설정이 필요합니다.

1. 저장소를 **Public**으로 전환 (Settings → General → Danger Zone)
2. 워크플로가 한 번 실행되어 `gh-pages` 브랜치가 생성된 뒤,
   **Settings → Pages → Build and deployment → Source: Deploy from a branch** 선택
3. **Branch: `gh-pages` / `(root)`** 로 지정 후 저장

이후 배포 주소: `https://<사용자명>.github.io/markdown-and-latex-text-editor/`

> 빌드는 상대 경로(`base: './'`)를 사용하므로 저장소 이름이 바뀌어도 그대로 동작합니다.

### 스모크 테스트

`npm run smoke` — jsdom에서 앱을 마운트해 빈 화면(렌더 크래시) 회귀를 빠르게 잡습니다.

## 한계 / 향후 과제

- 화면상에서는 단일 A4 캔버스 + 수동 페이지 나누기이며, 실제 페이지 분할은 인쇄/PDF 시 CSS로
  처리됩니다(완전 자동 페이지네이션은 향후 과제).
- 이미지가 base64로 저장되어 큰 이미지는 `localStorage` 용량을 빠르게 소모합니다(향후 IndexedDB로 개선).
