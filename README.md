# Just do dev!

https://yerangpark.github.io

주제별 **기술 면접 핸드북**과 개발하며 배운 것을 기록하는 **블로그**를 한곳에 모은 VitePress 사이트입니다.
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
├─ index.md                 # 홈 (히어로 + 주제 카드 + 최근 글)
├─ posts/                   # 블로그
│  ├─ <이름>.md             #   새 글
│  └─ <이름>/index.md       #   옛 블로그에서 옮긴 글 (예전 주소 /posts/<이름>/ 유지)
├─ javascript/ react/ cs/   # 핸드북: 주제별 질문과 답변
├─ html-css/ algorithm/
├─ questions/               # 전체 질문 목록
├─ guide/                   # 사용법
├─ public/                  # 이미지(assets/img), robots.txt 등 그대로 복사되는 파일
└─ .vitepress/
   ├─ config.mts            # 사이트 이름, 메뉴, 사이드바, 검색 설정
   └─ theme/                # 색상, 글 목록·날짜·태그 컴포넌트
```

## 새 글 쓰기

`docs/posts/YYYY-MM-DD-제목.md`를 만들고 맨 위에 정보를 적으면 글 목록에 자동으로 올라갑니다.

```md
---
title: 글 제목
date: 2026-12-03
tags: [트러블슈팅, React]
description: 목록에 보일 한 줄 요약
---
```

`draft: true`를 넣으면 목록에서 빠집니다. 자세한 형식은 사이트의 **가이드** 페이지를 보세요.

## 배포

`main`에 push 하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해서 GitHub Pages에 올립니다.
처음 한 번은 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 바꿔야 합니다.
