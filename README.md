# Just do dev!

https://yerangpark.github.io

주제별 **면접 질문**과 **공부 노트**, 그리고 **블로그**를 한곳에 모은 VitePress 사이트입니다.
예전 Jekyll(Chirpy) 블로그는 `legacy-jekyll` 브랜치에 그대로 남아 있습니다.

## 로컬에서 실행

```bash
pnpm install   # Node 20 이상
pnpm dev       # localhost:5173
pnpm build     # docs/.vitepress/dist 에 정적 사이트 생성
pnpm preview   # 빌드 결과 미리보기
```

## 폴더 구조

```
docs/
├─ index.md                     # 홈 (히어로 + 탭 카드 + 최근 추가된 글)
├─ blog.md                      # Blog 탭: 개발 환경·도구, 회고
├─ javascript.md react.md       # 탭 하나 = 파일 하나
├─ html-css.md cs.md
├─ algorithm.md data-structure.md
├─ questions.md                 # 전체 면접 질문 목록
├─ public/                      # 이미지(assets/img), 예전 주소 넘김 페이지 등 그대로 복사되는 파일
└─ .vitepress/
   ├─ config.mts                # 사이트 이름, 상단 메뉴, 검색 설정
   ├─ sidebar.ts                # 탭 페이지의 제목으로 왼쪽 사이드바 자동 생성
   └─ theme/                    # 색상, 홈 화면 컴포넌트
```

## 쓰는 법

탭마다 파일이 **하나**(`docs/<탭>.md`)이고, 제목 단계로 구조를 잡습니다.

| 제목 | 역할 | 보이는 곳 |
| --- | --- | --- |
| `## 면접 질문 {#questions}` · `## 공부 노트 {#notes}` | 큰 묶음 | 왼쪽 사이드바 (접고 펼 수 있음) |
| `### TypeScript 노트 {#typescript-notes}` | 묶음 안 항목 (질문 주제, 노트 하나) | 왼쪽 사이드바 |
| `#### 타입 단언 {#ts-type-assertion}` | 노트의 단락, 면접 질문 하나 | 오른쪽 목차 |

`{#...}`는 그 제목의 주소입니다 (`/javascript#ts-type-assertion`). 짧은 영어로, 페이지 안에서 겹치지 않게 지어 주세요. 왼쪽 사이드바는 `##`·`###` 제목에서 자동으로 만들어지니 따로 설정할 필요가 없습니다.

새로 배운 게 있으면 해당 노트(`###`) 맨 아래에 단락을 덧붙입니다. 날짜 줄은 주석이라 화면에는 안 보이지만, 홈의 "최근 추가된 글"이 이 날짜로 정렬해요.

```md
---

#### 새로 배운 것 제목 {#short-slug}

<!-- <p class="section-date">2026-12-03</p> -->

본문 …
```

새 노트는 `## 공부 노트` 아래에 `### 노트 이름 {#id}`를 추가하면 됩니다. 복사해서 쓸 단락 형식은 `templates/section-template.md`에 있습니다 (사이트에는 올라가지 않아요).

## 배포

`main`에 push 하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해서 GitHub Pages에 올립니다.
처음 한 번은 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 바꿔야 합니다.
