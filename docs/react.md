# React

<NoteList topic="react" />

## 면접 질문 {#questions}

::: info 앞으로 정리할 질문
- 상태 관리
- 훅
- 성능 최적화
- SSR과 Next.js
:::

### 렌더링 {#rendering}

#### 컴포넌트는 언제 리렌더링되나요? {#when-rerender}

::: details 답변 보기
- 자신의 **state가 바뀔 때** (`Object.is`로 비교해 값이 같으면 건너뜁니다)
- **부모가 리렌더링될 때** (props가 바뀌지 않아도 기본적으로 함께 렌더링됩니다)
- 구독 중인 **Context 값이 바뀔 때**

`ref` 값을 바꾸거나 state 객체를 직접 수정하는 것만으로는 리렌더링되지 않습니다.
:::

#### 가상 DOM과 재조정(Reconciliation)을 설명해 주세요. {#reconciliation}

::: details 답변 보기
React는 렌더링 결과를 가벼운 객체 트리로 만들고, 이전 트리와 비교해 **바뀐 부분만** 실제 DOM에 반영합니다. 이 비교 과정을 재조정이라고 합니다.

- 엘리먼트 타입이 다르면 하위 트리를 통째로 새로 만듭니다.
- 리스트는 `key`로 같은 항목인지 판단합니다. 그래서 인덱스를 key로 쓰면 순서가 바뀔 때 상태가 엉킬 수 있습니다.
:::

---

## 공부 노트 {#notes}

### React 노트 {#react-notes}

<p class="note-desc">React 기초(코딩앙마 강의)부터 프로젝트에서 고민한 구조, 훅, 빌드 설정, 상태 관리 전략까지.</p>

#### 프로젝트 만들기 {#react-create-project}

<!-- <p class="section-date">2023-11-03</p> -->

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/dvQMbg7n6mY?si=4oIZayRPwTXWtFCS)

##### 📌 프로젝트 시작하기

- 프로젝트 만들기 : npx create-react-app {디렉토리 명}
- 웹 서버 시작하기(웹 페이지 띄우기) : npm start

서버 구동 시 자동으로 `http://localhost:3000` 주소를 가지는 웹 페이지가 뜨고, src/App.js 파일을 열어 수정 후 저장하면 수정 내용이 즉시 반영된다. (이걸 Hot Module Replacement, **HMR**이라고 부른다.)

##### 📌 디렉토리 구성 알아보기

- node_modules : 프로젝트 실행 시 사용되는 dependancy 모듈들이 모두 모여있는 곳. 여기 설치된 내용들은 package.json안에 기록되어 있다. 이 폴더를 지우면 프로젝트 구동이 안되지만 npm install로 재설치할 수 있다. 이 폴더는 git에서 관리하지 않는다.
- public : 다른 파일은 중요하지 않고, index.html 파일 내부의 root라는 id를 갖는 div 내부에 리액트 코드가 실행되서 만들어진 DOM이 구현된다.
- src : 대부분의 작업은 이 내부에서 진행된다. css, js, test 파일 등이 있다. (테스트는 이 강좌에서 다루지 않을 파일이라 지웠다.)

src/index.js 파일을 열어보면 App.js 파일을 불러오는 부분이 있다. 우리가 서버를 구동시켜서 띄운 화면이 App.js다.

아래 코드를 보면 root라는 아이디를 가지는 엘리먼트에 뭔가 연결시키는 부분이 있다. (아까 index.html에서 본 거!)

```js
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

그리고 파일 하단부에 reportWebVitals() 함수 호출부와 같은 폴더에 있는 관련 js파일을 지운다. (성능 체크를 위한 함수인데 안 쓴다고 한다.)

##### ❌ 서버 종료하기

control + C 를 누르면 서버를 종료할 수 있다.

서버를 시작할 때 썼던 npm 명령어의 옵션은 package.json에도 명세되어 있다.

```js
"scripts": {
  "start": "react-scripts start", // 개발 모드로 실행
  "build": "react-scripts build", // 배포 모드로 실행
  "test": "react-scripts test",   // 테스트 모드로 실행
  "eject": "react-scripts eject"  // 내부 설정 파일을 꺼내는 역할(웹팩, 바벨 설정 변경 시)
},
```

##### 📌 개발자 도구로 html 구조와 js파일을 함께 분석

![](/assets/img/tistory/2023-11-03-react-create-project/img.png)

![](/assets/img/tistory/2023-11-03-react-create-project/img_1.png)

- Element에서 &lt;div id="root"> 내부에 &lt;div class="App">이 있다. App.js 코드 상으로도 div태그에 className으로 "App"이 할당되어 있다.
- className이란 옵션이 어색할 수 있는데, 자바스크립트 내부에 HTML을 작성하는 문법이다. 이건 다음 포스팅에서 이어서!

---

#### 컴포넌트와 JSX {#react-component-jsx}

<!-- <p class="section-date">2023-11-03</p> -->

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/6szcPNsEGsw?si=AWrCvv9roHeIgjgi)

##### 📌 컴포넌트란

리엑트로 만든 페이지는 컴포넌트들로 구성된다. 페이지들 단위로 작성되는 것이 아니라, 각 부분을 컴포넌트로 만들어서 조립해서 사용한다. 비슷한 부분은 코드를 재사용할 수 있고 유지보수가 쉬워진다는 장점이 있다. 아래의 예시를 보자.

![간단하게 컴포넌트로 나눠봤을 때 예시는 이렇다.](/assets/img/tistory/2023-11-03-react-component-jsx/img.png)
<p class="img-caption">간단하게 컴포넌트로 나눠봤을 때 예시는 이렇다.</p>

더 자세히 쪼개자면 뉴스 컴포넌트 안에 단일 뉴스 컴포넌트, 탭 컴포넌트 ... 등으로 또 나눌 수 있다. 이런 컴포넌트는 다른 페이지에서도 재사용이 가능하다.

###### 💻 코드로 돌아가기

```js
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          yerang park.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
```

다시 코드로 돌아서 보면, App.js에는 App 컴포넌트가 있다. 이것을 export시켜서 index.js에서 index.html 에 매핑시키고 있다.

이처럼 함수로 만들어진 컴포넌트를 **함수형 컴포넌트**라고 한다.

추가로, 컴포넌트명은 대문자로 시작하도록 작성하며, 지금 이 함수가 리턴하는 것은 **JSX**(Javascript XML)다. 이 부분을 직접 작성해보자!

##### 🧑‍💻 JSX 직접 작성해 보기

```jsx
import './App.css';

function App() {
    const name = "Yerang Park"
    const naver = {
        name : "네이버",
        url: "https://naver.com",
    };
    return <div className="App">
        <h1 style={{color: "green", backgroundColor: "yellow"}}>
            Hello, {name}!
        </h1>
        <a href={naver.url}>{naver.name}</a>
    </div>;
}

export default App;
```

단, 중괄호 내부에 변수명, 계산식을 적으면 그 값이 올바르게 표시되나, boolean 타입이나 객체는 표현하지 못한다.

---

#### 컴포넌트 직접 만들어보기 {#react-make-component}

<!-- <p class="section-date">2023-11-03</p> -->

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/dvQMbg7n6mY?si=4oIZayRPwTXWtFCS)

##### ✏️ Hello 컴포넌트 작성하기

src 하위에 component 디렉터리를 생성하여 내부에 Hello.js 파일을 만든다.

내용은 아래와 같다. 주석 처리 한 부분처럼 함수 표현식으로 작성하여 해당 변수를 export하도록 사용해도 되고, 혹은 한 번에 export하도록 아래 부분처럼 작성해도 된다.

```js
// const Hello = function() {
//     <p>Hello</p>;
// }
// export default Hello;

export default function Hello() {
    <p>Hello</p>;
}
```

##### 📌 만든 Hello 컴포넌트 사용하기

App.js에서 컴포넌트를 포함한다.

```js
import './App.css';
import Hello from './compnent/Hello';

