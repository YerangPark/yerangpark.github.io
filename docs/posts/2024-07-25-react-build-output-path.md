---
title: "[React] 빌드 결과물 저장 경로 변경"
date: 2024-07-25 11:10:16 +09:00
tags: [React]
migratedFrom: tistory
---

# [React] 빌드 결과물 저장 경로 변경

리엑트 프로젝트에서 빌드를 하면 frontend/build 경로에 결과물이 저장된다.

하지만, 나는 풀스택 토이 프로젝트를 진행하고 있어 모노레포 형태로 하나의 repository에 프론트, 백 코드를 전부 담아놓았다.

프론트에서 빌드한 결과물을 옮기는 과정이 귀찮아서 백 디렉토리에 바로 저장할 수 있는 방법을 찾아봤다.

<strong>1. 프론트엔드 프로젝트 루트 경로에 .env 파일을 생성한다.</strong>

<strong>2. .env 파일에 아래 내용을 작성한다.</strong>

```bash
DISABLE_ESLINT_PLUGIN=true
BUILD_PATH=../backend/원하는 경로
```

참고로, DISABLE... 설정은 ESLint 플러그인 충돌을 피하기 위해 추가한 설정이다.

결과적으로 보면 아래와 같은 구조를 가진다.

```bash
monorepo/
├── backend/
│   ├── react_build/  # 프론트엔드 빌드 결과물이 들어갈 디렉토리
│   ├── src/
│   └── package.json
├── frontend/  # 프론트엔드 프로젝트 루트
│   ├── src/
│   ├── public/
│   ├── .env
│   ├── package.json
└── └── ...
```
