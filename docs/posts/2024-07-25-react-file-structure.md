---
title: "[React] 파일 분리하기 (파일 관리 전략)"
date: 2024-07-25 21:51:48 +09:00
tags: [React]
migratedFrom: tistory
---

# [React] 파일 분리하기 (파일 관리 전략)

리액트를 학습하고 처음으로 진행한 토이 프로젝트에서 App.js 파일이 굉장히 무거워졌다.(생각없이 짜서..)

![해맑았던 나..](/assets/img/tistory/2024-07-25-react-file-structure/img.gif)
<p class="img-caption">해맑았던 나..</p>

다행히 컴포넌트 형식으로 짜두어서 분리가 크게 어렵진 않았지만, import 관련해서 빌드 에러가 안나는 경우가 있어서 서버를 껐다 켰다 반복하기도 했다. 다음 번에는 시작할 때 염두에 두고 파일 구조를 미리 짜두고 개발하는 것이 나을 것 같다.

그런 의미에서 이번에 진행한 Todo 토이 프로젝트의 파일 구조를 기록한다.

```bash
Frontend/
├── node_modules
├── package-lock.json
├── package.json
├── public
└── src/
    ├── App.css
    ├── App.js
    ├── App.test.js
    ├── api/
    │   └── todoApi.js
    ├── components/
    │   ├── DrawModal.js
    │   └── DrawTodo.js
    ├── constants/
    │   └── todoConst.js
    ├── img
    ├── index.css
    ├── index.js
    ├── reportWebVitals.js
    ├── ... (중략)
    └── routes
```

아래는 GPT에게 물어본 내용인데, 이 방식도 프로젝트가 커져서 관리할 부분이 많아지는 경우에 쓰기 좋을 것 같다.

```bash
src/
├── assets/           # 이미지, 스타일시트, 폰트 등 정적 파일
│   ├── images/
│   └── styles/
│       ├── global.css
│       └── theme.css
├── components/       # 재사용 가능한 UI 컴포넌트
│   ├── Button/
│   │   ├── Button.js
│   │   ├── Button.css
│   │   └── index.js
│   └── Header/
│       ├── Header.js
│       ├── Header.css
│       └── index.js
├── containers/       # 페이지나 주요 뷰를 구성하는 컴포넌트
│   ├── Home/
│   │   ├── Home.js
│   │   ├── Home.css
│   │   └── index.js
│   └── Profile/
│       ├── Profile.js
│       ├── Profile.css
│       └── index.js
├── hooks/            # 사용자 정의 훅
│   └── useAuth.js
├── services/         # API 호출 및 비즈니스 로직
│   ├── api.js
│   └── authService.js
├── utils/            # 유틸리티 함수들
│   └── formatDate.js
├── App.js            # 루트 컴포넌트
├── index.js          # 엔트리 포인트
└── setupTests.js     # 테스트 설정
```