function App() {
    return <div className="App">
        <Hello />
    </div>;
}

export default App;
```

- &lt;Hello> 태그를 이용해 컴포넌트를 그린다.
- &lt;Hello> ... &lt;/Hello>와 같이 표현해도 되지만, 태그 안쪽에 적을 것이 없으면 &lt;Hello />와 같이 단일태그로 표현하자.

##### ✏️ Welcome 컴포넌트 작성하기

Welcome도 Hello컴포넌트와 같이 작성하되, &lt;p> 태그가 아닌 &lt;h2> 태그로 작성했다.

![여기까지의 결과물](/assets/img/tistory/2023-11-03-react-make-component/img.png)
<p class="img-caption">여기까지의 결과물</p>

##### ✏️ Hello 컴포넌트 안에 World 컴포넌트 작성하기

<strong>📄 World.js</strong>

```js
export default function World() {
    return <h3>World</h3>;
}
```

<strong>📄 Hello.js</strong>

```js
import World from './World';

export default function Hello() {
    return <div>
        <p>Hello</p>
        <World />
    </div>;
}
```

만약, 여기서 div 태그가 없다면 에러가 난다. JSX는 하나의 태그만 만들 수 있기 때문에 하나의 태그로 감싸야 한다.

이렇게 만들어둔 태그는 어디든, 몇 번이든 **재사용이 가능**하다!

###### 미리보기

![](/assets/img/tistory/2023-11-03-react-make-component/img_1.png)

###### 구조

![](/assets/img/tistory/2023-11-03-react-make-component/img_2.png)

![](/assets/img/tistory/2023-11-03-react-make-component/img_3.png)

---

#### CSS 작성법 {#react-css}

<!-- <p class="section-date">2023-11-03</p> -->

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/-1auqB4hvus?si=0UKxv_IyDT21FG9A)

##### 1. 인라인 스타일 사용하기

태그에 스타일 옵션을 이용하여 스타일을 적용하는 방법이다. 단, **스타일 옵션의 값은 객체**가 들어가야 하므로, 중괄호가 2중으로 작성되어야 한다. (코딩앙마님 강의와는 다르게 보기 편하도록 컴포넌트를 임의로 하나 추가했다.)

<strong>📄 CssStyleTest.js</strong>

```js
export default function CssStyleTest() {
    return <div>
        <h1>StyleTest</h1>
        <h3 style={{color: "red"}}>inline style</h3>
    </div>;
}
```

여기서 주의할 점이 몇 가지 있다.

- 스타일의 옵션 이름을 background-color와 같이 dash(-)를 사용하지 말고, backgroundColor와 같이 **Camel 케이스로 작성**해줘야 한다.
- value 부분에 들어가는 값 중 숫자는 그냥 입력해도 되지만, px이나 문자열은 **따옴표로 감싸줘야한다**.

![](/assets/img/tistory/2023-11-03-react-css/img.png)

##### 2. css파일 사용하기

src 디렉터리에 가보면 index.css와 App.css파일이 있다. index.css는 전체 프로젝트에 영향을 미치는 스타일 시트이고, App.css에는 App 컴포넌트에만 한정된 내용이 들어가 있다.

그런데, 여기서 함정이 하나 있다. <strong>🚨 App.css는 App 컴포넌트에만 적용되는 것이 아니다!!!</strong> 🚨

<strong>📄 Hello.js에 추가</strong>

```html
<div className="box">.css style</div>
```

<strong>📄 App.css 하단에 추가</strong>

```css
.box {
    width: 100px;
    height: 100px;
    background-color: yellow;
}
```

###### 미리보기

![](/assets/img/tistory/2023-11-03-react-css/img_1.png)

###### 이번엔 Hello.css를 새로 만들어서 테스트해보자

<strong>📄 Hello.css</strong>

```css
.box {
    width: 200px;
    height: 50px;
    background-color: greenyellow;
}
```

<strong>📄 Hello.js</strong> 상단에 import문 추가 : `import './Hello.css';`

###### 미리보기

![오! 바뀌었다!](/assets/img/tistory/2023-11-03-react-css/img_2.png)
<p class="img-caption">오! 바뀌었다!</p>

###### 이번엔 App.js에도 box 클래스를 갖는 태그를 중복으로 추가해보자

코드는 계속 반복되니 생략하겠음. 그리고 태그 내부에 텍스트를 구분이 가도록 수정해보았다. 그랬더니 결과는..

![동일한 css가 적용되었다](/assets/img/tistory/2023-11-03-react-css/img_3.png)
<p class="img-caption">동일한 css가 적용되었다</p>

개발자 도구로 확인을 해보면, 같은 클래스 명을 가져서 **오버라이딩**되는 것을 확인할 수 있다.

![Hello.css의 스타일만 적용됨.](/assets/img/tistory/2023-11-03-react-css/img_4.png)
<p class="img-caption">Hello.css의 스타일만 적용됨.</p>

결론적으로, css파일은 각 컴포넌트에 종속되는 것이 아니라 Head 태그 내부에 각 파일이 작성돼서 전 페이지에 작용을 한다.

![윗 <style>태그가 App.css, 아래가 Hello.css](/assets/img/tistory/2023-11-03-react-css/img_5.png)
<p class="img-caption">윗 &lt;style&gt;태그가 App.css, 아래가 Hello.css</p>

---

##### 3. CSS 모듈을 활용한 방법

이 방법은 각 컴포넌트에 특화된 CSS를 작성하기 위한 방법이다.

Hello.css의 파일 명을 Hello.module.css로 변경한다. module.css를 작성할 때 앞 부분에는 주로 적용될 컴포넌트가 적힌다.

그리고 Hello.js에 아래와 같이 import문을 작성한다.

```js
import styles from './Hello.module.css';
```

이렇게 작성하면 styles라는 객체가 생성된 것이다. 따라서 하단부에 클래스 명을 기입할때 아래와 같이 기입한다.

```html
<div className={styles.box}>.css in Hello Comp</div>
```

![드디어 생각했던 대로 바뀌었다!](/assets/img/tistory/2023-11-03-react-css/img_6.png)
<p class="img-caption">드디어 생각했던 대로 바뀌었다!</p>

###### App.module.css를 새로 추가해보자

기존에 App.css에 추가했던 .box 스타일 내용을 고대로 잘라서 붙여넣고, App.js를 방금과 동일하게 import 후 객체를 이용하도록 수정한다.

```html
import './App.css';
import Hello from './component/Hello';
import Welcome from './component/Welcome';
import styles from './App.module.css';

function App() {
    return <div className="App">
        <Hello />
        <div className={styles.box}>.css in App Comp</div>
    </div>;
}

