# Rang Dev

프론트엔드 개발을 공부하며 배운 것을 **내 말로 정리**하는 개인 학습 사이트입니다.
면접 질문에 답하듯 개념을 정리한 **기술 질문**, 강의·책·실무에서 배운 내용을 모은 **학습 노트**, 개발하며 부딪힌 문제를 기록한 **블로그**로 이루어져 있습니다.

![홈 화면](.github/readme/home.png)

## 무엇을 볼 수 있나요

- **주제별 탭**: JavaScript · React · HTML·CSS · CS · 알고리즘·자료구조. 탭마다 한 페이지에 "기술 질문"과 "노트"가 함께 있습니다.
- **기술 질문**: 질문(Q)과 그 아래 답변으로 정리했습니다. 전체 질문은 [면접 질문 모음](https://yerangpark.github.io/questions)에서 한눈에 볼 수 있습니다.
- **노트**: 공부한 내용을 주제별로 쌓아 둡니다. 왼쪽 메뉴와 오른쪽 목차로 원하는 곳에 바로 이동할 수 있습니다.
- **검색과 다크 모드**: 사이트 전체 검색(`⌘K` / `Ctrl+K`)과 다크 모드를 지원합니다.

![기술 질문과 노트가 있는 JavaScript 페이지](.github/readme/question.png)

![다크 모드](.github/readme/dark.png)

## 만든 방법

- [VitePress](https://vitepress.dev) 기반 정적 사이트이며, 홈 화면과 푸터는 Vue 컴포넌트로 직접 만들었습니다.
- 탭마다 마크다운 파일 하나만 쓰면, 제목(`##`·`###`)을 읽어 **왼쪽 메뉴를 자동으로 만들도록** 했습니다 (`docs/.vitepress/sidebar.ts`).
- markdown-it 플러그인으로 질문 제목에 Q 배지를 붙이고 답변을 들여쓰는 등 **글 쓰는 규칙을 최소화**했습니다 (`docs/.vitepress/headings.ts`).
- `main`에 push 하면 GitHub Actions가 빌드해서 GitHub Pages로 배포합니다. 빌드가 실패하면 배포되지 않아 기존 사이트가 그대로 유지됩니다.

## 작성 규칙

마크다운에 아래 표시를 붙이면 사이트에서 모양이나 동작이 달라집니다.

| 표시 | 붙이는 곳 | 하는 일 |
| --- | --- | --- |
| `{.q}` | 질문 제목 끝 | 제목 앞에 **Q 배지**를 붙이고, 그 아래 답변(다음 같은 단계 제목 전까지)을 살짝 들여씁니다. |
| `{#영어-주소}` | 아무 제목 끝 | 제목의 주소를 고정합니다. 제목 글자를 바꿔도 링크가 끊기지 않습니다. 한 페이지 안에서 겹치면 안 되고, 페이지 이름과 같은 주소(`javascript.md`의 `{#javascript}`)는 빌드가 멈춥니다. |
| `{.no-menu}` | `##`·`###` 제목 끝 | 왼쪽 메뉴에서만 뺍니다 (본문과 오른쪽 목차에는 그대로). `##`에 붙이면 그 아래 `###`까지 함께 빠집니다. |
| `## 목차` + `[[toc]]` | 페이지 맨 위 | 페이지 목차를 만듭니다. 오른쪽 목차가 보이는 넓은 화면(1280px 이상)에서는 자동으로 숨겨집니다. |

여러 개를 함께 쓸 때는 한 괄호에 넣습니다: `#### 클로저란 무엇인가요? {#closure .q}`

왼쪽 메뉴에는 `##`(묶음)와 `###`(항목)만 나오고, `####`부터는 오른쪽 목차에서 볼 수 있습니다.

<details>
<summary><b>로컬에서 실행하기</b></summary>

<br />

```bash
pnpm install   # Node 20 이상
pnpm dev       # localhost:5173
pnpm build     # docs/.vitepress/dist 에 정적 사이트 생성
pnpm preview   # 빌드 결과 미리보기
```

```
docs/
├─ index.md                        # 홈
├─ blog.md                         # Blog 탭
├─ javascript.md react.md          # 탭 하나 = 파일 하나
├─ html-css.md cs.md
├─ algorithm-data-structure.md
├─ questions.md                    # 면접 질문 모음
├─ trash.md                        # 더 이상 쓰지 않는 내용 보관 (검색 제외)
├─ public/                         # 이미지 등 그대로 복사되는 파일
└─ .vitepress/
   ├─ config.mts                   # 사이트 이름, 상단 메뉴, 검색 설정
   ├─ sidebar.ts                   # 제목으로 왼쪽 메뉴 자동 생성
   ├─ headings.ts                  # Q 배지·답변 들여쓰기·목차 규칙
   └─ theme/                       # 색상, 글꼴, 홈·푸터 컴포넌트
```

처음 배포할 때 한 번은 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 바꿔야 합니다.
예전 Jekyll(Chirpy) 블로그는 `legacy-jekyll` 브랜치에 남아 있습니다.

</details>
