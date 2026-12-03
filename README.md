# Rang Dev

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
├─ index.md                     # 홈 (히어로 + 탭 카드)
├─ blog.md                      # Blog 탭: 개발 환경·도구, 회고
├─ javascript.md react.md       # 탭 하나 = 파일 하나
├─ html-css.md cs.md
├─ algorithm.md data-structure.md
├─ questions.md                 # 전체 면접 질문 목록
├─ trash.md                     # 휴지통: deprecated 된 내용 보관 (검색 제외)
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
| `## 면접 질문` · `## 공부 노트` | 큰 묶음 | 왼쪽 사이드바 (접고 펼 수 있음) |
| `### TypeScript 노트` | 묶음 안 항목 (질문 주제, 노트 하나) | 왼쪽 사이드바 |
| `#### 타입 단언` | 노트의 단락, 면접 질문 하나 | 오른쪽 목차 |

왼쪽 사이드바와 페이지 맨 위 목차는 제목에서 자동으로 만들어지니 따로 설정할 필요가 없습니다.
왼쪽 메뉴에서 빼고 싶은 `##`·`###` 제목은 끝에 `{.no-menu}`를 붙이세요 (예: `### 옛날 정리 {.no-menu}`). 본문과 오른쪽 목차에는 그대로 나오고, `##`에 붙이면 그 아래 `###`까지 함께 빠집니다.

면접 질문 제목 끝에 `{.q}`를 붙이면 제목 앞에 `Q` 배지가 붙습니다 (예: `#### 클로저를 설명해 주세요. {.q}`, id와 함께 쓰면 `{#closure .q}`).

제목의 주소는 제목 글자로 자동으로 정해집니다 (`#### 타입 단언` → `/javascript#타입-단언`).
**다른 곳에서 링크를 걸 제목에만** 끝에 `{#짧은-영어}`를 붙이세요 (예: `#### 타입 단언 {#ts-type-assertion}`). 이렇게 붙인 주소는 제목 글자를 바꿔도 그대로라서 링크가 끊기지 않습니다. 한 페이지 안에서 겹치면 안 되고, 특히 페이지 이름과 같은 주소(`javascript.md`의 `{#javascript}`)는 맨 위 `# JavaScript`와 겹쳐 빌드가 멈춥니다.

새로 배운 게 있으면 해당 노트(`###`) 맨 아래에 단락을 덧붙입니다.

```md
---

#### 새로 배운 것 제목

본문 …
```

새 노트는 `## 공부 노트` 아래에 `### 노트 이름`을 추가하면 됩니다. 복사해서 쓸 단락 형식은 `templates/section-template.md`에 있습니다 (사이트에는 올라가지 않아요).

## 배포

`main`에 push 하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해서 GitHub Pages에 올립니다.
처음 한 번은 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 바꿔야 합니다.