export default App;
```

###### 요소 까보기

![](/assets/img/tistory/2023-11-03-react-css/img_7.png)

해당 컴포넌트에 특화된 네이밍으로 클래스 명이 기입되어있다. 그리고 뒤엔 심지어 해쉬값까지 적혀있어서 중복될 일이 없다.

컴포넌트 단위로 관리할 수 있어서 오버라이딩과 같은 문제를 피할 수 있다.

\* 근데 코딩앙마님이 진행하는 이번 플젝에서는 따로 css를 모듈로 작성하지 않고, index.css에서 통짜로 작업하신다고 한다. css의 양이 많지도 않고, 한 파일에 몰아서 작성하기 위해서.

---

#### 이벤트 처리 {#react-event-handling}

<!-- <p class="section-date">2023-11-05</p> -->

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/MzVq1vddlSI?si=5qNjc64AbTTj64JJ)

버튼에 이벤트를 추가하는 예제를 통해 이벤트 처리하는 방법에 대해 알아보자.

우선 아래와 같이 Hello.js의 내용에 `<button>`태그를 추가한다.

```js
export default function Hello() {
    return <div>
        <h1>Hello</h1>
        <button>Show name</button>
        <button>Show age</button>
    </div>;
}
```

##### 방법 1. 함수

showName() 함수를 추가하여, 버튼의 onClick 옵션으로 넣어준다.

여기서 주의할 점은 중괄호 내부에 `showName`이 아닌 <strong>`showName()`을 작성하게 되면 `showName()` 함수가 반환하는 값</strong>이 들어가게 되어, `undefined`가 반환되므로 주의하자.

```js
export default function Hello() {
    function showName() {
        console.log("rang");
    }

    return <div>
        <h1>Hello</h1>
        <button onClick={showName}>Show name</button>
        <button>Show age</button>
    </div>;
}
```

##### 방법 2. 인라인 함수로 작성

onClick 옵션에 바로 함수를 작성하여 이용하는 방법이다.

```js
export default function Hello() {
    return <div>
        <h1>Hello</h1>
        <button onClick={
            ()=>{
                console.log("rang");
            }
        }>Show name</button>
        <button>Show age</button>
    </div>;
}
```

###### 인자 이용하기

이 방법의 장점은 인자에 값을 넘겨서 표현하기가 편하다는 것이다. showAge() 함수를 이용하는 부분을 보자.

```js
export default function Hello() {
    function showAge(age) {
        console.log(age);
    }
    return <div>
        <h1>Hello</h1>
        <button onClick={
            ()=>{
                console.log("rang");
            }
        }>Show name</button>
        <button onClick={
            ()=>{
                showAge(26)
            }
        }>Show age</button>
    </div>;
}
```

##### onChange 옵션 이용하기

```js
export default function Hello() {
    function showAge(age) {
        console.log(age);
    }
    function showText(e) {
        console.log(e.target.value);
    }
    return <div>
        <h1>Hello</h1>
        <button onClick={
            ()=>{
                console.log("rang");
            }
        }>Show name</button>
        <button onClick={
            ()=>{
                showAge(26)
            }
        }>Show age</button>
        <input type="text" onChange={showText} />
    </div>;
}
```

혹은 인라인으로 화살표 함수를 이용하여 아래와 같이 작성할 수 있다.<br>`<input type="text" onChange={(e)=>{console.log(e.target.value); }} />`

혹~은 아래와 같이 showText를 살짝 변형하여 사용할 수도 있다.

```js
export default function Hello() {
    function showAge(age) {
        console.log(age);
    }
    function showText(text) {
        console.log(text);
    }
    return <div>
        <h1>Hello</h1>
        <button onClick={
            ()=>{
                console.log("rang");
            }
        }>Show name</button>
        <button onClick={
            ()=>{
                showAge(26)
            }
        }>Show age</button>
        <input type="text" onChange={(e)=>{
            const text = e.target.value;
            showText(text);
        }} />
    </div>;
}
```

![입력해서 값이 바뀔 때마다 콘솔에 값이 출력됨을 알 수 있다.](/assets/img/tistory/2023-11-05-react-event-handling/img.png)
<p class="img-caption">입력해서 값이 바뀔 때마다 콘솔에 값이 출력됨을 알 수 있다.</p>

---

#### state, useState (이벤트로 DOM 값 수정하는 법) {#react-state-usestate}

<!-- <p class="section-date">2023-11-05</p> -->

state는 컴포넌트가 가지고 있는 속성값이다. 이 속성값이 변하면 React는 자동으로 UI를 다시 그려준다.

그래서 사용자 입장에서 다시 그려줄 필요가 없어 편리하다는 장점이 있다.

###### 예제) 📄 Hello.js

```js
export default function Hello() {
    let name = "Mike";

    function changeName() {
        name = (name === "Mike") ? "Jane" : "Mike";
    }
    return <div>
        <h1>State</h1>
        <h2>{name}</h2>
        <button onClick={changeName}>Change Name</button>
    </div>;
}
```

changeName() 함수는 이름이 Mike일 때는 Jane으로, Mike가 아니면 Mike로 변경한다. 이 함수를 버튼의 이벤트 함수로 작성하여 버튼이 클릭됐을 때 &lt;h2> 태그의 내용이 바뀌도록 했다.

![](/assets/img/tistory/2023-11-05-react-state-usestate/img.png)

🤔 근데, 버튼을 아무리 클릭해도 내용은 바뀌지 않는다. 🤔 콘솔 로그로 함수 내부에서 name 변수의 값을 찍어보면 정상적으로 Jane이라고 나오지만, <strong>변수의 값이 바뀌어도 DOM이 업데이트되지 않는다.</strong> 여기서의 **name은 state가 아니다. 단순히 변수값**이라서 컴포넌트가 관리하는 값이 아니므로 리액트가 인지하지 못하고, 값이 바뀌어도 DOM을 업데이트 해주지 않는 것이다.

###### 바닐라 자바스크립트에서는 이렇게 작성한다.

```js
export default function Hello() {
    let name = "Mike";

    function changeName() {
        name = (name === "Mike") ? "Jane" : "Mike";
        document.getElementById("name").innerHTML = name;
    }
    return <div>
        <h1>State</h1>
        <h2 id="name">{name}</h2>
        <button onClick={changeName}>Change Name</button>
    </div>;
}
```

##### 리액트가 변수 값의 변화를 인지할 수 있도록 작성하는 방법!

그렇다면 리액트가 인지할 수 있도록 state로 만드는 방법이 뭘까? 리액트 Hook인 **useState**를 사용하면 된다.

Hook은 리액트의 16.8버전부터 사용할 수 있다. 초기의 리액트는 state와 lifeCycle을 관리하려면 Class형 컴포넌트를 만들어야 했다. 그리고 단순히 UI만 표현해주는 컴포넌트를 함수형으로 작성했다. 리액트 16.8버전부터는 모든 컴포넌트를 함수형으로 만들 수 있게 되었고, 이것을 이용하여 함수형 컴포넌트에서도 state와 lifeCycle을 관리할 수 있게 되었다.

###### useState()

```js
import { useState } from "react";

export default function Hello() {
    const [name, setName] = useState("Mike");

    function changeName() {
        const newName = (name === "Mike") ? "Jane" : "Mike";
        setName(newName);
    }
    return <div>
        <h1>State</h1>
        <h2 id="name">{name}</h2>
        <button onClick={changeName}>Change Name</button>
    </div>;
}
```

const [name, setName] = useState(); 에서 **name은 state**이고, **setName 앞의 state를 변경해주는 함수**이다. 이 문법은 [구조 분해 할당 문법](/javascript#js-destructuring)이라고 한다. <strong>setName() 함수가 호출되어 컴포넌트의 값이 바뀌면 Hello 컴포넌트를 다시 렌더링 해준다.</strong> 참고로, useState()함수에 인자로는 변수의 초기값을 적어주면 된다.

![결과물!](/assets/img/tistory/2023-11-05-react-state-usestate/ezgif.com-video-to-gif.gif)
<p class="img-caption">결과물!</p>

##### Hello 컴포넌트가 3개라면, 버튼은 어떻게 동작할까?

![3개의 이름, 3개의 버튼이 있다.](/assets/img/tistory/2023-11-05-react-state-usestate/ezgif_1.gif)
<p class="img-caption">3개의 이름, 3개의 버튼이 있다.</p>

<strong>동일한 컴포넌트라도 State는 각각 관리된다.</strong> 다른 스테이트에 영향을 미치지 않는다.

---

#### props (컴포넌트에 프로퍼티로 인자 전달하기) {#react-props}

<!-- <p class="section-date">2023-11-12</p> -->

##### 코드 작성

**App.js**

```js
import './App.css';
import Hello from './component/Hello';

function App() {
    return <div className="App">
        <h1>Props : properties</h1>
        <Hello age={10}/>
        <Hello age={20}/>
        <Hello age={30}/>
    </div>;
}
// 프로퍼티로 준 값이 Hello 컴포넌트에 인자로 전달됨.

export default App;
```

Hello 컴포넌트에 age라는 프로퍼티를 설정한다.

**Hello.js**

```js
import { useState } from "react";

