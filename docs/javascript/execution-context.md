# 실행 컨텍스트와 스코프

### 실행 컨텍스트란 무엇인가요? <Freq :level="3" /> {#execution-context}

::: details 답변 보기
코드가 실행되는 데 필요한 정보(변수, 함수 선언, `this`, 바깥 스코프 참조)를 담아 두는 환경입니다.
전역 코드가 시작될 때 전역 실행 컨텍스트가, 함수가 호출될 때마다 함수 실행 컨텍스트가 만들어져 **콜 스택**에 쌓이고, 실행이 끝나면 빠집니다.
:::

### 호이스팅이란 무엇인가요? <Freq :level="3" /> {#hoisting}

::: details 답변 보기
코드를 실행하기 전에 선언을 먼저 등록하기 때문에, 선언이 스코프 맨 위로 끌어올려진 것처럼 보이는 현상입니다.

- `var`는 선언과 함께 `undefined`로 초기화되어, 선언 전에 읽으면 `undefined`가 나옵니다.
- `let`·`const`도 등록은 되지만 초기화 전까지 **TDZ(일시적 사각지대)**에 있어, 선언 전에 읽으면 `ReferenceError`가 납니다.
- 함수 선언문은 함수 전체가 등록되어 선언 전에도 호출할 수 있습니다.

```js
console.log(a) // undefined
console.log(b) // ReferenceError
var a = 1
let b = 2
```
:::

### 클로저란 무엇이고 어디에 쓰나요? <Freq :level="4" /> {#closure}

::: details 답변 보기
함수가 **자신이 선언될 때의 바깥 스코프를 기억**해서, 바깥 함수가 끝난 뒤에도 그 변수에 접근할 수 있는 것을 말합니다.

```js
function createCounter() {
  let count = 0
  return () => ++count
}
const next = createCounter()
next() // 1
next() // 2
```

- 외부에서 직접 바꿀 수 없는 **상태 은닉**에 씁니다.
- React의 훅도 렌더링 시점의 값을 클로저로 기억합니다. 그래서 오래된 값을 잡는 **stale closure** 문제가 생기기도 합니다.
:::

::: tip 꼬리 질문
- 반복문 안에서 `var`로 만든 클로저가 모두 같은 값을 출력하는 이유는?
- 클로저가 메모리 누수를 일으킬 수 있는 경우는?
:::
