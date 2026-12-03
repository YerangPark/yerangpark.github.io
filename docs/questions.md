# 면접 질문 모음

핸드북에 정리한 질문만 빠르게 훑어볼 수 있는 목록입니다. 질문을 누르면 답변으로 이동해요.
먼저 공부할 내용이 앞에, 난이도가 높은 내용이 뒤에 오도록 정리했어요.

## JavaScript

### 타입과 값

- [undefined와 null의 차이점에 대해서 설명해주세요](/javascript#fe-33)
- [자바스크립트에서 "0.1 + 0.2 === 0.3"의 실행 결과에 대해 설명해주세요](/javascript#fe-108)
- [동적 타입 언어와 정적 타입 언어에 대해 설명해주세요](/javascript#fe-111)
- [함수 안에서 매개변수(원시값·객체)를 바꾸면 바깥 변수는 어떻게 되나요? (코드 실행 결과)](/javascript#fe-73)
- [불변성(Immutability)이란 무엇인가요?](/javascript#fe-89)

### 함수와 this

- [자바스크립트 함수에 대해서 아는대로 설명해주세요](/javascript#fe-15)
- [함수 선언식과 함수 표현식의 차이점에 대해서 설명해주세요](/javascript#fe-37)
- [상황에 따라 this 바인딩이 어떻게 이뤄지는지 설명해주세요](/javascript#fe-77)

### 실행 컨텍스트와 스코프

- [실행 컨텍스트란 무엇인가요?](/javascript#execution-context)
- [호이스팅이란 무엇인가요?](/javascript#hoisting)
- [자바스크립트에서 어떻게 호이스팅이 가능한지에 대해서 설명해주세요](/javascript#fe-22)
- [클로저란 무엇이고 어디에 쓰나요?](/javascript#closure)

### 객체와 프로토타입

- [자바스크립트에서 생성자 함수가 무엇인지, class 문법은 왜 도입되었는지 설명해주세요](/javascript#fe-121)
- [프로토타입 상속의 동작 방식에 대해 설명해주세요](/javascript#fe-65)
- [자바스크립트 클래스의 접근제어자에 대해 설명해주세요](/javascript#fe-55)

### 배열과 ES6+

- [자바스크립트 배열에 대해서 설명해주세요](/javascript#fe-14)
- [ES6에 대해서 아는 대로 설명해 주세요](/javascript#fe-36)
- [이터러블 프로토콜에 대해 설명해주세요](/javascript#fe-135)
- [제네레이터에 대해 설명해주세요](/javascript#fe-136)

### 비동기와 이벤트 루프

- [자바스크립트는 싱글 스레드 언어인데, 어떻게 동시에 여러 작업들을 수행하나요?](/javascript#fe-30)
- [이벤트 루프에 대해서 설명해주세요](/javascript#fe-5)
- [자바스크립트 Promise에 대해서 아는 대로 설명해주세요](/javascript#fe-35)
- [Promise의 resolve()와 fulfilled에 대해서 설명해주세요](/javascript#fe-38)
- [setTimeout과 Promise가 섞인 코드의 출력 순서를 설명해주세요](/javascript#fe-102)
- [requestAnimationFrame에 대해서 설명해주세요](/javascript#fe-90)

### 함수 활용 패턴

- [디바운스와 쓰로틀에 대해서 각각 설명해주세요](/javascript#fe-20)
- [커링(currying)이란 무엇인지 설명하고, 활용 예시를 들어줄 수 있나요?](/javascript#fe-129)
- [함수형 프로그래밍에 대해 설명해주세요](/javascript#fe-107)

### 메모리

- [자바스크립트의 메모리 관리에 대해서 아는대로 설명해주세요](/javascript#fe-122)
- [자바스크립트에서 메모리 누수가 발생하는 상황들을 설명해주세요](/javascript#fe-115)

### 모듈

- [CommonJS와 ES Module의 차이점에 대해서 설명해주세요](/javascript#fe-17)

### TypeScript

- [타입스크립트를 사용하는 이유를 설명해주세요](/javascript#fe-49)
- [타입스크립트의 타입과 인터페이스의 차이점을 설명해주세요](/javascript#fe-31)
- [never와 unknown 타입에 대해서 설명해주세요](/javascript#fe-105)
- [타입 단언이란 무엇이며 언제 사용하나요?](/javascript#fe-78)
- [타입스크립트 satisfies 키워드에 대해 설명해주세요](/javascript#fe-112)
- [타입스크립트의 infer 키워드에 대해서 설명해주세요](/javascript#fe-95)

## React

### 컴포넌트와 상태

- [리액트에서 컴포넌트란 무엇인가요?](/react#fe-48)
- [jsx란 무엇이며, 이는 자바스크립트에서 어떻게 변환되나요?](/react#fe-113)
- [리액트의 props와 state에 대해서 설명해주세요](/react#fe-6)
- [리액트의 Controlled Component와 Uncontrolled Component의 차이점에 대해서 설명해주세요](/react#fe-7)
- [리액트에서 index를 key값으로 사용하면 안되는 이유에 대해서 설명해주세요](/react#fe-21)

### 렌더링

- [컴포넌트는 언제 리렌더링되나요?](/react#when-rerender)
- [가상 DOM과 재조정(Reconciliation)을 설명해 주세요.](/react#reconciliation)
- [React의 리렌더링 과정에 대해 설명해주세요](/react#fe-141)
- [리액트의 render phase와 commit phase에 대해서 설명해주세요](/react#fe-12)
- [리액트의 Batching Update에 대해서 설명해주세요](/react#fe-139)
- [리액트에서 컴포넌트가 불필요하게 리렌더링되는 상황을 방지하기 위한 방법을 설명해 주세요](/react#fe-41)
- [리액트에서 성능 최적화를 위해 적용할 수 있는 방법들을 설명해주세요](/react#fe-8)

### 훅

- [왜 useState를 조건문 안에서 사용하면 안 되나요?](/react#fe-85)
- [useRef는 언제 사용하나요?](/react#fe-63)
- [리액트에서 변수 관리 시 useRef를 사용하는 것은 let을 사용하는 것과 어떤 차이가 있나요?](/react#fe-100)
- [useEffect가 호출되는 시점에 대해 설명해 주세요](/react#fe-34)
- [useEffect와 useLayoutEffect의 차이점에 대해서 설명해주세요](/react#fe-23)
- [부모·자식 컴포넌트와 useEffect가 있는 코드의 로그 출력 순서를 설명해주세요](/react#fe-144)

### 에러 처리와 동시성

- [리액트의 Strict Mode에 대해서 설명해주세요](/react#fe-11)
- [Error Boundary가 무엇이며, 이를 사용하는 이유는 무엇인가요?](/react#fe-39)
- [React의 Error Boundary는 왜 비동기 에러를 잡지 못하나요?](/react#fe-147)
- [useEffect를 이용하여 로딩 상태 관리하는 방법과 Suspense를 활용하는 방법에 대한 차이점을 설명해주세요](/react#fe-43)
- [리액트 동시성 모드(Concurrent Mode)에 관해서 설명해주세요](/react#fe-42)

### 상태 관리와 데이터 패칭

- [전역 상태 관리 라이브러리는 왜 사용하나요?](/react#fe-61)
- [Tanstack Query를 사용하는 이유를 설명해 주세요](/react#fe-45)
- [tanstack-query에서 stale time과 gc time의 차이점에 대해서 설명해주세요](/react#fe-4)
- [낙관적 업데이트에 관하여 설명해주세요](/react#fe-29)

### Next.js와 렌더링 전략

- [클라이언트 사이드 라우팅이 동작하는 과정에 대해 설명해주세요](/react#fe-126)
- [SSR(Server Side Rendering)에 대해 설명해주세요](/react#fe-25)
- [Next.js를 사용하는 이유가 무엇인가요?](/react#fe-72)
- [왜 기본 img 태그 대신 next/Image를 사용하셨나요?](/react#fe-103)
- [Streaming SSR에 관하여 설명해주세요](/react#fe-51)
- [서버 컴포넌트에 대해서 설명해주세요](/react#fe-50)
- [Server Action이란 무엇인가요?](/react#fe-74)
- [Next.js Middleware에 대해서 설명해주세요](/react#fe-149)
- [최신 버전의 Next.js가 제공하는 캐싱 기능들에 대해 설명해주세요](/react#fe-118)
- [Progressive Partial Rendering(PPR)에 대해서 설명해주세요](/react#fe-133)
- [BFF(Backend For Frontend)란 무엇인가요?](/react#fe-94)

## HTML·CSS

### 문서 구조와 마크업

- [HTML Doctype이 무엇인지 설명해주세요](/html-css#fe-60)
- [시맨틱 마크업을쓰는 이유는 무엇인가요?](/html-css#semantic)
- [HTML 데이터 속성(data-)은 무엇인가요?](/html-css#fe-57)

### 접근성과 웹 표준

- [image 요소의 alt 속성은 어떤 목적으로 사용하나요?](/html-css#fe-80)
- [웹 접근성의 개념과 개선 방법에 대해 설명해주세요](/html-css#fe-24)
- [웹표준이 무엇인가요?](/html-css#fe-140)

### CSS 기초

- [`box-sizing: border-box`는 무엇을 바꾸나요?](/html-css#border-box)
- [길이 단위 px, em, rem에 대해 각각 설명해주세요](/html-css#fe-56)
- [CSS 명시도(Specificity)에 대해서 설명해주세요](/html-css#fe-114)
- [CSS 의사 요소(Pseudo-elements)란 무엇인가요?](/html-css#fe-86)
- [Reset CSS와 Normalize CSS가 무엇인가요?](/html-css#fe-79)

### 레이아웃

- [CSS Flexbox와 Grid의 차이점에 대해서 설명해주세요](/html-css#fe-26)
- [쌓임 맥락에 대해 설명해주세요](/html-css#fe-75)
- [css 속성 dvh, svh, lvh 란 무엇인가요?](/html-css#fe-104)
- [위치를 동적으로 변경할 때 css 속성 중 transform과 position 중 어떤 것을 선호하시나요?](/html-css#fe-71)

### 스타일링 도구

- [CSS 전처리기(CSS preprocessor)란 무엇인가요?](/html-css#fe-83)
- [제로 런타임 css란 무엇인가요?](/html-css#fe-54)

## CS

### 브라우저와 DOM

- [Node와 Element의 차이에 대해 설명해주세요](/cs#fe-62)
- [이벤트 전파(event propagation)에 대해서 설명해주세요](/cs#fe-18)
- [이벤트 버블링과 캡처링에 대해 설명해주세요](/cs#fe-47)
- [event.target과 event.currentTarget의 차이점은 무엇인가요?](/cs#fe-58)
- [localStorage와 sessionStorage의 차이점에 대해서 설명해주세요](/cs#fe-44)
- [브라우저 렌더링 파이프라인에 대해서 설명해주세요](/cs#fe-9)
- [reflow와 repaint의 차이점에 대해서 설명해주세요](/cs#fe-2)
- [script 태그에서 async와 defer의 차이점에 대해서 설명해주세요](/cs#fe-16)
- [브라우저가 폰트를 적용하는 과정을 설명해주세요](/cs#fe-106)
- [User-Agent에 대해서 설명해주세요](/cs#fe-138)
- [웹뷰(WebView)란 무엇인가요?](/cs#fe-99)

### HTTP

- [HTTP란 무엇인지 설명해 주세요](/cs#fe-52)
- [브라우저 주소창에 URL을 입력하면 어떤 일이 일어나나요?](/cs#url-to-page)
- [GET과 POST의 차이는 무엇인가요?](/cs#get-vs-post)
- [네트워크 통신에서 Body(Payload)와 Header의 차이는 무엇인가요?](/cs#fe-53)
- [Content-Type 헤더에 대해서 설명해주세요](/cs#fe-88)
- [쿠키와 세션에 대해 설명해주세요](/cs#fe-145)
- [HTTP/2의 특징에 대해 설명해주세요](/cs#fe-130)

### 네트워크 기초

- [OSI 7계층에 대해서 설명해주세요](/cs#fe-123)
- [TCP 3-way handshake 과정에 대해서 설명해주세요](/cs#fe-119)
- [TLS 핸드셰이크 과정에 대해 설명해주세요](/cs#fe-137)
- [CDN이 무엇인지 설명해주세요](/cs#fe-59)

### 캐싱

- [브라우저 메모리 캐시와 디스크 캐시가 무엇인지 설명해주세요](/cs#fe-101)
- [Cache-Control 헤더에 대해 설명해주세요](/cs#fe-98)
- [HTTP의 ETag에 대해서 설명해주세요](/cs#fe-124)
- [stale-while-revalidate에 대해 설명해주세요](/cs#fe-128)
- [HTML link 요소의 rel 속성 값 preconnect, preload, prefetch에 대해 설명해주세요](/cs#fe-76)

### 보안

- [CORS란 무엇이고 왜 필요한가요?](/cs#cors)
- [CORS 설정 없이 SOP를 우회하여 외부 서버와 통신할 수 있는 방법이 있을까요?](/cs#fe-68)
- [인증과 인가에 대해 설명해주세요](/cs#fe-92)
- [JWT(Json Web Token)의 장점은 무엇인가요?](/cs#fe-87)
- [XSS 공격이란 무엇이며, 프론트엔드에서 이를 방어하기 위한 방법을 설명해주세요](/cs#fe-134)
- [`<a>` 태그를 이용해 외부 페이지를 열 때 보안상 고려해야 할 점은 무엇인가요?](/cs#fe-96)

### 웹 성능

- [웹 애플리케이션의 성능을 최적화할 수 있는 방법들에 대해서 아는대로 설명해주세요](/cs#fe-19)
- [이미지 크기가 클 경우 렌더링 속도가 느려질 텐데, 이를 개선하기 위한 방법들을 설명해주세요](/cs#fe-28)
- [알고 있는 이미지 포맷과 각 포맷별 특징을 알려주세요](/cs#fe-66)
- [Core Web Vitals란 무엇인가요?](/cs#fe-109)
- [퍼포먼스를 분석할 때 Chrome DevTools에서 어떤 지표를 체크해야 하나요?](/cs#fe-150)

### 운영체제와 데이터베이스

- [멀티 프로세스와 멀티 스레드에 대해 설명해주세요](/cs#fe-131)
- [관계형 데이터베이스와 비관계형 데이터베이스에 대해 설명해주세요](/cs#fe-127)

### 개발 도구와 빌드

- [Node.js의 주요 특징에 대해 설명해주세요](/cs#fe-132)
- [dependency, devDependency, peerDependency에 대해서 설명해주세요](/cs#fe-116)
- [npm install과 npm ci의 차이점에 대해 설명해주세요](/cs#fe-93)
- [패키지 매니저 pnpm과 yarn berry에 대해 설명해주세요](/cs#fe-91)
- [Yarn과 Yarn Berry의 차이점에 대해서 설명해주세요](/cs#fe-148)
- [webpack, rollup과 같은 번들러는 왜 필요한지 설명해주세요](/cs#fe-46)
- [트리 쉐이킹에 대해 설명해주세요](/cs#fe-110)
- [JSON Schema에 대해 설명해주세요](/cs#fe-125)
- [모노레포란 무엇인가요?](/cs#fe-81)

### 협업과 배포

- [알고 계신 git 브랜치 전략들에 대해 소개해주세요](/cs#fe-82)
- [CI/CD란 무엇인지 설명해주세요](/cs#fe-70)
- [Storybook을 알고 계신가요? Storybook이란 무엇인지 설명해주세요](/cs#fe-117)
- [효과적으로 디버깅하기 위한 방법에 대해서 설명해주세요](/cs#fe-84)

### 테스트와 설계

- [TDD란 무엇인지 설명해주세요](/cs#fe-64)
- [테스트하기 쉬운 코드의 조건들에 대해 설명해주세요](/cs#fe-97)
- [프론트엔드 E2E 테스트에 대해서 설명해주세요](/cs#fe-27)
- [결합도와 응집도에 대해 설명해주세요](/cs#fe-120)

### 문제 해결 상황

- [백엔드 API의 응답이 느려 사용성에 악영향이 발생하는 상황에서 어떻게 대응하실 건가요?](/cs#fe-142)
- [예상치 못하게 외부 라이브러리의 버그로 인해 기능에 문제가 생겼다면, 어떤 절차로 해결하실 건가요?](/cs#fe-143)

## 알고리즘·자료구조

### 배열과 연결 리스트

- [배열과 연결 리스트의 차이는 무엇인가요?](/algorithm-data-structure#array-vs-linked-list)

### 스택과 큐

- [스택과 큐는 어디에 쓰이나요?](/algorithm-data-structure#stack-queue)
- [스택을 활용하여 브라우저의 뒤로가기/앞으로가기 기능을 구현하는 방법을 설명해주세요](/algorithm-data-structure#fe-146)