export default function Hello(props) {
    const [name, setName] = useState("Mike");
    const [age, setAge] = useState(props.age);
    const msg = (age > 19) ? "성인입니다." : "미성년자입니다.";

    // 중괄호 내부 변수명도 props.age가 아니라 age로 바꿔줘야 함.
    // 만약 props.age를 직접 변경하려고 하면 에러가 남.

    // msg가 갱신되는 이유는 useState로 인해 age 변경 시 리렌더링이 진행되기 때문
    return <div>
        <h2 id="name">{name} ({age}세) : {msg}</h2>
        <button onClick={()=>{
            setName((name === "Mike") ? "Jane" : "Mike");
        }}>Change Name</button>
        <button onClick={()=>{
            setAge(age+1);
        }}>Add age</button>
    </div>;
}
```

props로 전달받은 age를 Hello 컴포넌트에서 state로 이용할 수 있도록 코드를 작성한다.

- msg가 const형으로 선언되었음에도 불구하고, age가 state이므로 변경 되면 리렌더링이 진행되어 msg도 갱신된다.
- props.age를 직접 변경시키려고 하면 에러가 발생한다.


---

#### 함수 직접 호출과 래핑 함수의 차이 {#react-function-call-vs-wrapper}

<!-- <p class="section-date">2024-07-24</p> -->

Save버튼이 클릭되었을 때 onSave(id, value)가 호출되도록 하였지만, 함수를 직접 호출하여서 문제가 발생했다.

아래는 문제의 코드.

```html
<Button onClick={props.onSave(id, value)}>Save</Button>
```

문제점은 아래와 같다.

- 위에 작성된 props.onSave()함수는 onClick이벤트 발생 시가 아닌, **컴포넌트 렌더링 시에 즉시 실행**된다.
- 따라서 버튼 클릭과 상관없이 렌더링될 때마다 실행되어 **무한 루프 혹은 불필요한 상태 업데이트가 발생**한다.

이를 방지하기 위해서 사용되는 것이 **래핑 함수**.

```html
<Button onClick={() => props.onSave(id, value)}>Save</Button>
```

화살표 함수를 사용하여 래핑했다. 이렇게 하면 렌더링 시에는 실행되지 않고, 이벤트 발생 시에만 해당 함수가 호출된다.

##### 그런데, 왜일까?

`onSave()`와 같이 함수명 뒤에 괄호를 붙이면 해당 함수가 즉시 실행된다.

`onSave`와 같이 함수명만 사용하면, 함수 자체를 참조한다.

그래서 문제가 됐던 코드에서는 렌더링 시 중괄호 안에 함수 호출문이 실행되어버렸던 거고,

래핑함수를 이용하면 함수 참조를 전달할 수 있으므로, 이벤트 발생 시 해당 함수가 실행되도록 만들 수 있다.

---

#### 빌드 결과물 저장 경로 변경 {#react-build-output-path}

<!-- <p class="section-date">2024-07-25</p> -->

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

---

#### 파일 분리하기 (파일 관리 전략) {#react-file-structure}

<!-- <p class="section-date">2024-07-25</p> -->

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

---

#### 프론트와 백엔드 간의 상태 관리 전략 {#frontend-backend-state-strategy}

<!-- <p class="section-date">2024-07-25</p> -->

한 데이터 리스트는 프론트의 status에서도, 백의 DB에서도 관리된다.

만약 데이터가 새로 추가되는 경우에는 <strong>프론트의 status update가 먼저일까, 백의 DB Insert가 먼저일까?</strong>

1\. 프론트 단의 status 업데이트가 선행되는 경우

- 백 단에서 Insert시 오류가 발생하면 프론트와 백 간의 데이터 차이가 생길 수 있다.

2\. 백 단의 Insert가 선행되는 경우

- 백 단의 Insert가 성공해야만 프론트 단에서 추가한 데이터를 보여줄 수 있으므로, 딜레이가 생긴다.

##### 그럼 어떻게 하냐

우선, 프론트에서는 업데이트 이전 데이터를 보관해둔 채로 데이터를 업데이트하고, 백에 Insert 요청을 보낸 후 success면 그대로 두고, error발생 시 -> 이전 데이터로 덮어쓰면 된다.

단, 이것은 내가 찾아본 방법 중 하나이고, 더 나은 방법이 있을 수 있음에 유의하시오.

---

#### 훅 정리 {#react-hooks}

<!-- <p class="section-date">2024-08-01</p> -->

훅은 함수 컴포넌트 안의 상태나 라이프 사이클을 다루기 위한 기능이다. 다루는 대상이나 기능에 따라 여러 종류가 있다. 훅의 도입에 따라 클래스 컴포넌트와 동등한 기능을 가진 함수 컴포넌트를 기술할 수 있게 됐다. 컴포넌트 안의 상태와 로직을 훅으로 추출한다. 이에 따라 컴포넌트 코드를 깔끔하게 유지할 수 있어 코드 재사용성을 높일 수 있다.

###### 상태 훅

---

###### `useState`

하나의 새로운 상태를 작성한다. 업데이트 함수를 호출하면 상태가 바뀌고, 훅이 있는 컴포넌트는 다시 그려진다.

```bash
const [상태, 업데이트_함수] = useState(초기 상태)
```

업데이트 함수를 호출할 때 인수로 값 뿐만 아니라 함수를 호출할 수 있다. 함수를 전달하면 함수의 반환값이 다음 상태가 된다. 또한 해당 함수에는 현재 상태가 들어간다.

함수를 이용하면 현재 상태에서 1을 증가시키는 코드를 짤 수 있다.

```jsx
업데이트_함수((현재_상태) => 현재_상태 + 1)
```

###### `useReducer`

복잡한 상태 전이를 간단하게 기술할 수 있다. useState보다 복잡한 용도에 적합하다.<br>useState에서는 업데이트 함수에 다음 상태를 직접 전달했지만, useReducer에서는 업데이트 함수(dispatch)에 action이라 불리는 데이터를 전달한다.

```jsx
reducer(현재_상태, action) {
    return 다음_상태
}
const [현재_상태, dispatch] = useReducer(reducer, reducer_초기_상태)
```

###### 간단한 예제

```js
type Action = 'PLUS' | 'MINUS'
const reducer = (currentCount: number, action: Action) => {
    switch (action) {
        case 'PLUS' : return currentCount + 1
        case 'MINUS': return currentCount - 1
        default     : return currentCount
    }
}

type CounterProps = {
    initialValue: number
}
const Counter = (props:CounterProps) => {
    const { initialValue } = props
    const [count, dispatch] = useReducer(reducer, initialValue)
    return (
        <div>
            <p>`Count : ${count}`</p>
            <button onClick={() => dispatch('PLUS')}>+</button>
            <button onClick={() => dispatch('MINUS')}>-</button>
        </div>
    )
}
```

###### 메모이제이션 훅

---

###### `useMemo`

리액트의 컴포넌트는 다음 시점에 다시 그려지는데,

- props나 내부 상태가 업데이트 됐을 때
- 컴포넌트 안에서 참조하는 Context 값이 업데이트 됐을 때
- 부모 컴포넌트가 다시 그려졌을 때

화면 그리기가 자식에게 전파되는 것을 막기 위해 메모이제이션 컴포넌트를 사용한다. 이를 사용하면 props나 context값이 바뀌지 않은 경우에는 부모 컴포넌트에 의한 화면 다시 그리기가 발생하지 않는다.

메모이제이션 컴포넌트는 함수 컴포넌트를 memo 함수로 감싸서 작성한다.

###### 예제

```js
type switcherProps = {
    isOn: boolean
}
const Switcher = memo<switcherProps>((props) => {
    const { isOn } = props
    console.log(`스위치가 다시 그려졌습니다. 상태: ${isOn}`)
    return <span>{isOn ? 'ON' : 'OFF'}</span>
})

