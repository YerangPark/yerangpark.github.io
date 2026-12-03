# Computer Science

프론트엔드 면접에서 자주 나오는 컴퓨터 과학 기초를 정리합니다.

## 목차

[[toc]]

## 기술 질문 {#questions}

### 브라우저와 DOM {#browser}

#### Node와 Element의 차이에 대해 설명해주세요 {#fe-62 .q}

Node는 DOM 트리를 이루는 모든 구성 요소를 아우르는 상위 개념이고, Element는 그중 **태그로 표현되는 노드만** 가리키는 하위 타입입니다. 즉 모든 Element는 Node이지만, 모든 Node가 Element는 아닙니다.

- **Node 종류**: 문서 전체를 나타내는 Document, 태그인 Element, 글자인 Text, 주석인 Comment 등이 모두 Node입니다.
- **상속 관계**: `HTMLDivElement → HTMLElement → Element → Node` 순으로 상속되므로, Element는 Node의 기능을 그대로 가지면서 `id`, `classList`, `getAttribute()`, `querySelector()` 같은 태그 전용 기능을 추가로 가집니다.
- **API 차이**: `textContent`는 Node 속성이라 텍스트 노드에서도 쓸 수 있지만, `innerHTML`은 Element에만 있습니다.

| 구분 | Node 계열 | Element 계열 |
| --- | --- | --- |
| 자식 목록 | `childNodes` (`NodeList`, 텍스트·주석 포함) | `children` (`HTMLCollection`, 태그만) |
| 형제 탐색 | `nextSibling` | `nextElementSibling` |

```js
// HTML: <ul> 안에 줄바꿈과 함께 <li>A</li> 하나
ul.childNodes.length; // 3 (공백 텍스트 노드 + li + 공백 텍스트 노드)
ul.children.length;   // 1 (li만)
```

실무에서는 줄바꿈·공백도 텍스트 노드로 잡히기 때문에, 태그만 다루고 싶다면 `children`처럼 Element 기반 API를 쓰는 것이 안전합니다.

##### 추가 학습 자료