const Parent = () => {
    const [status, setStatus] = useState(true);
    console.log(`Parent가 다시 그려졌습니다. 상태: ${status}`)
    return (
        <div>
            <p>{`현재 상태 : ${status}`}</p>
            <Switcher isOn={status} />
        </div>
    )
}
```

단, 위와 같은 코드에서 Switcher에 특정 목적을 위해 onClick과 같은 콜백이 전달되는 경우, 다시 그리기가 발생된다. 이를 방지하려면 하단의 `useCallback` 훅을 사용하면 된다.

###### `useCallback`

`useCallback`은 함수를 메모이제이션 하기 위한 훅이다.<br>useCallback의 첫 번째 인수는 함수이고, 두 번째 인수는 의존 배열이다. 함수가 화면을 다시 그릴 때, useCallback의 의존 배열의 값을 비교해서 **같으면** 메모이제이션된 함수를 반환하고, **다르면** 현재의 첫 번째 인수의 함수를 메모에 저장한다. 그러므로 의존 배열 안의 값에 다른 것이 있을 때는 새로운 함수를 반환한다.

아래 예제에서는 의존 배열이 비어 있으므로, 첫 번째 그려질 때 생성된 함수를 항상 반환한다. 그 결과 Switcher 컴포넌트에 전달된 함수도 언제나 같으므로, 부모가 다시 그려지더라도 Switcher 컴포넌트는 다시 그려지지 않는다.

```js
type switcherProps = {
    isOn: boolean
    onClick: () => void
}
const Switcher = memo<switcherProps>((props) => {
    const { isOn } = props
    console.log(`스위치가 다시 그려졌습니다. 상태: ${isOn}`)
    return <span onClick={onClick}>{isOn ? 'ON' : 'OFF'}</span>
})

const Parent = () => {
    const [status, setStatus] = useState(true);
    console.log(`Parent가 다시 그려졌습니다. 상태: ${status}`)
    const onSwitchClick = useCallback(() => {
        console.log(`Switch가 클릭되었습니다.`)
    }, [])
    return (
        <div>
            <p>{`현재 상태 : ${status}`}</p>
            <Switcher isOn={status} onClick={onSwitchClick} />
        </div>
    )
}
```

###### `useMemo`

`useMemo`는 값을 메모이제이션한다. 값이 필요할 때만 계산하여 성능을 최적화하는 데 도움을 준다. 예를 들어, 무거운 계산이 필요한 작업을 수행할 때 사용하면 좋다.

첫 번째 인수는 값을 생성하는 함수, 두 번째 인수에는 의존 배열을 전달한다. useCallback과 마찬가지로 컴포넌트를 그릴 때 의존 배열을 비교한다. 의존 배열의 값이 이전에 그릴 때와 다른 경우에는 함수를 실행하고, 그 결과를 새로운 값으로 메모에 저장한다.

```jsx
// num이 변경될 때만 factorial을 계산함
const factorial = useMemo(() => factorialCalc(num), [num]);
```

###### 부가 작용 훅(그리기와는 직접적인 관계가 없는 처리)

---

###### `useEffect`

`useEffect()`를 사용하면 props나 state가 업데이트되고, 다시 그리기가 완료된 후 처리가 실행된다. 의존 배열을 지정해서, 특정 데이터가 변화할 때만 처리하도록 설정할 수 있다. 주로 데이터 가져오기, DOM 조작의 용도로 쓰인다.

###### `useLayoutEffect`

`useLayoutEffect`는 DOM이 업데이트 된 후, 화면에 실제로 그려지기 전에 실행된다.

`useEffect`로 값을 읽어 화면에 표시해주는 경우, 리로드 할 때마다 잠깐동안 US표기로 표시되어 살짝 이상하게 보일 수 있는데, `useLayoutEffect`를 사용하면 초기화면 반영 이전에 데이터를 읽어 뿌려주므로 해결이 가능하다.

단, `useLayoutEffect`로 실행하는 처리는 동기적으로 실행되어, 무거운 처리 실행 시 화면 그리기가 지연되므로 주의해야한다.

###### Context를 위한 훅

---

###### `useContext`

useContext 훅은 리액트에서 컨텍스트(Context)를 쉽게 사용하기 위해 제공되는 훅이다. 컨텍스트는 리액트에서 컴포넌트 트리 전체에 걸쳐 전역적인 데이터를 공유할 수 있는 기능을 의미한다.

트리 구조 중 하위 컴포넌트들이 중첩된 props를 사용하지 않고도 데이터를 공유할 수 있게 한다.

주로 전역 상태 관리가 필요한 경우(예: 사용자 인증 상태, 테마, 언어 설정 등)나, 여러 컴포넌트에서 공통적으로 사용되는 데이터를 관리할 때 사용한다.

단, 너무 많은 데이터를 컨텍스트에 넣지 않도록 주의해야 한다. 이는 성능 문제를 일으킬 수 있다. 컨텍스트 값이 변경되면 해당 컨텍스트를 사용하는 모든 컴포넌트가 다시 렌더링된다. 단순한 전역 상태 관리에는 적합하지만, 복잡한 상태 관리에는 리덕스(Redux)와 같은 상태 관리 라이브러리를 고려할 수 있다.

예제

```js
import React, { useContext, useState } from 'react';

// 컨텍스트 생성
const ThemeContext = React.createContext();

// ThemeContext.Provider를 사용하여 하위 컴포넌트들에게 theme와 toggleTheme 함수를 전달
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
      }}
    >
      현재 테마: {theme}
    </button>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ThemedButton />
    </ThemeProvider>
  );
}

export default App;
```

###### ref 훅

---

###### `useRef`

`useRef`는 DOM 요소에 직접 접근하거나, 컴포넌트의 인스턴스 변수를 관리할 때 사용한다. 렌더링 사이에 값이 유지되지만, 값이 변경되어도 컴포넌트가 다시 렌더링되지 않는다.

주로 특정 DOM 요소에 포커스를 맞추거나, 스크롤 위치를 설정할 때나 이전 값 저장 및 참조를 위해 사용된다.

단, 리렌더링이 필요 없는 변수의 경우에만 사용해야 하고, `useRef`로 관리하는 값이 변경되어도 리렌더링이 일어나지 않음을 유념해야 한다.

```js
import React, { useRef } from 'react';

function TextInputWithFocusButton() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>Focus the input</button>
    </div>
  );
}
```

###### `useImperativeHandle`

`useImperativeHandle`는 부모 컴포넌트가 자식 컴포넌트의 인스턴스 메서드나 속성에 접근할 수 있도록 한다. `forwardRef`와 함께 사용하여 부모 컴포넌트가 자식 컴포넌트의 특정 메서드를 호출할 수 있게 한다.

주로 부모 컴포넌트가 자식 컴포넌트의 내부 기능에 접근할 필요가 있을 때 사용한다. 자주 사용되지는 않으며, 주로 복잡한 경우에만 사용한다. 그리고 컴포넌트의 캡슐화를 깨뜨릴 수 있으므로 신중하게 사용해야 한다.

예제

```jsx
import React, { useImperativeHandle, forwardRef, useRef } from 'react';

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    clear: () => {
      inputRef.current.value = '';
    }
  }));

  return <input ref={inputRef} type="text" />;
});

function ParentComponent() {
  const customInputRef = useRef();

  return (
    <div>
      <CustomInput ref={customInputRef} />
      <button onClick={() => customInputRef.current.focus()}>Focus</button>
      <button onClick={() => customInputRef.current.clear()}>Clear</button>
    </div>
  );
}
```

###### 그 외 훅

---

###### 커스텀훅

리액트에서 개발자가 자신의 로직을 재사용할 수 있도록 만든 훅이다. 리액트의 내장 훅을 조합하여 새로운 훅을 만들어 여러 컴포넌트에서 동일한 로직을 재사용할 수 있게 해준다.

###### `useDebugValue`

커스텀 훅의 디버깅 정보를 표시할 때 사용된다. React 개발자 도구에서 커스텀 훅의 상태를 더 잘 이해할 수 있도록 한다. 개발자 도구에서만 표시되므로, 실제 애플리케이션의 동작에는 영향을 주지 않는다.

```js
import { useDebugValue, useState, useEffect } from 'react';

function useFriendStatus(friendID) {
  const [isOnline, setIsOnline] = useState(null);

  useDebugValue(isOnline ? 'Online' : 'Offline');

  useEffect(() => {
    // 가상의 구독
    function handleStatusChange(status) {
      setIsOnline(status.isOnline);
    }

    // 구독 설정
    // ChatAPI.subscribeToFriendStatus(friendID, handleStatusChange);

    // 구독 해제 함수 반환
    return () => {
      // ChatAPI.unsubscribeFromFriendStatus(friendID, handleStatusChange);
    };
  }, [friendID]);

  return isOnline;
}
```

---

#### useRef는 뭐고, 언제 쓸까 {#react-useref}

<!-- <p class="section-date">2025-04-16</p> -->

검색창에 검색어를 입력했을 때 자동완성을 띄워주는 다음과 같은 UI를 개발중이었다.

![](/assets/img/tistory/2025-04-16-react-useref/img.png)

검색창에서 포커스가 아웃되면 드롭다운된 자동완성 리스트를 안보이게 만들어줘야 했다.

하지만 검색창 컴포넌트와 자동완성 리스트 컴포넌트는 각기 다른 컴포넌트로 분리되어있다.

내가 스스로 구현 방안에 대한 생각해본 결과는 아래와 같다.

1. 부모 컴포넌트에 isFocused라는 상태값을 하나 만들어두고
2. 검색창 컴포넌트에서 onFocus시에 isFocused를 true로,
3. onBlur시에 isFocused를 false로 바꿔준다.

하지만 LLM에게 물어봤을 때, useRef를 사용하는 방법으로 안내를 해주었다. 공부를 위해 useRef가 뭔지 부터, 내가 떠올린 방법과 useRef를 사용하는 방법은 어떻게 다른지 탐구해보려고 한다.

##### useRef란

- useRef는 react의 훅 중 하나로, DOM 요소에 직접 접근할 수 있게 해준다.
- 값이 변경되어도 리렌더링을 하지 않는다. <strong>(useState와 다른 점)</strong>

##### 내가 생각한 방법과 어떻게 다른가?

###### 1. useRef + addEventListener

```ts
const searchContainerRef = useRef(null);
const [isSearchFocused, setIsSearchFocused] = useState(false);

useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (ref.current && !ref.current.contains(event.target as Node)) {
      // 참조 중인 DOM 요소가 있고, 클릭한 요소가 ref에 포함되는 요소이면
      setIsFocused(false);
    }
  };
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

// 중략

{/* 검색창 JSX */}
<div ref={searchContainerRef} className="w-full md:w-[400px] z-10">
  <SearchSmall onFocus={() => setIsSearchFocused(true)} />
  {isSearchFocused && (
    <UserSearchResultList isLoading={isLoading} isError={isError} data={data} />
  )}
</div>
```

- jsx요소에 ref를 등록하여 사용한다.
- 클릭 이벤트가 발생했는지 document.addEventListener로 감지하고, 발생 시 handleClickOutside가 실행된다.
- 해당 함수 안에서는 ref 요소가 있으면, 클릭한 요소가 ref에 포함되는 요소이면 setIsFocused를 false로 만들어 자동완성 컴포넌트를 disable한다.
- 그래서 <strong>"특정 영역 바깥을 클릭했을 때"라는 조건 검사가 가능</strong>하다.

###### 2. onFocus, onBlur props 전달

```ts
<input onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} />
```

- 해당 Input 요소에 대해서만 focus와 blur로만 판단하기 때문에, <strong>자동완성 영역을 클릭해도 자동완성 리스트가 사라진다.</strong>

##### 추가로 useRef를 활용 가능한 사례

1. 버튼 클릭했을 때 input에 포커싱하기
2. 렌더링에 영향을 받지 않고 값을 저장하기 때문에, 렌더링 시점마다 state는 새로운 값으로 바뀌므로 이전 값을 비교하기 어려울 때 렌더링 이전 값을 저장해둘 수 있음
3. 드래그 도중 마우스 위치를 추적해야 할 때 (state로 하면 너무 자주 렌더링되기 때문에!)

---

### Next.js 노트 {#nextjs-notes}

<p class="note-desc">Next.js 책을 따라가며 정리한 렌더링 방식과 12·13 버전 차이.</p>

#### 렌더링 방식 (12버전 이하 기준) {#nextjs-rendering}

<!-- <p class="section-date">2024-08-06</p> -->

앞으로 기술할 개념은 버전에 상관없이 적용되지만, 예제의 경우에는 버전에 따른 차이가 있을 수 있다. 13버전 미만의 경우를 기준으로 작성되었고, 13버전 이상부터 사용되는 `fetch`를 활용한 렌더링 예제는 추후 별도의 글로 게시할 예정이다.

Next.js에서는 페이지별로 렌더링 방법을 전환할 수 있다. 4가지 방법을 사용할 수 있다.

- <strong>정적 사이트 생성(SSG: Static Site Generation)</strong>. 내가 읽는 책에서는 정적 사이트도 SSG에 포함
- <strong>클라이언트 사이드 렌더링(CSR: Client Side Rendering)</strong>
- <strong>서버 사이드 렌더링(SSR: Server Side Rendering)</strong>
- <strong>점진적 정적 재생성(ISR: Incremental Static Regeneration)</strong>

모든 페이지에서 사전 렌더링이 가능한 부분은 사전 렌더링을 수행한다.

---

##### 정적 사이트 생성(SSG)

**빌드 시 API 등으로 부터 데이터를 얻어, 페이지를 그려 정적 파일로 생성**하는 방법이다.

**절차**는 아래와 같다.

- 빌드 시 `getStaticProps`라는 함수가 호출되며, 그 함수 안에서 API 호출 등을 수행하고, 페이지를 그리는데 필요한 `props`를 반환한다.
- 이 `props`를 페이지 컴포넌트에 전달해서 화면을 그린다.
- 화면을 그린 결과는 정적 파일의 형태로 빌드 결과로 저장한다.
- 페이지 접근이 발생하면, 미리 생성한 정적 파일을 클라이언트에 보내고, 브라우저는 그것을 기반으로 화면을 그린다.
- 브라우저에서 초기 화면을 그린 후에는 일반적인 리액트 애플리케이션과 마찬가지로, API 등으로부터 데이터를 얻어 동적으로 화면을 그린다.

**장점**

- 정적파일을 클라에 전달만 하므로, 초기 화면 그리기가 빠름.

**단점**

- 빌드 시에만 데이터를 얻으므로, 초기 화면을 그릴 때 오래된 데이터가 표시될 수 있음.
- 그러므로, 실시간성 콘텐츠에는 비적합

빌드 후에 표시 내용이 업데이트되지 않는 페이지나 초기 화면 그리기 이후에 데이터를 표시할 수 있는 페이지에 SSG가 적합하다.

###### 예제 1 (`getStaticProps`)

`getStaticProps`함수를 정의하고, export하면 해당 함수는 **빌드 시 실행**된다. `getStaticProps`는 반환값으로 **props를 반환**할 수 있고, **그 값이 페이지 컴포넌트에 전달**되어 그려진다.

```jsx
import { GetStaticProps, NextPage, NextPageContext } from "next";
import Head from "next/head";

// 페이지 컴포넌트인 props의 타입 정의
type SSGProps = {
  message: string;
};

// SSG는 getStaticProps가 반환한 props를 받을 수 있다
// NextPage<SSGProps>는 Message: string 만을 받아 생성된 페이지 타입
// Next.js의 페이지 컴포넌트나 함수 타입은 https://nextjs.org/learn/excel/typescript/nextjs-types도 참고한다
const SSG: NextPage<SSGProps> = (props) => {
  const { message } = props;

  return (
    <div>
      <Head>
        <title>Static Site Generation</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <p>이 페이지는 정적 사이트 생성을 통해 빌드 시 생성된 페이지입니다.</p>
        <p>{message}</p>
      </main>
    </div>
  );
};