- [[뉴렉처] Node와 Element Node, 그리고 childNodes, children](https://www.youtube.com/watch?v=pNqlLVEvnQo)

#### 이벤트 전파(event propagation)에 대해서 설명해주세요 {#fe-18 .q}

이벤트 전파는 어떤 요소에서 이벤트가 발생했을 때, 그 이벤트가 DOM 트리를 따라 **위에서 아래로 내려갔다가 다시 위로 올라가며** 여러 요소의 리스너를 거치는 흐름을 말합니다.

1. **캡처링 단계**: `window`에서 출발해 조상 요소들을 거쳐 실제 이벤트가 일어난 요소 쪽으로 내려갑니다.
2. **타깃 단계**: 이벤트가 발생한 요소(`event.target`)에 도착해 그 요소의 리스너가 실행됩니다.
3. **버블링 단계**: 타깃에서 다시 부모, 조부모 순으로 `window`까지 거슬러 올라갑니다.

- `addEventListener`는 기본적으로 **버블링 단계**에서 동작하며, 세 번째 인자로 `{ capture: true }`(또는 `true`)를 넘기면 캡처링 단계에서 실행됩니다.
- `focus`, `blur`처럼 버블링되지 않는 이벤트도 있습니다.
- 전파를 멈추고 싶다면 `event.stopPropagation()`을 호출합니다. 같은 요소의 다른 리스너까지 막으려면 `stopImmediatePropagation()`을 씁니다.

```js
parent.addEventListener('click', () => console.log('parent capture'), true);
parent.addEventListener('click', () => console.log('parent bubble'));
child.addEventListener('click', () => console.log('child'));
// child 클릭 시: parent capture → child → parent bubble
```

이 흐름을 이해하면 이벤트 위임처럼 부모 하나에서 여러 자식의 이벤트를 처리하는 패턴을 활용할 수 있습니다.

##### 추가 학습 자료

- [[JAVASCRIPT.INFO] 버블링과 캡처링](https://ko.javascript.info/bubbling-and-capturing)
- [[Inpa Dev] 한눈에 이해하는 이벤트 흐름 제어](https://inpa.tistory.com/entry/JS-%F0%9F%93%9A-%EB%B2%84%EB%B8%94%EB%A7%81-%EC%BA%A1%EC%B3%90%EB%A7%81)

#### 이벤트 버블링과 캡처링에 대해 설명해주세요 {#fe-47 .q}

두 개념은 이벤트가 DOM 트리를 지나가는 **방향**의 차이입니다. 버블링은 이벤트가 발생한 요소에서 조상 방향으로 **올라가고**, 캡처링은 최상위에서 타깃 요소 방향으로 **내려옵니다**.

- **버블링**: 버튼을 누르면 버튼 → 부모 `div` → `body` → `document` → `window` 순으로 리스너가 호출됩니다. `addEventListener`의 기본 동작입니다.
- **캡처링**: 반대로 `window`부터 시작해 타깃까지 내려오며, 리스너 등록 시 `{ capture: true }`를 주어야 이 단계에서 실행됩니다.

**활용 예시**
- **이벤트 위임(버블링)**: `ul`에 리스너 하나만 달고 `event.target.closest('li')`로 클릭된 항목을 찾으면, 항목이 동적으로 추가돼도 리스너를 다시 붙일 필요가 없고 메모리도 아낄 수 있습니다.
- **선처리(캡처링)**: 모달 바깥 클릭 감지, 전역 로깅, 특정 조건에서 하위 요소로 가는 이벤트를 먼저 가로채는 경우에 유용합니다.

**주의할 점과 제어 방법**
- 중첩된 요소에 같은 이벤트 리스너가 있으면 **의도치 않게 여러 번 처리**될 수 있습니다.
- 위임 시 `target`이 기대한 요소가 아니라 그 안의 아이콘·텍스트일 수 있어 `closest()` 등으로 보정해야 합니다.
- `stopPropagation()`은 **전파를 중단**하고, `preventDefault()`는 링크 이동·폼 제출 같은 **브라우저 기본 동작을 막습니다**. 둘은 역할이 다르므로 구분해서 사용합니다.

#### event.target과 event.currentTarget의 차이점은 무엇인가요? {#fe-58 .q}

`event.target`은 **이벤트가 처음 발생한 요소**이고, `event.currentTarget`은 **지금 실행 중인 리스너가 등록된 요소**입니다. 이벤트가 버블링되면서 리스너가 부모에 있을 때 두 값이 달라집니다.

- **target**: 사용자가 실제로 클릭한 가장 안쪽 요소로, 전파 중에도 바뀌지 않습니다.
- **currentTarget**: 전파 단계마다 해당 리스너가 붙은 요소로 바뀝니다. 핸들러가 끝나면 `null`이 됩니다.

```js
// 카드 안에 이미지와 제목이 있고, 리스너는 카드에 등록
card.addEventListener('click', (e) => {
  console.log(e.target);        // 클릭한 위치에 따라 img 또는 h3
  console.log(e.currentTarget); // 항상 card
});
```

- **이벤트 위임**에서는 `target`으로 어떤 자식이 클릭됐는지 판별합니다.
- 리스너가 붙은 요소 자체의 데이터(`dataset` 등)를 읽고 싶다면 `currentTarget`을 써야 안전합니다. 자식 요소를 클릭했을 때 `target`을 쓰면 엉뚱한 요소를 참조하는 버그가 생기기 쉽습니다.

##### 추가 학습 자료

- [[MDN] Event: currentTarget property](https://developer.mozilla.org/en-US/docs/Web/API/Event/currentTarget)
- [[Mong dev blog] event.target, event.currentTarget의 차이(feat. 이벤트 버블링)](https://mong-blog.tistory.com/entry/JS-eventtarget-eventcurrentTarget%EC%9D%98-%EC%B0%A8%EC%9D%B4feat-%EC%9D%B4%EB%B2%A4%ED%8A%B8-%EB%B2%84%EB%B8%94%EB%A7%81)

#### localStorage와 sessionStorage의 차이점에 대해서 설명해주세요 {#fe-44 .q}

둘 다 Web Storage API로, 출처(origin)별로 문자열 키-값을 저장한다는 점은 같습니다. 차이는 **데이터가 얼마나 오래 살아남는지**와 **어디까지 공유되는지**입니다.

| 구분 | localStorage | sessionStorage |
| --- | --- | --- |
| 수명 | 직접 지우기 전까지 유지 | 탭(창)을 닫으면 삭제 |
| 공유 범위 | 같은 출처의 모든 탭·창 | 해당 탭 안에서만 |
| 활용 예 | 테마, 언어 설정, 최근 검색어 | 작성 중인 폼 임시 저장, 단계별 진행 상태 |

- 새로고침해도 sessionStorage는 유지되며, 탭을 복제하면 그 시점 값이 복사됩니다.
- 두 저장소 모두 **동기 API**이고 용량은 대략 5MB 정도라, 큰 데이터를 자주 읽고 쓰면 메인 스레드를 막을 수 있습니다.

**보안상 주의할 점**
- 같은 페이지의 JavaScript라면 누구나 읽을 수 있으므로, **XSS가 발생하면 그대로 탈취**됩니다. 저장소 자체에 암호화 기능도 없습니다.
- 따라서 액세스 토큰, 비밀번호 같은 **민감 정보는 저장하지 않는 것**이 원칙입니다.
- 인증 정보는 스크립트에서 접근할 수 없는 `HttpOnly`·`Secure`·`SameSite` 쿠키에 담고, 입력값 이스케이프와 CSP로 XSS 자체를 막는 것이 좋습니다.

##### 추가 학습 자료

- [[제로초] 로컬스토리지, 세션스토리지](https://www.zerocho.com/category/HTML&DOM/post/5918515b1ed39f00182d3048)
- [[Inpa Dev] [JS] LocalStorage / SessionStorage (vs 쿠키와 비교)](https://inpa.tistory.com/entry/JS-📚-localStorage-sessionStorage)

#### 브라우저 렌더링 파이프라인에 대해서 설명해주세요 {#fe-9 .q}

브라우저는 받은 HTML·CSS를 해석해 구조와 스타일을 합치고, 위치를 계산한 뒤 픽셀로 그려 화면에 합성합니다. 이 일련의 단계를 렌더링 파이프라인이라고 합니다.

1. **DOM 생성**: HTML 바이트를 문자 → 토큰 → 노드로 바꿔 문서 구조를 나타내는 DOM 트리를 만듭니다.
2. **CSSOM 생성**: CSS도 같은 방식으로 파싱해, 선택자별 스타일 규칙을 담은 CSSOM을 만듭니다. CSS는 렌더링을 막는 리소스입니다.
3. **렌더 트리 구성**: DOM과 CSSOM을 합쳐 실제로 보일 노드만 남깁니다. `display: none` 요소나 `head` 같은 요소는 빠지고, `visibility: hidden`은 공간을 차지하므로 포함됩니다.
4. **레이아웃(Reflow)**: 뷰포트 크기를 기준으로 각 노드의 정확한 위치와 크기를 계산합니다.
5. **페인트**: 텍스트, 색, 테두리, 그림자, 이미지 등을 레이어별 픽셀 정보로 그립니다.
6. **컴포지팅**: 나뉜 레이어를 GPU로 순서대로 합쳐 최종 화면을 만듭니다.

- 크기·위치가 바뀌면 4단계부터, 색만 바뀌면 5단계부터 다시 수행되므로 뒤 단계에서만 처리되는 변경일수록 비용이 작습니다.
- `transform`, `opacity`는 컴포지팅 단계에서만 처리될 수 있어 애니메이션에 유리합니다.

##### 추가 학습 자료

- [[MDN] 웹페이지를 표시한다는 것: 브라우저는 어떻게 동작하는가](https://developer.mozilla.org/ko/docs/Web/Performance/How_browsers_work)
- [[제주코딩베이스캠프] 브라우저는 어떻게 화면을 렌더링할까?](https://www.youtube.com/watch?v=z1Jj7Xg-TkU&t=284s)

#### reflow와 repaint의 차이점에 대해서 설명해주세요 {#fe-2 .q}

리플로우는 요소의 **크기·위치(기하 정보)를 다시 계산**하는 작업이고, 리페인트는 계산된 레이아웃은 그대로 둔 채 **색·그림자 같은 시각 정보만 다시 그리는** 작업입니다. 리플로우가 일어나면 리페인트도 뒤따르므로 리플로우가 더 비쌉니다.

- **리플로우 유발**: `width`, `height`, `margin`, `padding`, `font-size` 변경, DOM 추가·삭제, 창 크기 변경, 그리고 `offsetHeight`·`getBoundingClientRect()` 같은 레이아웃 값 읽기
- **리페인트만 유발**: `color`, `background-color`, `box-shadow`, `visibility` 변경
- 한 요소의 크기가 바뀌면 형제·부모·자식 레이아웃까지 연쇄적으로 다시 계산될 수 있어 비용이 커집니다.

**최적화 방법**
1. **애니메이션은 `transform`, `opacity`로**: 위치 이동을 `top/left` 대신 `translate`로 처리하면 레이아웃·페인트 없이 컴포지팅만으로 처리할 수 있습니다.
2. **읽기와 쓰기 분리**: 스타일을 바꾼 직후 레이아웃 값을 읽으면 강제 동기 레이아웃이 발생하므로, 값을 먼저 모아 읽고 변경은 한꺼번에 합니다.
3. **변경 묶기**: 스타일은 클래스 교체로 한 번에 바꾸고, 여러 노드는 `DocumentFragment`로 모아 한 번에 삽입합니다.
4. **`will-change`는 꼭 필요할 때만**: 레이어를 미리 분리해 주지만, 남용하면 메모리를 많이 씁니다.

##### 추가 학습 자료

- [[프론트맨] 프론트엔드 개발자 면접 단골 질문 6 | 리플로우와 리페인트](https://www.youtube.com/watch?v=HgEZ07U_OSc)

#### script 태그에서 async와 defer의 차이점에 대해서 설명해주세요 {#fe-16 .q}

두 속성 모두 HTML 파싱을 멈추지 않고 스크립트를 **병렬로 내려받는다**는 점은 같지만, **언제 실행되느냐**와 **실행 순서가 보장되느냐**가 다릅니다.

| 구분 | `async` | `defer` |
| --- | --- | --- |
| 다운로드 | 파싱과 병렬 | 파싱과 병렬 |
| 실행 시점 | 다운로드가 끝나는 즉시 (그동안 파싱 중단) | HTML 파싱이 모두 끝난 뒤, `DOMContentLoaded` 직전 |
| 실행 순서 | 먼저 받은 것부터 (순서 보장 X) | 문서에 적힌 순서대로 |
| 적합한 경우 | 다른 코드·DOM과 무관한 분석, 광고 스크립트 | DOM을 다루거나 서로 의존하는 앱 스크립트 |

- 아무 속성도 없는 일반 스크립트는 만나는 순간 파싱을 멈추고 다운로드·실행까지 마친 뒤 파싱을 재개합니다.
- 두 속성은 외부 스크립트(`src`가 있는 경우)에만 의미가 있고, `type="module"` 스크립트는 기본적으로 `defer`처럼 동작합니다.

##### 추가 학습 자료

- [[zorefcode] #shorts Async vs Defer](https://www.youtube.com/shorts/3peCiMg332o)
- [[JAVASCRIPT.INFO] defer, async 스크립트](https://ko.javascript.info/script-async-defer)

#### 브라우저가 폰트를 적용하는 과정을 설명해주세요 {#fe-106 .q}

웹 폰트는 CSS의 `@font-face` 선언을 통해 로드됩니다. 다만 선언만으로 바로 내려받는 것이 아니라, **실제로 그 폰트를 쓰는 텍스트가 렌더 트리에 있을 때** 요청이 시작되므로 다른 리소스보다 늦게 받아지는 경우가 많습니다.

1. **CSS 파싱**: HTML과 CSS를 해석하며 `@font-face`에 적힌 폰트 이름, `src`, 굵기 등을 등록합니다.
2. **사용 여부 확인**: 렌더 트리를 만들면서 해당 `font-family`를 쓰는 텍스트가 있는지 확인합니다.
3. **로드**: `src` 순서대로 `local()` 폰트를 먼저 찾고, 없으면 네트워크로 `woff2` 등의 파일을 요청합니다.
4. **대체와 교체**: 다운로드되는 동안 `font-display` 정책에 따라 텍스트를 숨기거나 대체 폰트로 보여 주고, 로드되면 웹 폰트로 바꿔 다시 그립니다.

- **FOIT**: 폰트가 올 때까지 글자가 보이지 않다가 나타나는 현상 (`font-display: block`)
- **FOUT**: 대체 폰트로 먼저 보이다가 웹 폰트로 바뀌며 글자 모양이 튀는 현상 (`font-display: swap`)

**줄이는 방법**
- `<link rel="preload" as="font" crossorigin>`으로 중요한 폰트를 **일찍 요청**합니다.
- `font-display: optional`을 쓰면 짧은 시간 안에 오지 않은 폰트는 이번 페이지에서 쓰지 않아 깜빡임이 없습니다.
- `woff2` 사용, 서브셋으로 필요한 글자만 포함, `size-adjust` 등으로 대체 폰트 크기를 맞추는 것도 도움이 됩니다.

##### 추가 학습 자료

- [[rldnd.net] 웹에서 사용되는 font에 대해서 좀 알아보자](https://www.rldnd.net/font-)
- [[요즘IT] 개발자에게 웹 폰트 최적화가 중요한 이유](https://yozm.wishket.com/magazine/detail/2107/)

#### User-Agent에 대해서 설명해주세요 {#fe-138 .q}

`User-Agent`는 요청을 보낸 클라이언트가 **어떤 브라우저, 엔진, 운영체제, 기기인지** 알려 주는 HTTP 요청 헤더입니다. 서버는 요청 헤더로, 클라이언트에서는 `navigator.userAgent`로 확인할 수 있습니다.

```
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36
```

- **활용 예**: 접속 환경 통계 수집, 모바일/데스크톱 페이지 분기, 특정 브라우저에서만 생기는 버그 우회, 앱 웹뷰 여부 판별 등에 쓰입니다.
- **한계**: 위 예시처럼 호환성 때문에 여러 브라우저 이름이 섞여 있어 파싱이 까다롭고, 사용자가 쉽게 바꿀 수 있어 신뢰할 수 없습니다. 최근 브라우저는 개인정보 보호를 위해 정보를 줄이고 있으며, Chromium 계열은 대안으로 **User-Agent Client Hints**를 제공합니다.
- **권장 방식**: 기능 지원 여부는 UA 대신 `'IntersectionObserver' in window`, `CSS.supports()` 같은 **기능 감지**로 판단하고, 화면 대응은 미디어 쿼리 기반 **반응형 디자인**으로 처리하는 것이 좋습니다.

면접에서 경험을 묻는다면, 로그에 UA를 남겨 특정 iOS 버전의 렌더링 버그를 재현·분석했던 사례처럼 **"왜 UA가 필요했고, 기능 감지로는 왜 부족했는지"**를 함께 설명하면 좋습니다.

##### 추가 학습 자료

- [MDN User-Agent](https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Headers/User-Agent)

#### 웹뷰(WebView)란 무엇인가요? {#fe-99 .q}

웹뷰는 **네이티브 앱 화면 안에 웹 페이지를 띄워 주는 브라우저 컴포넌트**입니다. Android는 `WebView`, iOS는 `WKWebView`를 사용하며, 웹 기술로 만든 화면을 앱의 일부처럼 보여 주는 하이브리드 앱에서 주로 쓰입니다.

**장점**
- **한 번 개발, 여러 플랫폼**: 같은 웹 코드로 Android, iOS, 웹 화면을 함께 운영할 수 있습니다.
- **빠른 배포**: 웹 서버만 갱신하면 되므로 스토어 심사 없이 바로 수정 사항을 반영할 수 있어, 이벤트 페이지처럼 자주 바뀌는 화면에 적합합니다.

**단점**
- **성능**: 복잡한 애니메이션, 긴 리스트, 무거운 연산에서는 네이티브보다 느리고 체감 품질이 떨어질 수 있습니다.
- **네이티브 기능 제약**: 카메라, 푸시, 파일, 결제 등은 **JS 브릿지**를 거쳐야 하고, 플랫폼별 동작 차이도 맞춰야 합니다.
- **보안**: 신뢰할 수 없는 URL을 열거나 브릿지를 과하게 노출하면 악성 스크립트가 네이티브 기능을 호출할 위험이 있어, 허용 도메인 제한 등이 필요합니다.

**PWA와의 차이**
- 웹뷰는 **네이티브 앱이라는 껍데기 안에서** 웹을 실행하므로 스토어 배포가 필요합니다.
- PWA는 서비스 워커, 매니페스트 등 **웹 표준만으로** 설치·오프라인·푸시 같은 앱 경험을 제공하며, 브라우저에서 바로 설치할 수 있습니다. 대신 iOS 등에서 쓸 수 있는 네이티브 기능 범위가 더 좁습니다.

##### 추가 학습 자료

- [[토스페이먼츠] 웹뷰(WebView)](https://docs.tosspayments.com/resources/glossary/webview)
- [[인프런] 웹뷰를 이용해 웹 서비스를 앱으로 빠르게 구현하기](https://www.youtube.com/watch?v=hsh8BS7gyrY)

### HTTP {#http}

#### HTTP란 무엇인지 설명해 주세요 {#fe-52 .q}

HTTP는 클라이언트가 **요청**을 보내고 서버가 **응답**을 돌려주는 방식으로 웹에서 데이터를 주고받기 위한 애플리케이션 계층 프로토콜입니다.

- **구성**: 요청은 메서드(`GET`, `POST` 등)·URL·헤더·바디로, 응답은 상태 코드(`200`, `404` 등)·헤더·바디로 이루어집니다.
- **무상태(Stateless)**: 서버는 이전 요청을 기억하지 않으므로, 로그인 같은 상태는 쿠키·세션·토큰으로 따로 유지합니다.
- **전송 기반**: HTTP/1.1·2는 TCP 위에서, HTTP/3는 UDP 기반 QUIC 위에서 동작합니다.
- **다양한 데이터**: HTML, JSON, 이미지 등 어떤 형식이든 `Content-Type`으로 종류를 알려 주고 전송합니다.
- **HTTPS**: HTTP에 TLS 암호화를 더해 도청·변조·사칭을 막은 버전입니다.

**RESTful API**는 REST 아키텍처 원칙을 따르는 HTTP API를 말합니다. 자원은 **URI(명사)**로 표현하고, 그 자원에 대한 행위는 **HTTP 메서드(동사)**로 나타냅니다.

```
GET    /posts      # 목록 조회
POST   /posts      # 생성
PATCH  /posts/7    # 7번 글 일부 수정
DELETE /posts/7    # 7번 글 삭제
```

REST의 주요 제약으로는 **클라이언트-서버 분리**, **무상태성**, **캐시 가능성**, **일관된 인터페이스**, **계층화된 시스템** 등이 있습니다.

##### 추가 학습 자료

- [[토스 페이먼츠 개발자 센터] HTTP 프로토콜](https://docs.tosspayments.com/resources/glossary/http-protocol)
- [[IBM] REST, RESTful API 란 무엇인가요?](https://www.ibm.com/kr-ko/topics/rest-apis)
- [[Naver D2] 그런 REST API로 괜찮은가](https://www.youtube.com/watch?v=RP_f5dMoHFc)
- [[생활코딩] 기계들의 대화법 - REST API](https://www.youtube.com/watch?v=PmY3dWcCxXI)

#### 브라우저 주소창에 URL을 입력하면 어떤 일이 일어나나요? {#url-to-page .q}

1. **URL 해석**: 프로토콜·도메인·경로를 나눕니다.
2. **DNS 조회**: 브라우저·OS 캐시를 확인하고, 없으면 DNS 서버에 물어 IP 주소를 얻습니다.
3. **연결 수립**: TCP 3-way handshake 후, HTTPS라면 TLS handshake로 암호화 키를 맞춥니다.
4. **HTTP 요청·응답**: 서버가 HTML을 돌려줍니다.
5. **렌더링**: HTML → DOM, CSS → CSSOM을 만들고 합쳐 렌더 트리를 만든 뒤 레이아웃 → 페인트 → 합성 순서로 화면에 그립니다.

::: tip 꼬리 질문
- DNS 캐시는 어디어디에 있나요?
- 렌더링을 막는(render-blocking) 리소스는 무엇이고 어떻게 줄이나요?
:::

##### 추가 학습 자료

- [[미쿡엔지니어] 브라우저에서 google.com을 치면 일어나는 일들에 대해 알아볼까요?

#### GET과 POST의 차이는 무엇인가요? {#get-vs-post .q}

- **GET**은 리소스를 조회합니다. 데이터는 URL 쿼리에 실리고, 같은 요청을 여러 번 보내도 결과가 같은 **멱등성**을 가지며 캐시될 수 있습니다.
- **POST**는 리소스를 생성하거나 처리를 요청합니다. 데이터는 요청 본문에 실리고, 멱등하지 않습니다.
- 본문에 실었다고 안전한 것은 아니며, 민감한 데이터는 HTTPS로 보내야 합니다.

#### 네트워크 통신에서 Body(Payload)와 Header의 차이는 무엇인가요? {#fe-53 .q}

Header는 **메시지에 대한 설명(메타데이터)**이고, Body는 **실제로 전달하려는 내용물**입니다. 택배로 비유하면 Header는 송장, Body는 상자 안의 물건입니다.

- **Header**: 이름-값 쌍으로 이루어지며, 수신 측이 메시지를 어떻게 해석하고 처리할지 알려 줍니다.
  - 예: `Content-Type`(데이터 형식), `Authorization`(인증 정보), `Cache-Control`(캐시 정책), `Cookie`
- **Body**: 헤더 뒤 빈 줄 다음에 오는 본문으로, JSON, 폼 데이터, 파일, HTML 등 실제 데이터가 담깁니다.
  - `GET` 요청이나 `204`, `304` 응답처럼 바디가 없는 경우도 있습니다.

```
POST /api/login HTTP/1.1
Content-Type: application/json   ← Header

{"id": "rang", "pw": "****"}      ← Body
```

**Header 크기 제한**
- HTTP 명세 자체에는 정해진 상한이 없지만, Nginx·Apache 같은 웹 서버나 프록시가 보통 **수 KB~수십 KB 수준**으로 제한합니다.
- 초과하면 `431 Request Header Fields Too Large`나 `400` 계열 오류가 반환되므로, 쿠키를 과도하게 키우거나 큰 데이터를 헤더에 넣지 않아야 합니다.

##### 추가 학습 자료

- [[MDN] HTTP 헤더](https://developer.mozilla.org/ko/docs/Web/HTTP/Headers)

#### Content-Type 헤더에 대해서 설명해주세요 {#fe-88 .q}

`Content-Type`은 **메시지 바디에 담긴 데이터가 어떤 형식인지** 알려 주는 헤더입니다. 받는 쪽은 이 값을 보고 바디를 JSON으로 파싱할지, HTML로 렌더링할지 등을 결정합니다.

- **형식**: MIME 타입인 `type/subtype` 형태이며, 필요하면 `; charset=utf-8` 같은 파라미터를 붙입니다.
- **자주 쓰는 값**

| 값 | 용도 |
| --- | --- |
| `application/json` | JSON API 요청·응답 |
| `text/html` | HTML 문서 |
| `application/x-www-form-urlencoded` | 기본 HTML 폼 전송 (`a=1&b=2`) |
| `multipart/form-data` | 파일 업로드가 포함된 폼 |

- **잘못 지정하면** 서버가 바디를 해석하지 못해 빈 값으로 처리하거나 `415 Unsupported Media Type`을 반환할 수 있습니다. `fetch`로 `FormData`를 보낼 때는 boundary가 자동으로 붙도록 `Content-Type`을 직접 지정하지 않는 것이 좋습니다.

**Accept와의 차이**
- `Content-Type`은 "**내가 보내는** 데이터는 이 형식이다"를 뜻합니다.
- `Accept`는 클라이언트가 "**응답으로 받고 싶은** 형식은 이것이다"를 서버에 요청하는 헤더입니다. 서버는 이를 참고해 응답 형식을 고르고(콘텐츠 협상), 그 결과를 응답의 `Content-Type`으로 알려 줍니다.

##### 추가 학습 자료

- [[MDN] Content-Type](https://developer.mozilla.org/ko/docs/Web/HTTP/Headers/Content-Type)
- [[rookieand 벨로그] MIME type은 뭐고, Content-type은 뭔데?](https://velog.io/@rookieand/MIME-type%EC%9D%80-%EB%AD%90%EA%B3%A0-Content-type%EC%9D%80-%EB%AD%94%EB%8D%B0)

#### 쿠키와 세션에 대해 설명해주세요 {#fe-145 .q}

HTTP는 상태를 기억하지 않기 때문에, 로그인 여부 같은 정보를 이어 가려면 별도의 장치가 필요합니다. **쿠키는 정보를 브라우저에**, **세션은 정보를 서버에** 저장한다는 점이 핵심 차이입니다.

| 구분 | 쿠키 | 세션 |
| --- | --- | --- |
| 저장 위치 | 클라이언트(브라우저) | 서버(메모리, Redis 등) |
| 동작 | 서버가 `Set-Cookie`로 내려주면 이후 요청마다 자동 전송 | 서버가 세션 ID를 발급해 쿠키에 담고, 요청마다 ID로 데이터 조회 |
| 장점 | 서버 저장 공간 불필요 | 실제 데이터가 서버에만 있어 상대적으로 안전, 서버에서 즉시 무효화 가능 |
| 단점 | 값이 노출·변조될 수 있고 용량이 작음(약 4KB) | 사용자 수만큼 서버 자원 사용, 다중 서버 환경에서 세션 공유 필요 |

- 쿠키는 `HttpOnly`(JS 접근 차단), `Secure`(HTTPS 전용), `SameSite`(CSRF 완화), `Max-Age` 등의 속성으로 보안과 수명을 조절합니다.

**Web Storage로 대신하면 안 되나요?**
- `localStorage`·`sessionStorage`는 요청에 **자동으로 실리지 않고**, JavaScript로 언제든 읽을 수 있어 **XSS에 노출**되기 쉽습니다. 그래서 인증 정보는 `HttpOnly` 쿠키를 더 많이 사용합니다.

**세션 방식을 택하는 경우**
- 금융·관리자 시스템처럼 **보안 요구가 높을 때**, 그리고 **강제 로그아웃·동시 접속 기기 제한**처럼 서버가 로그인 상태를 직접 통제해야 할 때 적합합니다. 다만 서버 확장 시 Redis 같은 공용 세션 저장소가 필요하다는 트레이드오프가 있습니다.

##### 추가 학습 자료

- [[얄팍한 코딩사전] 쿠키, 세션, 캐시가 뭔가요?](https://www.youtube.com/watch?v=OpoVuwxGRDI)

#### HTTP/2의 특징에 대해 설명해주세요 {#fe-130 .q}

HTTP/2는 HTTP/1.1의 **연결 하나당 요청을 하나씩 처리해야 하는 구조적 한계**를 해결하기 위해 나온 버전입니다. 메서드·상태 코드 같은 의미는 그대로 두고, 데이터를 주고받는 방식을 **바이너리 프레임** 기반으로 바꿨습니다.

1. **멀티플렉싱**: 하나의 TCP 연결 안에서 여러 요청·응답을 독립된 **스트림**으로 쪼개 섞어 보내므로, 앞 응답이 늦어도 뒤 응답이 기다리지 않습니다. 도메인 샤딩이나 이미지 스프라이트 같은 우회 기법의 필요성이 줄었습니다.
2. **헤더 압축(HPACK)**: 매 요청마다 반복되는 쿠키, User-Agent 등의 헤더를 테이블로 관리해 **바뀐 부분만** 보내고, 허프만 코딩으로 크기를 더 줄입니다.
3. **스트림 우선순위**: 중요한 리소스(CSS 등)를 먼저 받도록 우선순위를 지정할 수 있습니다.
4. **서버 푸시**: 클라이언트가 요청하기 전에 필요한 리소스를 미리 보낼 수 있었지만, 효과가 적어 현재 주요 브라우저에서는 지원이 제거되었고 `103 Early Hints`·`preload`가 대안으로 쓰입니다.

**HTTP/1.1 파이프라이닝과의 차이**
- 파이프라이닝은 `keep-alive` 연결에서 응답을 기다리지 않고 요청을 **연달아 보내는** 방식이지만, 응답은 **요청 순서대로** 와야 합니다.
- 그래서 첫 응답이 느리면 뒤 응답이 모두 막히는 **HOL(Head-of-Line) Blocking**이 생기고, 구현 문제로 브라우저에서 거의 쓰이지 않았습니다. HTTP/2는 이 문제를 애플리케이션 계층에서 해결했지만, TCP 계층의 HOL Blocking은 남아 있어 HTTP/3(QUIC)가 등장했습니다.

##### 추가 학습 자료

- [[10분 테코톡] 아이크의 HTTP 2.0](https://www.youtube.com/watch?v=uhlvXrDpM-Y)
- [[Cloudflare] HTTP란? HTTP/2가 HTTP/1.1보다 빠른 이유는?](https://www.cloudflare.com/ko-kr/learning/performance/http2-vs-http1.1/)

### 네트워크 기초 {#network}

#### OSI 7계층에 대해서 설명해주세요 {#fe-123 .q}

OSI 7계층은 ISO가 정의한 네트워크 통신 참조 모델로, 통신 과정을 **역할별로 7단계로 나눈 것**입니다. 각 계층은 바로 아래 계층의 기능을 이용해 위 계층에 서비스를 제공하며, 보내는 쪽은 위에서 아래로 헤더를 붙이고(캡슐화) 받는 쪽은 아래에서 위로 떼어 냅니다.

| 계층 | 역할 | 단위·예시 |
| --- | --- | --- |
| 7. 응용 | 사용자 프로그램이 네트워크를 쓰는 창구 | HTTP, DNS, SMTP, FTP |
| 6. 표현 | 데이터 형식 변환, 인코딩, 암호화, 압축 | UTF-8, JPEG, TLS(일부) |
| 5. 세션 | 통신 연결의 시작·유지·종료 관리 | RPC, NetBIOS |
| 4. 전송 | 종단 간 신뢰성, 순서 보장, 흐름·혼잡 제어, 포트 구분 | 세그먼트 / TCP, UDP |
| 3. 네트워크 | IP 주소 기반 경로 선택(라우팅) | 패킷 / IP, 라우터 |
| 2. 데이터 링크 | 같은 네트워크 내 MAC 주소 기반 전달, 오류 검출 | 프레임 / 이더넷, 스위치 |
| 1. 물리 | 비트를 전기·빛·전파 신호로 전송 | 비트 / 케이블, 허브 |

**필요한 이유**
- **표준화**: 제조사와 시스템이 달라도 같은 규칙을 따르므로 서로 통신할 수 있습니다.
- **역할 분리**: 한 계층을 바꿔도 다른 계층에 영향이 적습니다. 예를 들어 유선에서 Wi-Fi로 바뀌어도 HTTP 코드는 그대로입니다.
- **문제 해결**: "물리 연결 문제인지, 라우팅 문제인지, 애플리케이션 문제인지" 계층별로 범위를 좁혀 장애 원인을 찾을 수 있습니다.

실제 인터넷은 이를 단순화한 **TCP/IP 4계층**(링크·인터넷·전송·응용)으로 동작합니다.

##### 추가 학습 자료

- [[10분 테코톡] 이오의 OSI 7계층](https://www.youtube.com/watch?v=wuOzMvNEzAg)
- [[cloudflare] OSI 모델이란?](https://www.cloudflare.com/ko-kr/learning/ddos/glossary/open-systems-interconnection-model-osi/)

#### TCP 3-way handshake 과정에 대해서 설명해주세요 {#fe-119 .q}

3-way handshake는 TCP가 데이터를 보내기 전에 **양쪽이 서로 보내고 받을 준비가 되었는지 확인하고, 시작 시퀀스 번호를 맞추는** 연결 수립 절차입니다.

1. **SYN** (클라이언트 → 서버): "연결하고 싶다"는 요청과 함께 클라이언트의 초기 시퀀스 번호(예: `x`)를 보냅니다.
2. **SYN + ACK** (서버 → 클라이언트): 요청을 받았다는 확인(`ACK = x + 1`)과 함께 서버 자신의 초기 시퀀스 번호(`y`)를 보냅니다.
3. **ACK** (클라이언트 → 서버): 서버 번호를 잘 받았다는 의미로 `ACK = y + 1`을 보내면 연결이 `ESTABLISHED` 상태가 됩니다.

**왜 세 번이어야 하나요?**
- 양쪽 모두 "내 신호가 상대에게 도착했다"는 사실을 확인하려면 **각자 SYN을 보내고 각자 ACK를 받아야** 합니다. 두 번만 주고받으면 서버는 자기 SYN이 클라이언트에 도착했는지 알 수 없습니다.
- 네트워크에 늦게 떠돌던 **오래된 SYN**으로 잘못된 연결이 생기는 것도 막을 수 있습니다.

**핸드셰이크 없이 보내는 프로토콜**
- **UDP**는 연결 수립 없이 바로 데이터를 보냅니다. 순서·도착 보장이 없는 대신 지연이 적어 실시간 영상, 게임, DNS 조회 등에 쓰이며, HTTP/3의 QUIC도 UDP 위에서 연결 설정을 더 짧게 줄였습니다.
- 참고로 연결 종료는 FIN/ACK를 주고받는 **4-way handshake**로 진행됩니다.

##### 추가 학습 자료

- [[따라學IT] 09. 연결지향형 TCP 프로토콜 - TCP 3Way Handshake](https://www.youtube.com/watch?v=Ah4-MWISel8)
- [[10분 테코톡] 🔮 수리의 TCP/IP](https://youtu.be/BEK354TRgZ8?feature=shared)

#### TLS 핸드셰이크 과정에 대해 설명해주세요 {#fe-137 .q}

TLS 핸드셰이크는 HTTPS 통신을 시작하기 전에 **서버가 진짜인지 확인하고, 이후 데이터를 암호화할 대칭키를 안전하게 나눠 갖는** 과정입니다. TCP 연결이 맺어진 직후에 진행됩니다. (아래는 RSA 키 교환 기준의 TLS 1.2 흐름입니다.)

1. **Client Hello**: 브라우저가 지원하는 TLS 버전, 암호화 방식(cipher suite) 목록, 무작위 값(Client Random)을 보냅니다.
2. **Server Hello + 인증서**: 서버가 사용할 버전과 암호화 방식을 고르고, 자신의 무작위 값(Server Random)과 **공개키가 담긴 인증서**를 보냅니다.
3. **인증서 검증**: 브라우저는 인증서가 신뢰하는 CA의 서명을 받았는지, 도메인과 유효기간이 맞는지 확인합니다.
4. **키 교환**: 브라우저가 Pre-Master Secret을 만들어 서버 공개키로 암호화해 보내고, 서버는 개인키로 복호화합니다.
5. **세션 키 생성**: 양쪽이 두 Random 값과 Pre-Master Secret으로 **같은 대칭키**를 각자 계산합니다.
6. **Finished**: 그 대칭키로 암호화한 확인 메시지를 주고받아 문제가 없으면 암호화된 HTTP 통신을 시작합니다.

- **비대칭키**는 키를 안전하게 전달하는 데만 쓰고, 실제 데이터는 빠른 **대칭키**로 암호화하는 것이 핵심입니다.
- 최신 **TLS 1.3**은 (EC)DHE 방식으로 키를 교환해 전방 보안성을 확보하고, 왕복 횟수를 1-RTT로 줄였습니다.

##### 추가 학습 자료

- [[cloudflare] TLS 핸드셰이크란 무엇일까요?](https://www.cloudflare.com/ko-kr/learning/ssl/what-happens-in-a-tls-handshake/)
- [[생활코딩] ssl 통신과정](https://www.youtube.com/watch?v=8R0FUF_t_zk)

#### CDN이 무엇인지 설명해주세요 {#fe-59 .q}

CDN(Content Delivery Network)은 여러 지역에 흩어진 **엣지 서버에 콘텐츠 사본을 캐싱해 두고, 사용자와 가까운 서버에서 응답하게 하는** 분산 네트워크입니다. 주로 이미지, JS, CSS, 폰트, 동영상 같은 정적 파일을 전달하는 데 사용됩니다.

**동작 방식**
1. 사용자가 `cdn.example.com`의 파일을 요청하면 DNS(또는 Anycast)가 **가장 가까운 엣지 서버**로 연결합니다.
2. 엣지에 캐시가 있으면(Cache Hit) 바로 응답합니다.
3. 없으면(Cache Miss) **원본 서버(Origin)**에서 받아 와 응답하고, 캐시 정책(`Cache-Control` 등)에 따라 저장해 둡니다.

**장점**
- **지연 시간 감소**: 물리적 거리가 짧아져 로딩이 빨라집니다.
- **원본 서버 부하 분산**: 대부분의 요청을 엣지가 처리해 트래픽 급증에도 안정적입니다.
- **가용성·보안**: 일부 엣지에 장애가 나도 다른 엣지가 처리하며, DDoS 방어나 TLS 처리 같은 기능을 함께 제공하기도 합니다.

**적용하기 좋은 경우**
- 사용자가 **여러 나라·지역에 분포**한 서비스
- 이벤트, 출시 등으로 **트래픽이 몰리는** 서비스나 대용량 미디어를 제공하는 서비스

배포 후에도 옛 파일이 남지 않도록 파일명에 해시를 넣거나 캐시 무효화(purge) 전략을 함께 세워야 합니다.

##### 추가 학습 자료

- [[toss payments 용어 사전] CDN(Content Delivery Network)](https://docs.tosspayments.com/resources/glossary/cdn)
- [[AWS] 콘텐츠 전송 네트워크(CDN)란 무엇인가요?](https://aws.amazon.com/ko/what-is/cdn/)

### 캐싱 {#caching}

#### 브라우저 메모리 캐시와 디스크 캐시가 무엇인지 설명해주세요 {#fe-101 .q}

둘 다 브라우저 HTTP 캐시가 리소스를 보관하는 장소로, **메모리 캐시는 RAM에**, **디스크 캐시는 SSD·HDD 같은 저장 장치에** 저장합니다. 개발자 도구 Network 탭의 Size 열에서 `(memory cache)`, `(disk cache)`로 구분해 볼 수 있습니다.

| 구분 | 메모리 캐시 | 디스크 캐시 |
| --- | --- | --- |
| 속도 | 매우 빠름 (거의 0ms) | 메모리보다 느림 |
| 수명 | 탭·프로세스가 살아 있는 동안 (탭을 닫으면 사라짐) | 브라우저를 껐다 켜도 유지 |
| 용량 | 작음 | 상대적으로 큼 |

**언제 어디에 저장되나요?**
- 브라우저는 **곧 다시 쓸 가능성이 높은 리소스**(같은 페이지에서 반복 사용되는 이미지, 방금 받은 스크립트 등)를 메모리에 두고, **나중 방문에도 재사용할 리소스**를 디스크에 둡니다.
- 예를 들어 같은 탭에서 페이지를 다시 그릴 때는 메모리 캐시가, 다음 날 다시 방문했을 때는 디스크 캐시가 쓰이는 식입니다.
- 어느 쪽에 저장할지는 개발자가 직접 정하는 것이 아니라 **브라우저가 리소스 크기, 사용 빈도, 메모리 상황 등을 보고 판단**하며, 기준도 브라우저마다 다릅니다. 개발자는 `Cache-Control` 등으로 **캐시 가능 여부와 기간**만 지정합니다.

#### Cache-Control 헤더에 대해 설명해주세요 {#fe-98 .q}

`Cache-Control`은 응답을 **누가(브라우저, CDN·프록시), 얼마나 오래, 어떤 조건으로** 캐시할 수 있는지 서버가 지시하는 HTTP 헤더입니다. 캐시를 잘 쓰면 요청 수를 줄여 로딩 속도와 서버 부하를 개선할 수 있지만, 잘못 쓰면 오래된 화면이 노출됩니다.

**주요 디렉티브**
- **`max-age=N`**: N초 동안은 서버에 묻지 않고 캐시를 사용합니다. (`s-maxage`는 공유 캐시 전용)
- **`no-cache`**: 저장은 하되, 사용할 때마다 서버에 **변경 여부를 확인**(재검증)합니다.
- **`no-store`**: 아예 저장하지 않습니다. 개인정보가 담긴 응답에 사용합니다.
- **`public` / `private`**: CDN 같은 공유 캐시에도 저장해도 되는지, 사용자 브라우저에만 저장해야 하는지 구분합니다.
- **`immutable`**: 유효 기간 안에는 새로고침해도 재검증하지 않습니다.

**리소스별 전략 예시**

```
// 파일명에 해시가 들어간 JS/CSS (main.3f9a1c.js)
Cache-Control: public, max-age=31536000, immutable

// 배포 시 바뀌어야 하는 index.html
Cache-Control: no-cache

// 사용자 개인 정보 API
Cache-Control: private, no-store
```

해시 파일은 내용이 바뀌면 이름이 바뀌므로 길게 캐시해도 안전하고, 진입점인 HTML은 항상 재검증해 새 해시 파일을 가리키게 하는 것이 일반적인 조합입니다.

**캐싱의 장점**: 네트워크 왕복과 전송량이 줄어 **로딩이 빨라지고**, **서버·CDN 비용과 부하가 감소**하며, 느린 모바일 환경에서 특히 체감 효과가 큽니다.

##### 추가 학습 자료

- [[toss tech] 웹 서비스 캐시 똑똑하게 다루기](https://toss.tech/article/smart-web-service-cache)

#### HTTP의 ETag에 대해서 설명해주세요 {#fe-124 .q}

`ETag`는 서버가 리소스의 **특정 버전에 붙이는 식별 값**입니다. 캐시된 리소스가 아직 최신인지 확인하는 **조건부 요청(재검증)**에 사용되어, 바뀌지 않았다면 본문 없이 응답할 수 있게 해 줍니다.

**동작 흐름**
1. 첫 응답에 `ETag: "v1-a8f3"`처럼 값을 담아 보냅니다.
2. 캐시가 만료되었거나 재검증이 필요하면, 브라우저는 `If-None-Match: "v1-a8f3"`를 붙여 요청합니다.
3. 서버의 현재 값과 같으면 **`304 Not Modified`**(본문 없음), 다르면 `200`과 새 리소스·새 ETag를 보냅니다.

- **값 생성**: 보통 파일 내용의 해시나 버전 번호로 만듭니다.
- **Strong / Weak**: 강한 ETag는 바이트 단위로 같아야 일치하고, `W/"..."` 형태의 약한 ETag는 의미상 같으면 일치로 봅니다.
- **`Last-Modified`와 비교**: 수정 시각 기반은 초 단위라 1초 안의 변경을 놓치거나, 내용은 같은데 시각만 바뀌는 경우가 있습니다. ETag는 내용 기준이라 더 정확합니다.

**Cache-Control과 함께 쓰기**
- 두 헤더는 역할이 다릅니다. `Cache-Control`은 **언제까지 묻지 않고 쓸지**를 정하고, `ETag`는 **물어봤을 때 바뀌었는지**를 판단합니다.
- 예를 들어 API 응답에 `Cache-Control: no-cache`와 ETag를 함께 주면, 매번 서버에 확인하되 변경이 없을 때는 `304`로 전송량을 크게 줄일 수 있습니다.
- `max-age`가 남아 있는 동안에는 재검증 요청 자체를 보내지 않으므로, 오래 캐시하는 정적 파일은 파일명 해시로 버전을 바꾸는 방식을 함께 사용합니다.

##### 추가 학습 자료

- [[MDN] ETag](https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Headers/ETag)
- [[생활코딩] HTTP Cache - 5. ETag](https://www.youtube.com/watch?v=cFsGpS9WHxw)

#### stale-while-revalidate에 대해 설명해주세요 {#fe-128 .q}

`stale-while-revalidate`는 `Cache-Control`의 디렉티브로, 캐시가 만료된 뒤에도 정해진 시간 동안은 **오래된(stale) 응답을 즉시 보여 주고, 그 사이 백그라운드에서 서버에 재검증해 캐시를 갱신**하도록 허용합니다. 사용자는 기다리지 않고, 데이터는 다음 요청부터 최신으로 바뀝니다.

```
Cache-Control: max-age=300, stale-while-revalidate=600
```

| 경과 시간 | 동작 |
| --- | --- |
| 0 ~ 5분 | 신선한 캐시를 그대로 사용 |
| 5 ~ 15분 | 오래된 캐시로 즉시 응답 + 백그라운드 갱신 |
| 15분 이후 | 일반 요청처럼 서버 응답을 기다림 |

- **장점**: 재검증으로 인한 대기 시간이 사라져 체감 속도가 좋아지고, 서버 응답이 느릴 때도 화면이 빠르게 뜹니다.
- **적합한 데이터**: 블로그 글 목록, 상품 카탈로그, 프로필 이미지처럼 **잠깐 이전 값이 보여도 문제없는 데이터**
- 같은 아이디어가 React Query·SWR 같은 클라이언트 데이터 페칭 라이브러리의 기본 전략으로도 쓰입니다.

**적합하지 않은 경우**
- 주식·코인 시세, 좌석 예매 현황, 재고 수량, 결제 금액처럼 **잠깐의 오차도 잘못된 결정이나 신뢰 하락으로 이어지는 데이터**에는 쓰지 않습니다. 이런 경우에는 `no-cache`로 매번 재검증하거나 실시간 통신을 사용합니다.

##### 추가 학습 자료

- [[Youthfulhps.dev] stale-while-revalidate 전략은 어떻게 활용되고 있을까](https://youthfulhps.dev/web/stale-while-ravalidate/)
- [RFC 5861 - HTTP Cache-Control Extensions for Stale Content](https://datatracker.ietf.org/doc/html/rfc5861)

#### HTML link 요소의 rel 속성 값 preconnect, preload, prefetch에 대해 설명해주세요 {#fe-76 .q}

세 가지 모두 `<link rel="...">`로 브라우저에 미리 준비할 일을 알려 주는 **리소스 힌트**입니다. 차이는 **무엇을**(연결인지 파일인지), **언제 쓸 것을**(지금 페이지인지 다음 페이지인지) 준비하느냐입니다.

| 값 | 미리 하는 일 | 대상 시점 | 우선순위 |
| --- | --- | --- | --- |
| `preconnect` | DNS 조회 + TCP + TLS 연결만 | 곧 요청할 외부 origin | - |
| `preload` | 리소스 다운로드 | **현재 페이지**에서 곧 필요 | 높음 |
| `prefetch` | 리소스 다운로드(유휴 시간에) | **다음 탐색**에서 필요할 수 있음 | 낮음 |

```html
<!-- 이미지 CDN과 미리 연결 -->
<link rel="preconnect" href="https://img.example-cdn.com" crossorigin>
<!-- CSS 안에서 늦게 발견되는 히어로 폰트를 일찍 요청 -->
<link rel="preload" href="/fonts/Title.woff2" as="font" type="font/woff2" crossorigin>
<!-- 다음 단계 페이지의 번들을 미리 받아 둠 -->
<link rel="prefetch" href="/assets/checkout.js">
```

- **preconnect**: 여러 개 걸면 오히려 연결 비용이 낭비되므로 핵심 origin 몇 개에만 씁니다. 가벼운 대안으로 `dns-prefetch`도 있습니다.
- **preload**: `as` 속성을 꼭 지정해야 하고, 실제로 쓰지 않으면 대역폭만 낭비되고 콘솔에 경고가 뜹니다. 폰트·LCP 이미지처럼 **늦게 발견되는 중요한 리소스**에 효과적입니다.
- **prefetch**: 현재 페이지 로딩을 방해하지 않도록 낮은 우선순위로 받아 HTTP 캐시에 넣어 두며, 사용자가 이동할 가능성이 높은 경로에 사용합니다.

##### 추가 학습 자료

- [[web.dev] 리소스 힌트로 브라우저 지원](https://web.dev/learn/performance/resource-hints?hl=ko)
- [[JsCafe] Preload Prefetch Preconnect | Network Optimization | System Design for frontend engineers](https://www.youtube.com/watch?v=PLYIrkT4OCg)

### 보안 {#security}

#### CORS란 무엇이고 왜 필요한가요? {#cors .q}

브라우저는 **동일 출처 정책(SOP)** 때문에 다른 출처(프로토콜·호스트·포트 중 하나라도 다름)의 응답을 스크립트가 읽지 못하게 막습니다.
CORS는 서버가 응답 헤더(`Access-Control-Allow-Origin` 등)로 "이 출처는 읽어도 된다"고 허락해 주는 방식입니다.

- 단순 요청이 아니면 브라우저가 먼저 `OPTIONS` **프리플라이트** 요청을 보내 허용 여부를 확인합니다.
- 쿠키를 함께 보내려면 서버가 정확한 출처와 `Access-Control-Allow-Credentials: true`를 응답해야 합니다.

##### 추가 학습 자료

- [[toss payments] CORS(교차 출처 리소스 공유)](https://docs.tosspayments.com/resources/glossary/cors)

#### CORS 설정 없이 SOP를 우회하여 외부 서버와 통신할 수 있는 방법이 있을까요? {#fe-68 .q}

SOP는 **브라우저**가 적용하는 정책이므로, 요청을 브라우저가 아닌 **서버를 거쳐 보내면** 우회할 수 있습니다. 이 중계 서버를 **프록시 서버**라고 합니다.

- 브라우저는 자신과 **같은 출처**의 프록시(예: `my-app.com/api`)로 요청을 보냅니다. 출처가 같으니 SOP에 걸리지 않습니다.
- 프록시는 받은 요청을 실제 API 서버(예: `api.other.com`)로 전달합니다. **서버 간 통신에는 SOP가 없기** 때문에 응답을 문제없이 받습니다.
- 프록시가 그 응답을 다시 브라우저에 돌려주면, 브라우저 입장에서는 동일 출처 응답이 됩니다.
- 개발 환경에서는 Vite/webpack dev server의 `proxy` 옵션, 운영 환경에서는 Nginx 리버스 프록시나 Next.js `rewrites` 등으로 구성하는 경우가 많습니다.

```js
// vite.config.js
export default {
  server: {
    proxy: { '/api': { target: 'https://api.other.com', changeOrigin: true } },
  },
};
```

##### 추가 학습 자료

- [[Stephen Biston] Resolve CORS Errors Once and For All: Three Methods](https://medium.com/@stephen.biston/resolve-cors-errors-once-and-for-all-three-methods-d821c258d025)
- [[toss payments] CORS #프락시-서버-사용하기](https://docs.tosspayments.com/resources/glossary/cors#%ED%94%84%EB%9D%BD%EC%8B%9C-%EC%84%9C%EB%B2%84-%EC%82%AC%EC%9A%A9%ED%95%98%EA%B8%B0)

#### 인증과 인가에 대해 설명해주세요 {#fe-92 .q}

**인증**(Authentication)은 "당신이 누구인가"를 확인하는 단계이고, **인가**(Authorization)는 "그 사람이 이 작업을 해도 되는가"를 판단하는 단계입니다. 보통 인증이 먼저 이뤄지고, 그 결과를 바탕으로 인가가 수행됩니다.

| 구분 | 인증 | 인가 |
| --- | --- | --- |
| 질문 | 누구인가? | 무엇을 할 수 있는가? |
| 예시 | ID/비밀번호 로그인, OTP, 생체 인식, MFA | 관리자만 게시글 삭제 가능 |
| 실패 시 HTTP | `401 Unauthorized` | `403 Forbidden` |

- 예를 들어 로그인에 성공한 일반 회원이 관리자 페이지에 들어가려 하면, 인증은 통과했지만 **권한이 없어 인가에 실패**합니다.

**대표적인 접근 제어 방식**

- **RBAC**: 사용자에게 `admin`, `editor` 같은 **역할**을 부여하고, 역할별로 권한을 정의합니다.
- **ABAC**: 부서, 근무 시간, 위치 등 **속성** 조합으로 판단해 더 세밀한 제어가 가능합니다.
- **ReBAC**: "이 문서의 소유자", "이 팀의 멤버"처럼 **사용자와 리소스 간 관계**를 기준으로 판단합니다.

##### 추가 학습 자료

- [[okta] 인증과 인가 비교](https://www.okta.com/kr/identity-101/authentication-vs-authorization/)
- [[okta] RBAC와 ABAC 의 특징 비교: 정의 및 사용 사례](https://www.okta.com/kr/identity-101/role-based-access-control-vs-attribute-based-access-control/)
- [[Permit] Understanding Relationship Based Access Control (ReBAC)](https://www.youtube.com/watch?v=xCqpxiPXnCk)

#### JWT(Json Web Token)의 장점은 무엇인가요? {#fe-87 .q}

JWT는 서버가 세션을 보관하지 않아도 되는 **자기 완결적(self-contained) 토큰**이라는 점이 가장 큰 장점이고, 같은 이유로 **발급 후 통제가 어렵다**는 점이 가장 큰 단점입니다.

**장점**

- **Stateless**: 서버가 세션 저장소를 둘 필요가 없어, 서버를 여러 대로 늘려도 세션 공유 문제가 없습니다.
- **정보 내장**: 페이로드에 사용자 ID, 권한 등의 클레임을 담을 수 있어 요청마다 DB를 조회하지 않아도 됩니다.
- **서명으로 무결성 보장**: 비밀 키로 서명하므로 내용이 변조되면 검증 단계에서 바로 걸러집니다. (단, 페이로드는 Base64URL 인코딩일 뿐 **암호화가 아니므로** 민감 정보는 넣지 않습니다.)

**단점**

- **즉시 무효화가 어려움**: 서버가 상태를 갖지 않아 탈취되거나 로그아웃한 토큰도 만료 전까지는 유효합니다. 동시 로그인 제한 같은 기능도 구현하기 까다롭습니다.
- **크기**: 세션 ID보다 훨씬 길어서 매 요청마다 전송되는 데이터량이 늘어납니다.
- 보완책으로 **짧은 만료의 Access Token + Refresh Token** 조합이나 블랙리스트를 쓰지만, 그만큼 상태 관리가 다시 생깁니다.

##### 추가 학습 자료

- [[얄팍한 코딩사전] 세션 VS. 토큰! JWT가 뭔가요?](https://www.youtube.com/watch?v=1QiOXWEbqYQ)
- [[yceffort] JWT의 단점과 주의사항](https://yceffort.kr/2021/05/drawback-of-jwt)

#### XSS 공격이란 무엇이며, 프론트엔드에서 이를 방어하기 위한 방법을 설명해주세요 {#fe-134 .q}

XSS(Cross-Site Scripting)는 공격자가 페이지에 **악성 스크립트를 끼워 넣어 다른 사용자의 브라우저에서 실행**시키는 공격입니다. 해당 사이트의 권한으로 실행되므로 쿠키·토큰 탈취, 계정 도용, 화면 조작 등이 가능합니다.

**유형**

- **Stored(저장형)**: 게시글·댓글 등에 스크립트가 DB에 저장되어, 그 페이지를 보는 모든 사용자에게 실행됩니다.
- **Reflected(반사형)**: URL 쿼리 등에 담긴 스크립트를 서버가 응답에 그대로 반영해 실행됩니다. 주로 조작된 링크 클릭을 유도합니다.
- **DOM 기반**: 서버를 거치지 않고, 클라이언트 JS가 `location.hash` 같은 값을 DOM에 그대로 삽입할 때 발생합니다.

**대응 방법**

- **출력 시 이스케이프**: 사용자 입력은 `textContent`처럼 텍스트로만 넣고, HTML이 꼭 필요하면 **DOMPurify** 등으로 sanitize합니다. React는 기본적으로 이스케이프하지만 `dangerouslySetInnerHTML`은 예외입니다.
- **입력 검증**: 서버에서 허용 형식 외의 값은 거부합니다.
- **CSP 헤더**: 스크립트 출처를 제한하고 인라인 스크립트 실행을 막습니다.
- **HttpOnly 쿠키**: JS에서 쿠키에 접근하지 못하게 해 탈취 피해를 줄입니다.

```js
const comment = '<img src=x onerror="alert(1)">';
el.innerHTML = comment;   // 스크립트 실행됨
el.textContent = comment; // 문자열로만 표시됨
```

##### 추가 학습 자료

- [[코드없는 프로그래밍] 크로스 사이트 스크립팅, XSS](https://www.youtube.com/watch?v=LfI6TAchgT4)

#### `<a>` 태그를 이용해 외부 페이지를 열 때 보안상 고려해야 할 점은 무엇인가요? {#fe-96 .q}

외부 링크는 우리가 통제할 수 없는 페이지로 이동하므로, `rel` 속성으로 **새 창의 접근 권한, 전달되는 정보, 검색엔진 평가**를 제한하는 것이 좋습니다.

- **`noopener`**: `target="_blank"`로 연 새 페이지가 `window.opener`로 원래 탭을 조작하지 못하게 합니다. 이를 막지 않으면 **탭내빙(Tabnabbing)** 공격에 노출됩니다. (최신 브라우저는 `_blank`에 기본 적용하지만 명시하는 편이 안전합니다.)
- **`noreferrer`**: 이동 시 `Referer` 헤더를 보내지 않아, URL에 포함된 토큰이나 내부 경로 같은 정보가 외부에 새지 않게 합니다. `noopener` 효과도 함께 가집니다.
- **`nofollow`**: 검색엔진에 "이 링크를 신뢰·추천하지 않는다"고 알려, 광고나 사용자 작성 링크가 SEO 평가에 영향을 주지 않게 합니다. (용도별로 `sponsored`, `ugc`도 있습니다.)
- 여러 값을 공백으로 조합할 수 있습니다.

```html
<a href="https://example.com" target="_blank" rel="noopener noreferrer nofollow">외부 링크</a>
```

**탭내빙 공격**

사용자가 링크로 연 새 탭에서, 악성 페이지가 `window.opener.location`을 바꿔 **원래 탭을 가짜 로그인 페이지로 바꿔치기**하는 공격입니다. 사용자는 원래 탭으로 돌아와 의심 없이 정보를 입력하게 됩니다. `noopener`로 `opener` 참조를 끊으면 막을 수 있습니다.

##### 추가 학습 자료

- [[요즘IT] 하이퍼링크를 신뢰할 수 없다면? noopener, noreferrer, nofollow](https://yozm.wishket.com/magazine/detail/1586/)

### 웹 성능 {#web-performance}

#### 웹 애플리케이션의 성능을 최적화할 수 있는 방법들에 대해서 아는대로 설명해주세요 {#fe-19 .q}

성능 최적화는 크게 **덜 보내고(용량), 늦게 보내고(지연 로딩), 다시 보내지 않고(캐싱), 렌더링을 막지 않는 것**으로 정리할 수 있습니다.

- **코드 스플리팅**: 라우트·컴포넌트 단위로 번들을 나누고 `import()` / `React.lazy`로 필요한 시점에 불러와 초기 JS 양을 줄입니다.
- **번들 경량화**: 트리 쉐이킹, minify, 무거운 라이브러리 교체로 전송량 자체를 줄입니다.
- **지연 로딩**: 화면 밖 이미지·iframe은 `loading="lazy"`나 Intersection Observer로 보일 때 로드합니다.
- **이미지 최적화**: 표시 크기에 맞게 리사이즈하고 WebP/AVIF 같은 효율적인 포맷을 사용합니다.
- **캐싱**: `Cache-Control`과 해시가 붙은 파일명으로 정적 자원을 오래 캐시하고, CDN으로 사용자 가까이에서 제공합니다.
- **스크립트 로딩 전략**: `<script>`에 `defer`나 `async`를 붙여 HTML 파싱을 막지 않게 하고, 중요한 리소스는 `preload`로 우선순위를 높입니다.
- **런타임 최적화**: 불필요한 리렌더링을 줄이고(메모이제이션), 긴 리스트는 가상화합니다.

측정 없이 최적화하지 않도록, Lighthouse나 Web Vitals로 **병목을 먼저 확인**하는 것이 중요합니다.

#### 이미지 크기가 클 경우 렌더링 속도가 느려질 텐데, 이를 개선하기 위한 방법들을 설명해주세요 {#fe-28 .q}

이미지 최적화는 **파일 자체를 가볍게 만들고, 필요한 크기만, 필요한 시점에, 가까운 곳에서** 받도록 하는 것이 핵심입니다.

1. **포맷 변경**: JPEG/PNG 대신 압축률이 좋은 **WebP, AVIF**를 사용합니다.
2. **크기 맞추기**: 실제 표시 크기보다 큰 원본을 보내지 않도록 리사이즈하고, `srcset`과 `sizes`로 기기 해상도에 맞는 이미지를 브라우저가 고르게 합니다.
3. **지연 로딩**: 첫 화면 밖 이미지는 `loading="lazy"`로 미룹니다. 반대로 첫 화면의 핵심 이미지(LCP)는 lazy를 빼고 `fetchpriority="high"`나 `preload`로 먼저 받습니다.
4. **CDN 활용**: 사용자와 가까운 엣지 서버에서 제공하고, 이미지 CDN의 자동 변환·리사이즈 기능을 활용합니다.
5. **레이아웃 고정**: `width`/`height`를 지정해 로딩 중 레이아웃이 밀리지 않게 합니다.

**최신 포맷 호환성 처리**

`<picture>` 요소에 여러 `<source>`를 나열하면 브라우저가 지원하는 첫 번째 포맷을 고르고, 모두 지원하지 않으면 `<img>`의 기본 이미지를 사용합니다.

```html
<picture>
  <source type="image/avif" srcset="hero.avif" />
  <source type="image/webp" srcset="hero.webp" />
  <img src="hero.png" alt="메인 배너" width="1200" height="600" />
</picture>
```

#### 알고 있는 이미지 포맷과 각 포맷별 특징을 알려주세요 {#fe-66 .q}

웹에서 주로 쓰는 포맷은 **JPEG, PNG, WebP, SVG**이며, 압축 방식(손실/무손실)과 표현 방식(비트맵/벡터)에 따라 적합한 용도가 다릅니다.

| 포맷 | 특징 | 적합한 용도 |
| --- | --- | --- |
| **JPEG** | **손실 압축**으로 용량이 작음. 투명도 미지원, 재저장할수록 화질 저하 | 색이 다양한 사진 |
| **PNG** | **무손실 압축**, 투명도(알파 채널) 지원. 사진에선 용량이 큼 | 로고, 스크린샷, 선명한 경계가 필요한 이미지 |
| **WebP** | Google이 만든 포맷. 손실/무손실, 투명도, 애니메이션 모두 지원하며 JPEG·PNG보다 작음 | 웹 이미지 전반 (구형 브라우저 대비 fallback 필요) |
| **SVG** | XML로 기술된 **벡터** 이미지. 확대해도 깨지지 않고 CSS/JS로 제어 가능 | 아이콘, 로고, 단순한 일러스트 |

- SVG는 도형이 복잡해질수록 코드가 길어져 오히려 무거워지므로 사진에는 맞지 않습니다.
- 최근에는 WebP보다 압축률이 더 좋은 **AVIF**도 많이 사용합니다.

##### 추가 학습 자료

- [[컴싸부] 이미지 확장자의 종류와 특징](https://www.youtube.com/watch?v=SRdTJyd5f_U)

#### Core Web Vitals란 무엇인가요? {#fe-109 .q}

Core Web Vitals는 Google이 정의한 **실제 사용자 경험을 대표하는 3가지 지표**로, 로딩 속도·반응성·시각적 안정성을 각각 측정합니다. 검색 순위에도 반영됩니다.

| 지표 | 측정 대상 | 좋음 기준 |
| --- | --- | --- |
| **LCP** (Largest Contentful Paint) | 뷰포트에서 가장 큰 이미지·텍스트 블록이 그려지는 시점 → **로딩** | 2.5초 이하 |
| **INP** (Interaction to Next Paint) | 클릭·탭·키 입력 후 다음 화면이 그려지기까지의 지연, 방문 중 가장 느린 상호작용 기준 → **반응성** | 200ms 이하 |
| **CLS** (Cumulative Layout Shift) | 예기치 않은 레이아웃 이동의 누적 점수 → **시각적 안정성** | 0.1 이하 |

- INP는 2024년에 기존의 FID를 대체했습니다.

**개선 방법**

- **LCP**: 서버 응답(TTFB) 단축, 핵심 이미지 `preload`·포맷 최적화, 렌더링 차단 리소스 제거
- **INP**: 긴 작업(Long Task)을 쪼개고, 불필요한 JS를 줄이며, 무거운 계산은 Web Worker로 넘겨 메인 스레드를 비워 둡니다.
- **CLS**: 이미지·광고 영역에 크기를 미리 지정하고, 폰트는 `font-display`와 대체 폰트 크기 조정으로 깜빡임에 의한 밀림을 줄입니다.

##### 추가 학습 자료

- [[web.dev] Web Vitals](https://web.dev/articles/vitals?hl=ko)

#### 퍼포먼스를 분석할 때 Chrome DevTools에서 어떤 지표를 체크해야 하나요? {#fe-150 .q}

DevTools에서는 주로 **Lighthouse로 전체 진단 → Performance·Network로 원인 추적 → Coverage·Memory로 세부 점검** 순서로 확인합니다.

- **Lighthouse**: 성능·접근성·SEO·Best Practices 점수와 함께 개선 항목을 제시해 출발점을 잡기 좋습니다.
- **Performance**: 페이지 로드나 상호작용을 녹화해 **FCP, LCP, CLS** 시점과 메인 스레드의 **Long Task**(50ms 이상)를 확인합니다. 어떤 스크립트가 블로킹하는지 플레임 차트로 볼 수 있습니다.
- **Network**: 리소스별 크기, **TTFB**, 워터폴을 보고 느린 API나 과도하게 큰 파일, 불필요한 요청을 찾습니다. Throttling으로 느린 네트워크도 재현합니다.
- **Coverage**: 로드됐지만 실제로 실행되지 않은 JS/CSS 비율을 보여줘 코드 스플리팅 대상을 찾는 데 유용합니다.
- **Memory**: Heap Snapshot을 비교해 메모리 누수나 **Detached DOM** 노드가 남아 있는지 확인합니다.

**FCP 기준**

첫 텍스트나 이미지가 그려지는 시점으로, **1.8초 이하**면 좋음, 3초를 넘기면 개선이 필요한 수준으로 봅니다.

**LCP가 느릴 때**

- LCP 요소(주로 히어로 이미지)를 `preload`하거나 `fetchpriority="high"`로 우선 로드합니다.
- 해당 이미지를 WebP/AVIF로 바꾸고 크기를 줄입니다. 단, LCP 요소에는 `loading="lazy"`를 쓰지 않습니다.
- 나머지 화면 밖 리소스는 지연 로딩해 대역폭을 LCP 리소스에 양보합니다.

##### 추가 학습 자료

- [[web.dev] 최대 콘텐츠 렌더링 시간 최적화](https://web.dev/articles/optimize-lcp?hl=ko)

### 운영체제와 데이터베이스 {#os-db}

#### 멀티 프로세스와 멀티 스레드에 대해 설명해주세요 {#fe-131 .q}

둘 다 여러 작업을 동시에 처리하기 위한 방법이지만, **멀티 프로세스는 메모리를 분리해 안정성**을, **멀티 스레드는 메모리를 공유해 효율성**을 얻는 방식입니다.

| 구분 | 멀티 프로세스 | 멀티 스레드 |
| --- | --- | --- |
| 메모리 | 프로세스마다 독립된 공간 | 같은 프로세스의 메모리(힙 등) 공유 |
| 장애 영향 | 하나가 죽어도 다른 프로세스는 유지 | 한 스레드 오류가 프로세스 전체에 영향 |
| 생성·전환 비용 | 큼 (컨텍스트 스위칭 무거움) | 작음 |
| 통신 | **IPC** 필요 (파이프, 소켓 등) → 복잡·느림 | 공유 메모리로 바로 접근 → 빠름 |
| 주의점 | 자원 사용량 증가 | **경쟁 조건** → 락·세마포어 등 동기화 필요 |

- **예시**: Chrome은 탭(사이트)마다 렌더러 프로세스를 분리해, 한 탭이 멈춰도 브라우저 전체가 죽지 않습니다. 반면 웹 서버나 게임 엔진은 요청·연산을 여러 스레드로 나눠 빠르게 처리합니다.
- 프론트엔드에서는 JS가 싱글 스레드이므로, 무거운 연산은 **Web Worker**로 별도 스레드에 넘겨 메인 스레드를 보호합니다.

##### 추가 학습 자료

- [[wooody92's blog] 멀티 프로세스(Multi Process)와 멀티 스레드(Multi Thread)](https://wooody92.github.io/os/%EB%A9%80%ED%8B%B0-%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4%EC%99%80-%EB%A9%80%ED%8B%B0-%EC%8A%A4%EB%A0%88%EB%93%9C/)
- [[얄팍한 코딩사전] 프로세스는 뭐고 스레드는 뭔가요?](https://www.youtube.com/watch?v=iks_Xb9DtTM)

#### 관계형 데이터베이스와 비관계형 데이터베이스에 대해 설명해주세요 {#fe-127 .q}

관계형 DB(RDB)는 **정해진 스키마의 테이블과 관계**로 데이터를 다루고, 비관계형 DB(NoSQL)는 **스키마가 유연한 다양한 데이터 모델**을 사용합니다.

**관계형 데이터베이스** (MySQL, PostgreSQL, Oracle)

- 행과 열로 구성된 테이블에 데이터를 저장하고, **외래키**로 테이블 간 관계를 맺습니다. 예: `users`와 `orders`를 `user_id`로 연결
- SQL과 **JOIN**으로 복잡한 조회가 쉽고, 스키마와 트랜잭션(ACID) 덕분에 **데이터 일관성**이 높습니다.
- 단점: 스키마 변경 시 마이그레이션 부담이 크고, 조인이 많아 여러 서버로 나누는 **수평 확장이 어렵습니다**.

**비관계형 데이터베이스** (MongoDB, Redis, Cassandra)

- Key-Value, Document, Column, Graph 등 목적에 맞는 모델을 사용하며, 필드를 자유롭게 추가할 수 있습니다.
- 구조가 자주 바뀌는 초기 서비스나 대용량·고트래픽 환경에 유리하고, **수평 확장**이 쉽습니다. 문서형은 관련 데이터를 한 문서에 담아 조인 없이 한 번에 읽을 수 있습니다.
- 단점: 스키마 강제가 약해 **데이터 형태가 제각각**이 되기 쉽고, 조인이 제한적이라 관계가 복잡하면 애플리케이션 코드에서 합쳐야 합니다.

정합성이 중요한 결제·주문 데이터는 RDB, 캐시·세션·로그처럼 빠르고 유연해야 하는 데이터는 NoSQL을 쓰는 식으로 **함께 사용**하는 경우가 많습니다.

##### 추가 학습 자료

- [[AWS] 관계형 데이터베이스와 비관계형 데이터베이스의 차이점은 무엇인가요?](https://aws.amazon.com/ko/compare/the-difference-between-relational-and-non-relational-databases/)

### 개발 도구와 빌드 {#tooling}

#### Node.js의 주요 특징에 대해 설명해주세요 {#fe-132 .q}

Node.js는 Chrome의 **V8 엔진** 위에서 자바스크립트를 브라우저 밖(서버, CLI 등)에서 실행할 수 있게 해 주는 **런타임**입니다. 파일 시스템, 네트워크 같은 OS 기능은 **libuv**를 통해 제공합니다.

**주요 특징**

- **싱글 스레드 이벤트 루프**: JS 코드는 하나의 메인 스레드에서 실행되며, 요청마다 스레드를 만들지 않아 컨텍스트 스위칭 비용이 적습니다.
- **논블로킹 I/O**: DB 조회나 파일 읽기 같은 I/O는 libuv(커널 비동기 API, 스레드 풀)에 맡기고, 결과를 기다리지 않고 다음 코드를 실행합니다.
- **이벤트 기반**: I/O가 끝나면 콜백이 큐에 들어가고, 이벤트 루프가 이를 꺼내 실행합니다. 덕분에 적은 자원으로 **동시 접속이 많은 I/O 위주 서버**(API 서버, 채팅, 스트리밍)에 강합니다.
- 프론트엔드와 같은 언어를 쓰고 npm 생태계가 커서, 빌드 도구·SSR 서버로도 널리 쓰입니다.

**적합하지 않은 경우**

이미지·영상 처리, 대규모 수치 연산처럼 **CPU를 오래 점유하는 작업**은 메인 스레드를 막아 다른 모든 요청이 지연됩니다. 이런 작업은 `worker_threads`로 분리하거나 다른 언어·서비스에 맡기는 것이 좋습니다.

##### 추가 학습 자료

- [[위키독스] Node.js의 기술적인 특징](https://wikidocs.net/223233)
- [[10분 테코톡] 유세지의 Node.js](https://www.youtube.com/watch?v=A04zlpL1Uw4)

#### dependency, devDependency, peerDependency에 대해서 설명해주세요 {#fe-116 .q}

세 가지 모두 `package.json`의 의존성 종류이며, **언제 필요한지**와 **누가 설치하는지**가 다릅니다.

- **`dependencies`**: 앱이 **실행될 때** 필요한 패키지입니다. 예: `react`, `axios`. 내 패키지를 설치하는 쪽에도 함께 설치됩니다.
- **`devDependencies`**: **개발·빌드·테스트 단계**에서만 필요한 패키지입니다. 예: `typescript`, `vite`, `eslint`, `vitest`. `npm install --omit=dev`나 내 패키지를 설치하는 쪽에서는 설치되지 않습니다.
- **`peerDependencies`**: "이 라이브러리를 쓰려면 **사용하는 쪽 프로젝트에 이 패키지가 있어야 한다**"는 호환성 선언입니다. 예: React 컴포넌트 라이브러리가 `"react": ">=18"`을 지정. 라이브러리가 직접 React를 포함하지 않으므로 **중복 설치나 인스턴스 충돌**(훅 오류 등)을 막을 수 있습니다.

```json
{
  "dependencies": { "zustand": "^5.0.0" },
  "devDependencies": { "typescript": "^5.6.0" },
  "peerDependencies": { "react": ">=18" }
}
```

**잘못 분류하면 생기는 문제**

- 개발용 도구를 `dependencies`에 넣으면 운영 이미지·설치 용량이 커지고, 불필요한 패키지만큼 **보안 취약점 노출면**도 늘어납니다.
- 반대로 런타임에 필요한 패키지를 `devDependencies`에 넣으면, 운영 환경에서 설치되지 않아 **실행 시 모듈을 찾지 못하는 오류**가 납니다.

##### 추가 학습 자료

- [[bohyeon-n] Peer Dependencies는 왜 쓸까?](https://bohyeon-n.github.io/deploy/etc/peerdependencies.html)

#### npm install과 npm ci의 차이점에 대해 설명해주세요 {#fe-93 .q}

`npm install`은 의존성을 **유연하게 맞춰 설치**하는 명령이고, `npm ci`는 lock 파일 그대로 **똑같은 환경을 재현**하는 명령입니다.

| 구분 | `npm install` | `npm ci` |
| --- | --- | --- |
| 기준 | `package.json`의 버전 범위(`^`, `~`) + lock 파일 | **`package-lock.json`만** 정확히 따름 |
| lock 파일 | 필요하면 **갱신**함 | 절대 수정하지 않음. `package.json`과 불일치하면 **에러로 중단** |
| `node_modules` | 기존 것을 유지하며 변경분만 반영 | **삭제 후 처음부터** 설치 |
| 개별 패키지 추가 | 가능 (`npm install lodash`) | 불가 |

- `npm ci`는 버전 해석 과정이 없어 깨끗한 환경에서는 빠르고, 누가 언제 실행해도 같은 결과를 보장하므로 **CI/CD 빌드**에 적합합니다.

**로컬에서 `npm ci`를 써도 되나요?**

써도 됩니다. 다만 매번 `node_modules`를 지우고 다시 받기 때문에 일상적인 개발에서는 느리게 느껴질 수 있습니다. 보통 로컬은 `npm install`, CI는 `npm ci`를 쓰고, "내 컴퓨터에서만 되는" 문제를 의심할 때 로컬에서도 `npm ci`로 깨끗하게 재설치해 보는 식으로 활용합니다.

##### 추가 학습 자료

- [[npm docs] npm-ci](https://docs.npmjs.com/cli/v8/commands/npm-ci)

#### 패키지 매니저 pnpm과 yarn berry에 대해 설명해주세요 {#fe-91 .q}

두 도구 모두 npm의 `node_modules` 방식이 가진 **디스크 낭비, 느린 설치, 유령 의존성** 문제를 해결하려고 등장한 패키지 매니저입니다.

**pnpm**

- 패키지를 컴퓨터의 **전역 저장소**(content-addressable store)에 한 번만 저장하고, 각 프로젝트의 `node_modules`에는 **하드 링크·심볼릭 링크**로 연결합니다.
- 같은 패키지를 여러 프로젝트가 공유하므로 **디스크 사용량이 적고 설치가 빠릅니다**.
- `package.json`에 선언한 패키지만 최상위에 노출하는 구조라 **유령 의존성**(선언하지 않은 하위 의존성을 import할 수 있는 문제)을 막습니다.
- workspace 기능으로 모노레포 구성에 많이 쓰입니다.

**Yarn Berry (Yarn 2+)**

- **PnP(Plug'n'Play)**: `node_modules`를 만들지 않고, `.pnp.cjs` 파일에 "어떤 패키지가 어디에 있는지"를 기록해 모듈을 바로 찾아갑니다. 탐색 비용이 줄고, 선언되지 않은 의존성 접근은 에러로 막습니다.
- 패키지는 `.yarn/cache`에 **zip 파일**로 보관되어 용량이 작습니다.
- **Zero-Install**: 이 캐시까지 git에 커밋하면, 클론하거나 브랜치를 바꿔도 `yarn install` 없이 바로 실행할 수 있습니다.

**단점**: pnpm은 심볼릭 링크 구조를 가정하지 않은 일부 도구와 충돌할 수 있고, Yarn Berry의 PnP는 IDE나 라이브러리 호환을 위한 추가 설정(SDK, `nodeLinker`)이 필요할 수 있습니다.

##### 추가 학습 자료

- [[pnpm] 제작 동기](https://pnpm.io/ko/next/motivation)
- [[po4tion.dev] pnpm 파헤치기](https://po4tion.dev/pnpm)
- [[toss] node_modules로부터 우리를 구원해 줄 Yarn Berry](https://toss.tech/article/node-modules-and-yarn-berry)

#### Yarn과 Yarn Berry의 차이점에 대해서 설명해주세요 {#fe-148 .q}

**Yarn Classic**(1.x)은 npm과 같은 `node_modules` 기반 구조이고, **Yarn Berry**(2.x 이상)는 의존성 관리 방식을 처음부터 다시 설계한 버전입니다.

| 구분 | Yarn Classic (1.x) | Yarn Berry (2.x+) |
| --- | --- | --- |
| 의존성 위치 | `node_modules` 폴더 | 기본값 **PnP**: `.pnp.cjs` + `.yarn/cache`의 zip |
| 모듈 탐색 | 디렉터리를 거슬러 올라가며 탐색 | `.pnp.cjs`의 매핑 테이블로 바로 찾음 |
| 유령 의존성 | 발생 가능 | 선언되지 않은 접근은 에러 |
| Zero-Install | 불가 | 지원 |
| 상태 | 유지보수 모드 | 현재 활발히 개발 |

**Zero-Install로 CI에서 설치를 생략할 수 있는 이유**

- 의존성이 `.yarn/cache`에 압축된 zip으로 보관되고, 위치 정보는 `.pnp.cjs`에 기록됩니다.
- 이 두 가지를 **git에 함께 커밋**하면, CI가 저장소를 체크아웃하는 순간 실행에 필요한 의존성이 모두 갖춰집니다.
- 따라서 `yarn install` 단계 없이 바로 `yarn build`나 `yarn test`를 실행할 수 있어 파이프라인 시간이 줄고, 모든 환경에서 **완전히 같은 의존성**을 쓰게 됩니다.
- 대신 저장소 크기가 커지고, 네이티브 모듈처럼 빌드가 필요한 패키지는 추가 처리가 필요할 수 있습니다.

##### 추가 학습 자료

- [[toss tech] 토스에서의 Yarn Berry](https://toss.tech/article/node-modules-and-yarn-berry)

#### webpack, rollup과 같은 번들러는 왜 필요한지 설명해주세요 {#fe-46 .q}

번들러는 여러 개로 흩어진 JS·CSS·이미지 모듈을 **의존성 그래프를 따라 분석해 브라우저가 실행할 수 있는 소수의 파일로 묶어 주는 도구**입니다. (webpack, Vite/Rollup, esbuild 등)

**필요한 이유**

- **요청 수 감소**: 모듈 수백 개를 각각 요청하면 왕복 지연이 쌓입니다. 적절히 묶어 네트워크 비용을 줄입니다.
- **모듈 시스템 통합**: npm 패키지, CommonJS/ESM이 섞인 코드, CSS·이미지 import 등을 브라우저가 이해할 수 있는 형태로 해석해 줍니다.
- **용량 최적화**: **트리 쉐이킹**, 데드 코드 제거, minify로 실제 사용하는 코드만 남깁니다.
- **호환성 확보**: Babel·SWC 같은 트랜스파일러와 함께 TypeScript, JSX, 최신 문법을 구형 브라우저용 코드로 변환합니다.
- **배포 최적화**: 코드 스플리팅으로 청크를 나누고, 파일명에 해시를 붙여 캐시 무효화를 쉽게 합니다.

##### 추가 학습 자료

- [[10분 테코톡] 썬의 모듈 번들러와 빌드도구](https://www.youtube.com/watch?v=9b89f21Sizs)

#### 트리 쉐이킹에 대해 설명해주세요 {#fe-110 .q}

트리 쉐이킹은 번들링 시 **import 되었지만 실제로 쓰이지 않는 export를 찾아 결과물에서 제거**하는 최적화입니다. 나무를 흔들어 죽은 잎을 떨어뜨리는 것에 비유한 이름입니다.

**동작 조건**

- **ES Modules(`import`/`export`) 사용**: ESM은 import 대상이 빌드 시점에 정해지는 **정적 구조**라 사용 여부를 분석할 수 있습니다. 런타임에 `require`가 결정되는 CommonJS는 분석이 어려워 효과가 떨어집니다.
- **사이드 이펙트가 없어야 함**: 모듈을 불러오기만 해도 전역 객체를 수정하는 코드가 있으면 번들러는 함부로 지우지 못합니다. 라이브러리는 `package.json`에 `"sideEffects": false`(또는 CSS 등 예외 목록)를 명시해 안전하게 제거할 수 있음을 알립니다.

```js
// utils.js
export const add = (a, b) => a + b;
export const heavyFormat = (v) => { /* 큰 코드 */ };

// main.js — heavyFormat은 번들에서 제거됨
import { add } from './utils';
```

**적용과 확인**

- webpack은 `mode: 'production'`에서 기본 활성화되고(미사용 표시 후 Terser가 제거), Rollup·Vite·esbuild도 기본 지원합니다.
- `lodash` 대신 `lodash-es`처럼 ESM 버전 라이브러리를 고르는 것도 중요합니다.
- 효과는 **bundle analyzer**(`webpack-bundle-analyzer`, `rollup-plugin-visualizer`)로 적용 전후 번들 구성을 비교해 확인합니다.

##### 추가 학습 자료

- [[10분 테코톡] 제레미의 번들사이즈 최적화](https://www.youtube.com/watch?v=ut10rvh1vug)
- [[TOAST UT] 트리 쉐이킹으로 자바스크립트 페이로드 줄이기](https://ui.toast.com/weekly-pick/ko_20180716)

#### JSON Schema에 대해 설명해주세요 {#fe-125 .q}

JSON Schema는 **JSON 데이터가 어떤 구조와 타입을 가져야 하는지를 JSON으로 정의하는 표준 명세**입니다. 이 정의를 기준으로 데이터를 자동 검증하거나, 문서·타입을 생성할 수 있습니다.

```json
{
  "type": "object",
  "properties": {
    "title": { "type": "string", "maxLength": 100 },
    "price": { "type": "number", "minimum": 0 },
    "tags": { "type": "array", "items": { "type": "string" } }
  },
  "required": ["title", "price"]
}
```

**프론트엔드에서의 활용**

- **API 응답 검증**: 서버와 합의한 스키마로 응답을 검증해(예: Ajv), 형식이 어긋난 데이터를 화면에 그리기 전에 잡아냅니다.
- **타입 자동 생성**: `json-schema-to-typescript` 등으로 TypeScript 타입을 만들어 명세와 코드의 불일치를 줄입니다. OpenAPI 스펙도 내부적으로 JSON Schema를 사용합니다.
- **폼 생성·검증**: 스키마만으로 입력 폼과 유효성 규칙을 만드는 라이브러리(react-jsonschema-form 등)에 활용됩니다.
- **설정 파일 자동 완성**: `tsconfig.json`, `.eslintrc.json` 등은 **JSON Schema Store**에 스키마가 등록되어 있어, VS Code가 자동 완성과 오류 표시를 제공합니다.

##### 추가 학습 자료

- [[JSON Schema] what is a schema](https://json-schema.org/understanding-json-schema/about)
- [JSON Schema: JSON 스키마란 무엇일까?](https://madplay.github.io/post/understanding-json-schema)

#### 모노레포란 무엇인가요? {#fe-81 .q}

모노레포는 **여러 앱과 패키지를 하나의 Git 저장소에서 함께 관리하는 방식**입니다. 각 프로젝트는 독립된 패키지로 두되, 저장소·도구·의존성은 공유합니다.

```text
repo/
├─ apps/
│  ├─ web/        # 서비스 앱
│  └─ admin/      # 어드민 앱
└─ packages/
   ├─ ui/         # 공통 컴포넌트
   └─ utils/      # 공통 유틸
```

- 보통 `apps`(배포 단위)와 `packages`(공유 코드)로 나누고, **pnpm/yarn/npm workspaces**로 패키지 간 참조와 공통 의존성을 관리합니다.

**장점**

- **코드 공유가 쉬움**: 공통 패키지를 수정하면 별도 배포 없이 모든 앱에서 바로 사용할 수 있습니다.
- **일관성**: ESLint, TS 설정, 의존성 버전을 한곳에서 통일합니다.
- **원자적 변경**: 여러 프로젝트에 걸친 수정을 하나의 커밋·PR로 처리하고 영향 범위를 추적하기 쉽습니다.

**단점**

- 저장소가 커질수록 **빌드·테스트·CI 시간이 늘어납니다**. Turborepo, Nx 등의 캐싱과 변경된 패키지만 빌드하는 기능으로 완화합니다.
- 저장소 단위 **권한 분리**가 어렵고, 한 패키지 변경이 다른 팀 코드에 영향을 줄 수 있습니다.
- 소규모·단일 프로젝트에서는 오히려 설정 복잡도만 늘어날 수 있습니다.

##### 추가 학습 자료

- [[Heechan님의 Medium] MonoRepo 개념과 장단점 알아보기](https://medium.com/hcleedev/dev-monorepo-%EA%B0%9C%EB%85%90-%EC%95%8C%EC%95%84%EB%B3%B4%EA%B8%B0-33fd3ce2b767)
- [[fromundefined.com] 궁극의 JavaScript 모노레포 설정](https://fromundefined.com/posts/2022-08-ultimate-monorepo/)

### 협업과 배포 {#collaboration}

#### 알고 계신 git 브랜치 전략들에 대해 소개해주세요 {#fe-82 .q}

대표적인 브랜치 전략은 **Git Flow, GitHub Flow, Trunk-Based Development**이며, 브랜치를 얼마나 오래 유지하고 얼마나 자주 배포하는지에 따라 구분됩니다.

- **Git Flow**: `main`, `develop`, `feature`, `release`, `hotfix` 브랜치를 역할별로 운영합니다. 기능은 `develop`에 모으고, `release`에서 QA 후 `main`으로 배포하며, 긴급 수정은 `hotfix`로 처리해 양쪽에 반영합니다. **릴리스 관리가 체계적**이지만 브랜치가 많아 복잡하고 병합 충돌이 잦을 수 있습니다.
- **GitHub Flow**: `main`은 항상 배포 가능한 상태로 두고, 작업 브랜치를 만들어 PR·리뷰 후 `main`에 병합하면 배포합니다. **단순하고 배포가 빠르지만**, 별도 릴리스 단계가 없어 자동화된 테스트가 중요합니다.
- **Trunk-Based Development**: 모두가 `main`(trunk)에 직접 혹은 수명이 매우 짧은 브랜치로 **하루 단위로 자주 병합**합니다. 충돌이 작고 통합이 빠르지만, 탄탄한 CI와 미완성 기능을 숨기는 **피처 플래그**가 필요합니다.

**어떤 전략을 선호하나요?**

정답이 있다기보다 **배포 주기와 품질 요구 수준**에 맞춰 고릅니다. 버전 단위 릴리스와 QA 단계가 중요한 서비스(앱 심사, 금융 등)는 Git Flow가, 웹 서비스처럼 하루에도 여러 번 배포하는 팀은 GitHub Flow나 Trunk-Based가 더 잘 맞는다고 생각합니다.

##### 추가 학습 자료

- [[10분 테코톡] 렉스의 Git 브랜칭 전략](https://www.youtube.com/watch?v=wtsr5keXUyE)
- [Git Flow에서 트렁크 기반 개발으로 나아가기](https://tech.mfort.co.kr/blog/2022-08-05-trunk-based-development/)

#### CI/CD란 무엇인지 설명해주세요 {#fe-70 .q}

CI/CD는 코드 변경을 **자동으로 통합·검증(CI)하고, 배포 가능한 상태로 만들거나 실제 배포까지(CD) 자동화**하는 개발 방식입니다. 사람이 손으로 하던 빌드·테스트·배포를 파이프라인으로 만들어 빠르고 안전하게 릴리스하는 것이 목적입니다.

- **CI (Continuous Integration, 지속적 통합)**: 개발자가 작은 단위로 자주 메인 브랜치에 병합하고, 그때마다 **린트·테스트·빌드를 자동 실행**해 충돌이나 버그를 일찍 발견합니다.
- **CD**는 두 가지 의미로 쓰입니다.
  - **Continuous Delivery (지속적 전달)**: 언제든 배포할 수 있는 결과물까지 자동으로 만들고, 운영 배포는 **사람이 승인**합니다.
  - **Continuous Deployment (지속적 배포)**: 검증을 통과하면 **운영 환경 배포까지 자동**으로 진행합니다.

**파이프라인 예시** (GitHub Actions, GitLab CI, Jenkins 등)

1. PR 생성 → 린트, 타입 체크, 테스트, 빌드 자동 실행
2. 모든 검사가 통과해야 병합 가능 (브랜치 보호 규칙)
3. `main` 병합 → 스테이징 배포 또는 운영 자동 배포

##### 추가 학습 자료

- [[드림코딩] CI/CD 5분 개념 정리 (현업에서 쓰는 개발 프로세스)](https://www.youtube.com/watch?v=0Emq5FypiMM)
- [[10분 테코톡] 루카의 CI/CD](https://www.youtube.com/watch?v=6awJbcWXsts)

#### Storybook을 알고 계신가요? Storybook이란 무엇인지 설명해주세요 {#fe-117 .q}

Storybook은 **UI 컴포넌트를 앱과 분리된 환경에서 개발하고, 상태별로 확인·문서화할 수 있게 해 주는 도구**입니다.

- **Story**는 "어떤 컴포넌트가 특정 props·상태일 때 어떻게 보이는지"를 정의한 하나의 사례입니다. 예를 들어 버튼의 `Primary`, `Disabled`, `Loading` 상태를 각각 스토리로 만듭니다.

```tsx
// Button.stories.tsx
export default { component: Button };
export const Primary = { args: { variant: 'primary', children: '저장' } };
export const Disabled = { args: { disabled: true, children: '저장' } };
```

**장점**

- **격리된 개발**: 로그인이나 특정 API 응답 없이도 원하는 상태의 컴포넌트를 바로 띄워 볼 수 있어, 예외 상태까지 빠르게 개발·확인합니다.
- **문서화와 협업**: 자동 생성된 문서와 Controls로 디자이너·기획자·QA도 컴포넌트를 직접 조작하며 피드백할 수 있습니다. 디자인 시스템 카탈로그로 많이 쓰입니다.
- **테스트 연계**: 스토리를 그대로 인터랙션 테스트, 접근성 검사, 시각적 회귀 테스트(Chromatic 등)에 재사용할 수 있습니다.

**단점**

- 설정과 빌드 유지보수, 버전 업그레이드 부담이 있고, 컴포넌트가 바뀔 때 **스토리도 함께 관리**해야 합니다.
- 서버 데이터나 전역 상태에 의존하는 컴포넌트는 Mock(MSW, decorator) 구성이 필요합니다.
- 따라서 재사용 컴포넌트가 많거나 디자인 시스템이 있는 프로젝트에서 효과가 큽니다.

##### 추가 학습 자료

- [Storybook 공식 홈페이지](https://storybook.js.org/)
- [[f-lab] 스토리북(Storybook) 도입으로 UI 컴포넌트 개발 최적화하기](https://f-lab.kr/insight/optimizing-ui-component-development-with-storybook)

#### 효과적으로 디버깅하기 위한 방법에 대해서 설명해주세요 {#fe-84 .q}

디버깅은 **추측으로 코드를 고치기보다, 문제를 재현하고 범위를 좁혀 원인을 확인한 뒤 수정하는 과정**이라고 생각합니다. 저는 보통 다음 순서로 접근합니다.

1. **현상 정확히 파악하기**: 에러 메시지와 스택 트레이스를 끝까지 읽고, "언제, 어떤 조건에서, 기대와 무엇이 다른지"를 문장으로 정리합니다.
2. **안정적으로 재현하기**: 재현 절차를 만들고, 가능하면 문제 컴포넌트나 함수만 떼어 최소 예제로 줄입니다.
3. **범위 좁히기**: 정상 동작할 때의 흐름과 문제 상황의 흐름을 비교해 갈라지는 지점을 찾습니다. 최근 변경이 의심되면 `git bisect`로 원인 커밋을 찾기도 합니다.
4. **도구로 확인하기**: `console.log`만 쓰기보다 DevTools의 브레이크포인트, Network·React DevTools, IDE 디버거로 실제 값과 호출 순서를 확인합니다.
5. **해결책 찾기**: 공식 문서, 라이브러리의 GitHub 이슈를 먼저 찾고, 이후 검색이나 AI 도구를 참고합니다.
6. **재발 방지**: 수정 후 같은 버그를 잡는 테스트를 추가하고, 원인과 해결 과정을 기록해 팀과 공유합니다.

##### 추가 학습 자료

- [[포프 TV] 프로그래밍의 반은 디버깅](https://www.youtube.com/watch?v=rHgYy7JrP1c)

### 테스트와 설계 {#testing}

#### TDD란 무엇인지 설명해주세요 {#fe-64 .q}

TDD(Test-Driven Development)는 **구현 코드보다 테스트를 먼저 작성하고, 그 테스트를 통과시키는 방식으로 개발을 진행**하는 방법론입니다.

**Red → Green → Refactor 사이클**

1. **Red**: 만들 기능의 기대 동작을 테스트로 먼저 작성합니다. 아직 구현이 없으니 실패합니다.
2. **Green**: 테스트를 통과시키는 **최소한의 코드**만 작성합니다.
3. **Refactor**: 테스트가 계속 통과하는 상태를 유지하면서 중복 제거, 이름 개선 등으로 코드를 다듬습니다.

```js
// 1) Red: 아직 formatPrice가 없어 실패
test('천 단위 콤마와 원을 붙인다', () => {
  expect(formatPrice(12000)).toBe('12,000원');
});

// 2) Green: 통과시키는 최소 구현
const formatPrice = (n) => `${n.toLocaleString('ko-KR')}원`;
```

**장점**

- **빠른 피드백과 디버깅 시간 단축**: 작은 단위로 검증하므로 문제가 생기면 원인 위치를 바로 좁힐 수 있습니다.
- **안전한 리팩토링**: 테스트가 안전망 역할을 해 구조를 바꿔도 동작이 유지되는지 즉시 확인합니다.
- **더 나은 설계**: 테스트를 먼저 쓰려면 사용하는 쪽 관점에서 인터페이스를 고민하게 되고, 의존성이 적고 작은 단위로 나뉜 코드가 유도됩니다.

초기 개발 속도는 느려질 수 있지만, 장기적으로 회귀 버그와 수정 비용을 줄여 줍니다.

##### 추가 학습 자료

- [[Inpa Dev] TDD 방법론 (테스트 주도 개발) - 알기 쉽게 정리](https://inpa.tistory.com/entry/QA-%F0%9F%93%9A-TDD-%EB%B0%A9%EB%B2%95%EB%A1%A0-%ED%85%8C%EC%8A%A4%ED%8A%B8-%EC%A3%BC%EB%8F%84-%EA%B0%9C%EB%B0%9C)
- [[드림코딩] 테스트 코드와 TDD](https://www.youtube.com/watch?v=Npi21gLIEZM)

#### 테스트하기 쉬운 코드의 조건들에 대해 설명해주세요 {#fe-97 .q}

테스트하기 쉬운 코드는 **입력과 출력이 명확하고, 외부 요인에 덜 의존하며, 한 가지 일만 하는 코드**입니다.

- **순수 함수**: 같은 입력에 항상 같은 결과를 내고 부수 효과가 없으면, 별도 준비 없이 입력과 기대값만으로 검증할 수 있습니다. 반대로 전역 상태, `Date.now()`, 네트워크, DOM에 직접 의존하면 테스트마다 환경을 흉내 내야 합니다.
- **단일 책임**: 데이터 요청, 가공, 렌더링이 한 함수에 섞여 있으면 테스트가 복잡해지고 실패 원인을 찾기 어렵습니다. 역할별로 나누면 각각을 작게 테스트할 수 있습니다.
- **의존성 주입**: 외부 의존성을 내부에서 직접 생성하지 않고 인자로 받으면, 테스트에서 가짜 구현으로 쉽게 교체할 수 있습니다.
- **예측 가능성**: 명확한 이름과 일관된 흐름을 갖춰 숨은 동작이 없게 합니다.

```js
// 테스트 어려움: 현재 시각에 직접 의존
const isExpired = (token) => token.exp < Date.now();

// 테스트 쉬움: 기준 시각을 주입
const isExpired = (token, now = Date.now()) => token.exp < now;
```

**테스트를 위해 코드를 바꾸는 게 맞을까요?**

`private`을 `public`으로 바꾸거나 테스트 전용 메서드를 추가하는 식의 수정은 설계를 오히려 해칩니다. 다만 **테스트가 어렵다는 것 자체가 결합도가 높거나 책임이 많다는 신호**인 경우가 많으므로, 그런 경우에는 구조를 개선하는 것이 테스트와 코드 품질 모두에 도움이 됩니다.

##### 추가 학습 자료

- [[기억보단 기록을] 테스트하기 좋은 코드 - 테스트하기 어려운 코드](https://jojoldu.tistory.com/674)
- [[f-lab] 테스트하기 쉬운 코드 작성법](https://f-lab.kr/blog/good-code-to-test)

#### 프론트엔드 E2E 테스트에 대해서 설명해주세요 {#fe-27 .q}

E2E(End-to-End) 테스트는 **실제 브라우저에서 사용자처럼 앱을 조작하며, 화면부터 API까지 전체 흐름이 의도대로 동작하는지 검증하는 테스트**입니다. Playwright, Cypress 등을 주로 사용합니다.

- 페이지 진입, 입력, 클릭, 화면 전환, 서버 응답 반영까지 **사용자 시나리오 단위**로 검사합니다.
- 회원가입, 로그인, 결제처럼 **깨지면 비즈니스에 바로 영향을 주는 핵심 흐름**에 적용하면 효과가 큽니다.
- 실행이 느리고 환경 영향으로 불안정(flaky)할 수 있어, 모든 경우를 E2E로 다루기보다 주요 경로 위주로 작성합니다.

```js
// Playwright 예시
test('로그인 후 마이페이지로 이동한다', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('이메일').fill('user@test.com');
  await page.getByLabel('비밀번호').fill('pw1234');
  await page.getByRole('button', { name: '로그인' }).click();
  await expect(page).toHaveURL('/mypage');
});
```

**유닛 테스트만으로는 충분하지 않나요?**

유닛 테스트는 함수·컴포넌트 각각이 맞게 동작하는지는 보장하지만, **조각들이 합쳐졌을 때**의 문제(라우팅, 인증 상태 유지, API 연동, 실제 렌더링)는 잡지 못합니다. 유닛 테스트는 빠르고 많이, E2E는 핵심 흐름만 적게 작성하는 **테스트 피라미드** 형태로 서로 보완하는 것이 좋습니다.

##### 추가 학습 자료

- [[kakao entertainment] E2E 테스트 도입 경험기](https://fe-developers.kakaoent.com/2023/230209-e2e/)
- [[10분 테코톡] 헤다의 프론트엔드 테스트 종류](https://www.youtube.com/watch?v=MN7Pw4mK6lU&t=53s)

#### 결합도와 응집도에 대해 설명해주세요 {#fe-120 .q}

**결합도**(Coupling)는 모듈과 모듈 사이의 의존 정도이고, **응집도**(Cohesion)는 한 모듈 내부 요소들이 하나의 목적에 얼마나 집중되어 있는지를 말합니다. 좋은 설계는 **결합도는 낮고, 응집도는 높은** 상태입니다.

- **결합도가 높으면** 한 모듈을 고칠 때 이를 사용하는 다른 모듈까지 연쇄적으로 수정해야 하고, 재사용과 테스트가 어렵습니다.
- **응집도가 낮으면** 한 모듈이 서로 관계없는 여러 일을 맡아 코드가 비대해지고, 수정 시 예상치 못한 부작용이 생기기 쉽습니다.
- 관련 있는 것끼리 모으면(응집도 증가) 모듈 간 주고받을 것이 줄어들어(결합도 감소), 두 지표는 보통 **함께 개선**됩니다.

**예시**

- **높은 결합도**: 컴포넌트가 다른 모듈의 내부 상태나 구현 세부 사항(예: API 응답 원본 구조)에 직접 접근하는 경우. 인터페이스나 어댑터 함수를 두고 그것에만 의존하게 하면 결합도가 낮아집니다.
- **낮은 응집도**: `utils.js` 한 파일에 날짜 포맷, 인증 토큰 처리, 로컬스토리지 접근이 모두 들어 있는 경우. `date.js`, `auth.js`, `storage.js`처럼 책임별로 나누면 응집도가 높아집니다.

##### 추가 학습 자료

- [객체의 결합도 & 응집도 의미와 단계 💯 총정리](https://inpa.tistory.com/entry/OOP-%F0%9F%92%A0-%EA%B0%9D%EC%B2%B4%EC%9D%98-%EA%B2%B0%ED%95%A9%EB%8F%84-%EC%9D%91%EC%A7%91%EB%8F%84-%EC%9D%98%EB%AF%B8%EC%99%80-%EB%8B%A8%EA%B3%84-%EC%9D%B4%ED%95%B4%ED%95%98%EA%B8%B0-%EC%89%BD%EA%B2%8C-%EC%A0%95%EB%A6%AC)
- [[Toss Frontend Fundametals] 변경하기 쉬운 코드](https://frontend-fundamentals.com/code/)

### 문제 해결 상황 {#troubleshooting}

#### 백엔드 API의 응답이 느려 사용성에 악영향이 발생하는 상황에서 어떻게 대응하실 건가요? {#fe-142 .q}

근본 원인은 백엔드에 있더라도, **근거를 갖고 개선을 요청하는 것**과 **프론트엔드에서 사용자가 느끼는 대기 시간을 줄이는 것**을 함께 진행하겠습니다.

1. **지연을 수치로 확인합니다.** DevTools Network 탭의 타이밍, Sentry·Datadog 같은 모니터링 도구로 어떤 API가, 어떤 조건에서, 평균·p95 기준 얼마나 걸리는지 정리합니다. 프론트의 중복 호출이나 직렬 요청(워터폴) 때문은 아닌지도 함께 점검합니다.
2. **백엔드와 데이터로 소통합니다.** "느리다"가 아니라 "주문 목록 API가 p95 기준 3.2초"처럼 구체적으로 공유하고, 페이지네이션, 필요한 필드만 응답, 인덱스·캐시 적용 등 개선 방향과 일정을 함께 논의합니다.
3. **로딩 상태를 명확히 보여줍니다.** 스켈레톤 UI나 진행 표시로 멈춘 것이 아니라는 신호를 주고, 결과를 기다리지 않아도 되는 동작은 **낙관적 업데이트**로 즉시 반영합니다.
4. **요청을 미리 보냅니다(prefetch).** 링크 hover나 이전 단계에서 다음 화면에 필요한 데이터를 미리 요청해 둡니다.
5. **캐싱으로 재요청을 줄입니다.** TanStack Query·SWR로 응답을 캐시하고, 이전 데이터를 먼저 보여준 뒤 백그라운드에서 갱신(stale-while-revalidate)합니다.
6. **요청 구조를 조정합니다.** 독립적인 요청은 병렬로 보내고, 느린 영역만 Suspense 등으로 분리해 나머지 화면은 먼저 렌더링합니다.

#### 예상치 못하게 외부 라이브러리의 버그로 인해 기능에 문제가 생겼다면, 어떤 절차로 해결하실 건가요? {#fe-143 .q}

라이브러리 탓으로 단정하기 전에 **원인을 확인하고, 사용자 영향을 먼저 줄인 뒤, 근본 해결과 공유**까지 이어가는 순서로 대응하겠습니다.

1. **원인 좁히기**: 최근 라이브러리 버전이 바뀌었는지 lock 파일과 Git 이력을 확인하고, 최소 재현 예제를 만들어 라이브러리 자체의 버그인지 **우리의 사용 방식 문제**인지 구분합니다. 공식 이슈 트래커와 changelog에서 이미 보고된 문제인지도 찾습니다.
2. **영향도 판단**: 어떤 화면과 사용자에게 얼마나 영향을 주는지 파악해 대응 우선순위를 정합니다.
3. **임시 조치**: 문제가 없던 **이전 버전으로 고정**(롤백)하거나, CSS 덮어쓰기·래퍼 컴포넌트로 우회합니다. 필요하면 `patch-package`로 수정 사항을 패치하거나, 문제 부분만 직접 구현하거나 대체 라이브러리를 검토합니다.
4. **이해관계자 공유**: 해결에 시간이 걸릴 것 같으면 기획·PO·QA에 영향 범위, 임시 조치, 예상 일정을 공유해 일정 차질을 최소화하고, 동료 개발자와 해결 방안을 함께 논의합니다.
5. **근본 해결**: 재현 예제를 첨부해 라이브러리에 이슈를 등록하고, 가능하면 PR로 기여합니다. 포크나 패치를 사용했다면 이유와 제거 조건을 문서화해 두고, 공식 수정이 배포되면 원래 버전으로 되돌립니다.
6. **재발 방지**: 해당 동작을 검증하는 테스트를 추가하고, 의존성 업데이트 시 변경 사항을 확인하는 절차를 마련합니다.

## CS 노트 {#cs-notes}

### MIME과 MIME 타입, 뭐가 다를까? {#mime-type}

![](/assets/img/tistory/2025-04-15-mime-type/img.png)

웹 개발을 하다 보면 `Content-Type: application/json` 같은 헤더를 자주 보게 되는데, 여기서 말하는 **MIME 타입**은 뭘 의미하고, **MIME**와는 어떤 관계일까 궁금해졌다. **MIME와 MIME 타입의 개념 차이와 역할**을 정리할 것이다.

---

#### MIME란?

> MIME (Multipurpose Internet Mail Extensions)<br>원래는 이메일에서 텍스트 외에 이미지, 오디오, 파일 등을 첨부할 수 있게 만든 표준 규약이다.

- 초기 이메일 시스템은 <strong>텍스트(ASCII 문자)</strong>만 전송 가능했음
- MIME을 통해 이메일 본문에 **파일, 이미지, 비디오 등을 첨부**할 수 있게 됨
- 이후 이 구조가 유용해서, **HTTP 같은 웹 프로토콜에서도 널리 사용**됨

---

#### MIME 타입이란?

> MIME의 표준 형식을 따라 콘텐츠의 종류를 표현하는 문자열

MIME 타입은 **서버가 클라이언트에게 “이건 어떤 종류의 데이터야~”라고 알려주는 역할**을 한다.

##### MIME 타입 형식

```js
<type>/<subtype>
```

##### 예시

| MIME 타입 | 설명 |
| --- | --- |
| `text/plain` | 일반 텍스트 |
| `text/html` | HTML 문서 |
| `application/json` | JSON 데이터 |
| `image/png` | PNG 이미지 |
| `video/mp4` | MP4 동영상 |

---

#### MIME과 MIME 타입의 관계

| 항목 | 설명 |
| --- | --- |
| **MIME** | 텍스트 외 다양한 콘텐츠 전송을 위한 **전체 프로토콜/표준** |
| **MIME 타입** | MIME 표준 내에서 정의된 **개별 콘텐츠의 형식** |
| **관계** | MIME 타입은 MIME의 **핵심 요소 중 하나**로, 콘텐츠의 종류를 명시 |

---

#### 실제 사용 예 (HTTP)

서버가 브라우저에게 JSON 데이터를 보낼 때:

```js
HTTP/1.1 200 OK
Content-Type: application/json

{
“message”: “Hello, world!”
}
```

- `Content-Type` 헤더가 바로 **MIME 타입**
- 브라우저나 클라이언트는 이 값을 보고 **어떻게 파싱할지 결정**함