// getStaticProps는 빌드에 실행된다
// GetStaticProps<SSGProps>는 SSGProps인수로 받는 getSTaticProps 타입
export const getStaticProps: GetStaticProps<SSGProps> = async (context) => {
  const timestamp = new Date().toLocaleString();
  const message = `${timestamp}에 getStaticProps가 실행되었습니다`;
  console.log(message);
  return {
    // 여기에서 반환한 props를 기반으로 페이지 컴포넌트를 그린다
    props: {
      message,
    },
  };
};

export default SSG;
```

- `npm run build` 를 실행하면 `getStaticProps` 안에 있는 `console.log`가 빌드 도중 실행된다. `npm run start`를 실행해서 페이지를 표시하면 `getStaticProps에서` 반환한 props를 사용해 페이지를 표시하고 있는 것을 알 수 있다.
- 주의할 점은, `npm run dev`를 사용해서 개발 서버 실행할 때는 최신 코드를 사용해 페이지를 표시하기 때문에, 요청이 있을 때마다 `getStaticProps가` 실행되고, 서버에서 페이지를 생성한다.(SSG에 따라 예상한 결과가 안나올 수 있다.)

###### 예제 2 (`getStaticPaths`)

게시판 글 상세보기 페이지와 같이 표시하는 데이터만 다른 페이지의 경우에는 SSG만으로는 대응이 어렵다. 글 하나 하나마다 페이지를 따로 팔 수는 없으니까. 이 경우에는 **동적 라우팅**을 이용한다. 경로 파라미터를 사용해 여러 페이지를 1개의 파일로 생성할 수 있다.

동적 라우팅으로 구성하려면 아래 요소가 필요하다.

- `[파라미터].tsx`와 같이 `[]`로 감싼 특별한 파일명
- `getStaticProps`에 맞춰 `getStaticPaths`를 사용

`getStaticPaths`는 `getStaticProps`실행 전에 호출된다. 생성할 피이지의 경로 파라미터의 조합(paths)과 fallback을 반환한다. paths는 경로 파라미터의 조합을 나타내며, 배열의 각 요소가 1개의 페이지에 대응한다. fallback은 `getStaticPaths`가 생성하는 페이지가 존재하지 않는 경우의 처리를 기술한다.

```jsx
export async function getStaticPaths() {
  return {
    paths: [
      { params: { ... } }
    ],
    fallback: false // true 도는 'blocking' 지정 가능
  }
}
```

pages/post 디렉터리를 새롭게 만들고, 해당 경로 내에 `[id].tsx`파일을 만든다. 대괄호로 감싼 부분이 경로 파라미터를 나타낸다. `/posts/1`, `/posts/2`, `/posts/3` 과 같이 접근하면 된다.

```js
// 타입을 사용하기 위한 임포트
import { GetStaticPaths, GetStaticProps, NextPage } from 'next'
import Head from 'next/head'
import { useRouter } from 'next/router' // next/router에서 useRouter라는 훅을 삽입한다
import { ParsedUrlQuery } from 'querystring'

type PostProps = {
  id: string
}

const Post: NextPage<PostProps> = (props) => {
  const { id } = props
  const router = useRouter()

  if (router.isFallback) {
    // 폴백 페이지용 표시를 반환한다
    return <div>Loading...</div>
  }

  return (
    <div>
      <Head>
        <title>Create Next App</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main> <p> 이 페이지는 정적 사이트 생성을 통해 빌드 시 생성된 페이지입니다.
        </p>
        <p>{`/posts/${id}에 대응하는 페이지입니다`}</p>
      </main>
    </div>
  )
}
```

```jsx
// 1번 순서.
// getStaticPaths는 생성한 페이지의 경로 파라미터의 조합을 반환한다
// 이 파일은 pages/posts/[id].tsx이므로, 경로 파라미터로서 id의 값을 반환해야 한다
export const getStaticPaths: GetStaticPaths = async () => {
  // 각 페이지의 경로 파라미터를 모은 것
  const paths = [
    {
      params: {
        id: '1',
      },
    },
    {
      params: {
        id: '2',
      },
    },
    {
      params: {
        id: '3',
      },
    },
  ]

  // fallback을 false로 설정하면, paths에 정의된 페이지 아래는 404를 표시한다
  return { paths, fallback: false }
}

// 파라미터 타입을 정의
interface PostParams extends ParsedUrlQuery {
  id: string
}

// 2번 순서.
// getStaticPaths 실행 후에 각 경로에 대해 getStaticProps가 실행된다
// 반환하는 props를 페이지 컴포넌트에 전달. 여기서는 Post.
export const getStaticProps: GetStaticProps<PostProps, PostParams> = async (context) => {
  return {
    props: {
      id: context.params!['id'], // ! : Non-Null Assertion Operator. TS가 undefined라고 컴파일 오류 낼까봐
    },
  }
}

export default Post
```

---

##### 클라이언트 사이드 렌더링(CSR)

- 빌드 시에 데이터를 얻지 않고 페이지를 화면에 그려 저장한다. 그리고 브라우저에서 **초기 화면 그리기를 한 뒤, 비동기로 데이터를 얻어서 추가 데이터를 표시**한다.
- 본래 리액트 애플리케이션 흐름에 가까운 화면 그리기 방법이다. 페이지를 그리기 위해 필요한 데이터는 나중에 얻어서 반영하기 때문에, SEO(Search Engine Optimization)에는 그다지 유효하지 않다.
- CSR은 단독으로 사용되기보다는 SSG, SSR, ISR과 조합해서 사용된다.
- 초기 화면을 그리는 것이 중요하지 않고, 실시간성이 중요한 페이지에 적합하다.

---

##### 서버 사이드 렌더링(SSR)

SSR에서는 페이지 접근이 발생할 때마다 서버에서 `getServerSideProps`를 호출하고, 그 결과 props를 **서버 측에서 그려서 클라이언트에 전달**한다.

- 접근 시마다 서버에서 데이터를 얻어 화면을 그리기 때문에, **항상 최신 데이터를 기반**으로 페이지 초기 화면을 그릴 수 있어, SEO에 대한 유효성을 기대할 수 있다.
- 서버에서 처리를 하다보니, 다른 방법에 비해 지연이 높아질 가능성이 있다.
- 최신 가격이 표시되는 제품 페이지 등, 항상 최신 데이터를 표시하고자 하는 경우에 적합하다.

###### 예제 (`getServerSideProps`)

`getServerSideProps`는 페이지를 그리기 전에 호출된다. 빌드 후 실행해보면, 접근할 때마다 표시되는 내용이 변하는 것을 볼 수 있다.

```jsx
import { GetServerSideProps, NextPage } from 'next'
import Head from 'next/head'

type SSRProps = {
  message: string
}

const SSR: NextPage<SSRProps> = (props) => {
  const { message } = props

  return (
    <div>
      <Head>
        <title>Create Next App</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <p>
          이 페이지는 서버 사이드 렌더링을 통해 접근 시에 서버에서 그려진 페이지입니다.
        </p>
        <p>{message}</p>
      </main>
    </div>
  )
}

// getServerSideProps는 페이지로의 요청이 있을 때마다 실행된다
export const getServerSideProps: GetServerSideProps<SSRProps> = async (
  context
) => {
  const timestamp = new Date().toLocaleString()
  const message = `${timestamp}에 이 페이지의 getServerSideProps가 실행되었습니다`
  console.log(message)

  return {
    props: {
      message,
    },
  }
}

export default SSR
```

---

##### 점진적 정적 재생성(ISR)

ISR은 SSG의 응용이라고 할 수 있다.

- 사전에 페이지를 생성해서 전송하면서, 동시에 접근이 발생함에 따라 페이지를 다시 생성해서 새로운 페이지를 전송한다.
- 페이지 접근이 발생하면 **사전에 렌더링해서 서버에 저장한 페이지의 데이터를 클라이언트에 전달**한다.
- 이 페이지 데이터에 **유효기간**을 설정할 수 있고, 유효기간이 지난 상태에서 접근하면 백그라운드에서 다시 `getStaticProps`를 실행해서 화면을 그리고, **서버에 저장된 페이지 데이터를 업데이트**한다.
- 서버 측에서 처리를 하지 않으므로, SSG와 마찬가지로 지연을 짧게 유지할 수 있다.
- 어느 정도 최신 데이터를 기반으로 하는 페이지를 초기에 그릴 수 있다.

###### 예제

SSG에 수명덧붙인 응용이다보니 revalidate를

```jsx
import { GetStaticPaths, NextPage, GetStaticProps } from 'next'
import Head from 'next/head'
import { useRouter } from 'next/router'

type ISRProps = {
  message: string
}

// ISRProps를 받는 NextPage(페이지) 타입
const ISR: NextPage<ISRProps> = (props) => {
  const { message } = props

  const router = useRouter()

  if (router.isFallback) {
    // 폴백용 페이지를 반환한다
    return <div>Loading...</div>
  }

  return (
    <div>
      <Head>
        <title>Create Next App</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <p>이 페이지는 ISR을 통해 빌드 시 생성된 페이지입니다.</p>
        <p>{message}</p>
      </main>
    </div>
  )
}

export const getStaticProps: GetStaticProps<ISRProps> = async (context) => {
  const timestamp = new Date().toLocaleString()
  const message = `${timestamp}에 이 페이지의 getStaticProps가 실행되었습니다`

  return {
    props: {
      message,
    },
    // 페이지의 유효 기간을 초단위로 지정한다
    revalidate: 60,
  }
}

export default ISR
```

---

##### 빌드할 때 렌더링 방식을 확인할 수 있다.

`npm run build`로 빌드하면 하단에 렌더링 방식을 볼 수 있는데, Server가 SSR, Static과 SSG가 SSG, ISR은 ISR을 나타낸다. CSR은 모든 페이지타입과 함께 사용할 수 있으며 기본적으로는 이 타입들에 포함돼있으므로 빌드 결과에서는 표시되지 않는다.

| 종류 | 데이터 취득에 사용하는 주요 함수 | 데이터 취득 시점 | 보충 설명 |
| --- | --- | --- | --- |
| SSG | `getStaticProps` | 빌드 시 | 데이터 취득을 전혀 수행하지 않는 경우도 SSG에 해당함. |
| SSR | `getServerSideProps` | 사용자 요청 시(서버 사이드) | `getInitialProps`를 사용해도 SSR |
| ISR | revalidate를 반환하는 `getStaticProps` | 빌드 시 | ISR은 배포 후에도 백그라운드 빌드가 실행됨 |
| CSR | 그 밖의 임의의 함수(`useSWR` 등) | 사용자 요청 시(브라우저) | CSR은 SSG/SSR/ISR과 동시에 사용 가능 |

---

#### 13버전부터는 getStaticProps, getServerSideProps 대신 fetch() {#nextjs13-fetch}

<!-- <p class="section-date">2024-08-06</p> -->

##### `fetch()`를 사용하도록 변경됐다

app폴더 사용 시 기존에 사용하던 렌더링 시 데이터 받아오는 함수들의 사용이 불가하다.

```jsx
export default funciton Home(){
  const a = use(fetchData())
  return <>{/* ... */} </>
}
export async function fetchData() {
  const res = await fetch(`https://.../data`)
  const data = await res.json()
  return data
}
```

##### `fetch('https://url', option)`

**option 예시**

- `{ cache: 'force-cache' }`: 기본값. 생략가능(`getStaticProps`)
- `{ cache: 'no-store' }`: 모든 요청에 최신 데이터 받아오기 (`getServerSideProps`)
- `{ next: { revalidate: n } }`: n초 후 요청오면 페이지 새로 생성 (revalidate옵션이 있는 `getStaticProps`)

**예제**

```js
export default async function Page() {
  // SSG: Static Site Generation
  const staticData = await fetch(`https://...`, { cache: 'force-cache' });

  // SSR: Server Side Rendering
  const dynamicData = await fetch(`https://...`, { cache: 'no-store' });

  // ISR: Incremental Static Regeneration
  const revalidatedData = await fetch(`https://...`, {
    next: { revalidate: 10 },
  });

  return <div>...</div>;
}
```

---

#### 버전 12 ↔ 13 차이 {#nextjs-12-vs-13}

<!-- <p class="section-date">2025-03-18</p> -->

글을 수정하려다 실수로 삭제했다..ㅜㅜ 다시 올린다..

책을 따라하다보니 막히는 부분이 있었다. 바로 Next.js 버전 차이로 인해서 app디렉토리 구조로 변경되었기 때문에 `app` 폴더 사용 시 `getStaticProps`, `getInitialProps`, `getServerSideProps` 등의 이전 방법은 app 디렉토리 구조에선 지원이 안되는 문제였다.

서칭해보니, `async/await`을 사용한 `fetch()` API를 사용하는 방식으로 변경해야 했다. 이 참에 Next.js 13버전의 차이를 조금 기록해보고자 한다.

##### 주요 변화

Next.js 13버전에서는 src 디렉토리에서 관리하는 것이 아니라, 애플리케이션 디렉토리 구조로 변경되었다. 그래서 app디렉토리 하단에 페이지들이 위치하게 된다.

Next.js13버전의 **주요 변화**는 다음과 같다.

- **app 디렉토리**

  - 파일 기반 라우팅 지원
  - 컴포넌트와 페이지의 구조화된 관리, 서버 구성 요소, 레이아웃 관리 등을 용이하게 함.
  - 각 디렉토리에는 페이지를 정의하는 page.js파일이 있어야 함.

- **서버 컴포넌트**

  - 서버 측에서 렌더링되는 컴포넌트로, 클라이언트 측 JavaScript 로드를 최소화하고, 성능을 최적화함
  - 서버 컴포넌트를 사용하여 데이터를 서버에서 페칭하고 렌더링함.

- **새로운 데이터 fetch 방식**

  - `getStaticProps`, `getServerSideProps` 대신 `fetch`를 사용하여 서버 컴포넌트 내에서 데이터를 페칭한다.
  - 데이터 페칭 로직을 페이지와 더 가깝게 배치하여 코드의 가독성과 유지보수성을 높임.

책 공부하면서 추가로 알게된 부분

- 책에서는 사용했던 NextPage 타입을 사용할 필요가 없다. 타입스크립트에서 Next.js의 페이지 컴포넌트를 안전하게 정의하기 위해서 사용했지만, 이제는 app 디렉토리 하나에서 다 해결이 되니까 필요가 없어졌다.

##### 새로운 Fetching 방식

[https://nextjs.org/docs/app/building-your-application/data-fetching](https://nextjs.org/docs/app/building-your-application/data-fetching)

###### 기존 SSG 방식

[getStaticProps](https://nextjs.org/docs/api-reference/data-fetching/get-static-props)는 아래와 같은 경우에 사용한다.

- 외부 데이터(file system, API, DB..)를 미리 가져와야 하는 경우 사용
- 페이지가 아니거나 `_app`, `_document`, `_error` 파일에서 사용불가

내 코드는 아래와 같았다.

```js
export const getStaticProps: GetStaticProps<SSG2Props> = async (context) => {
  const timestamp = new Date().toLocaleString()
  const message = `${timestamp}에 getStaticProps가 실행됐습니다.`
  console.log(message);
  return {
    props: {
      message,
    },
  }
}
```

다음과 같이 수정했다.

```js
async function getMessage(): Promise<SSG2Props> {
  const timestamp = new Date().toLocaleString()
  const message = `${timestamp}에 SSG로 페이지가 실행됐습니다.`
  console.log(message);

  return { message }
}
```
