# JavaScript

자바스크립트의 동작 원리를 질문 단위로 정리합니다. 관련된 개념끼리 이어서 읽을 수 있도록 순서를 정했어요.

## 목차

[[toc]]

## 기술 질문 {#questions}

### 타입과 값 {#js-types}

#### undefined와 null의 차이점에 대해서 설명해주세요 {#fe-33 .q}

둘 다 "값이 없음"을 뜻하지만, `undefined`는 **엔진이 붙여 주는 '아직 정해지지 않음'**, `null`은 **개발자가 직접 넣는 '비어 있음'** 이라는 점이 다릅니다.

- **undefined**: 선언만 한 변수, 없는 프로퍼티 접근, 전달되지 않은 매개변수, `return`이 없는 함수의 결과 등에서 자동으로 나타납니다.
- **null**: "여기엔 값이 없다"는 의도를 표현하려고 개발자가 명시적으로 할당합니다. (예: 아직 선택된 항목이 없음)
- **비교**: `null == undefined`는 `true`, `null === undefined`는 `false`입니다.
- **typeof**: `typeof undefined`는 `'undefined'`, `typeof null`은 역사적 버그로 `'object'`입니다.
- **메모리 관점**: 객체를 가리키던 변수에 `null`을 넣으면 참조가 끊겨, 다른 참조가 없을 때 **GC 대상**이 될 수 있습니다. `undefined` 자체는 메모리 해제와 특별한 관련이 없고, 참조를 끊는 효과는 어떤 값을 재할당하든 같습니다. 다만 의도를 드러내려면 `null`이 관례입니다.

```js
let cache = { big: new Array(1e6) };
cache = null; // 더 이상 참조하는 곳이 없으면 GC가 회수
```

##### 추가 학습 자료

- [[Inpa Dev] 재미있게 확실히 이해하는 null / undefined / NaN 차이](https://inpa.tistory.com/entry/%F0%9F%93%9A-null-undefined-NaN)

#### 자바스크립트에서 "0.1 + 0.2 === 0.3"의 실행 결과에 대해 설명해주세요 {#fe-108 .q}

결과는 `false`입니다. 자바스크립트의 숫자는 **IEEE 754 64비트 부동소수점**으로 저장되는데, `0.1`, `0.2` 같은 값은 2진수로 딱 떨어지지 않아 **근사값**으로 저장되기 때문입니다.

- 10진수 `0.1`은 2진수로 무한히 반복되는 소수라서 52비트 가수부에서 잘립니다.
- 그 오차가 더해지면서 `0.1 + 0.2`는 `0.30000000000000004`가 되어 `0.3`과 일치하지 않습니다.

**해결 방법**

- **오차 허용 비교**: 두 값의 차이가 `Number.EPSILON`(1과 그다음 표현 가능한 수의 차이)보다 작으면 같다고 봅니다.
- **정수로 바꿔 계산**: 금액처럼 자릿수가 정해진 값은 원 단위·센트 단위 정수로 다룹니다.
- **반올림**: `toFixed()`로 자릿수를 맞추되, 결과가 문자열이라는 점에 주의합니다.
- 정밀 계산이 중요하면 `decimal.js`, `big.js` 같은 라이브러리를 씁니다.

```js
const nearlyEqual = (x, y) => Math.abs(x - y) < Number.EPSILON;
nearlyEqual(0.1 + 0.2, 0.3); // true
(10 + 20) / 100 === 0.3;     // true (정수로 계산 후 나눔)
```

부동소수점을 쓰는 이유는 정해진 비트로 **아주 크거나 작은 수까지 넓은 범위**를 표현할 수 있고, 하드웨어가 직접 지원해 **빠르기** 때문입니다.

##### 추가 학습 자료

- [[얄팍한 코딩사전] 부동소수점 (실수계산 오차가 생기는 이유)](https://www.youtube.com/watch?v=ZQDsWySjY6g)
- [[f-lab] 자바스크립트에서의 부동소수점 연산과 정확한 계산 방법](https://f-lab.kr/insight/accurate-floating-point-calculation-in-javascript)

#### 동적 타입 언어와 정적 타입 언어에 대해 설명해주세요 {#fe-111 .q}

변수의 타입이 **언제 정해지고 검사되느냐**의 차이입니다. 정적 타입 언어는 **실행 전(컴파일 시점)**, 동적 타입 언어는 **실행 중(런타임)** 에 타입이 결정됩니다.

- **동적 타입** (JavaScript, Python, Ruby): 타입 선언 없이 한 변수에 여러 타입의 값을 넣을 수 있어 **작성이 빠르고 유연**합니다. 대신 타입 실수가 **실행해 봐야 드러나** 버그를 늦게 발견할 수 있습니다.
- **정적 타입** (Java, C, TypeScript): 타입을 선언하거나 추론해 **실행 전에 오류를 잡습니다**. 자동 완성·리팩터링 지원이 좋고 타입이 문서 역할을 하지만, 작성량과 초기 비용이 늘어납니다.

```ts
let count: number = 1;
count = "one"; // 컴파일 단계에서 에러
```

**어느 쪽이 나은가?** 정답은 없고 상황에 따라 다릅니다. 빠른 프로토타이핑이나 작은 스크립트는 동적 타입이, 여러 사람이 오래 유지보수하는 큰 프로젝트는 정적 타입이 유리한 편입니다.

##### 추가 학습 자료

- [[f-lab] 프로그래밍 언어의 타입 시스템: 정적 타입과 동적 타입 비교](https://f-lab.kr/insight/programming-language-type-systems)
- [[얄팍한 코딩사전] 자료형과 정적/동적 타입 (+ 컴파일/인터프리터 언어와의 관계)](https://www.youtube.com/watch?v=50N_NiDUKpw&t=1s)

#### 함수 안에서 매개변수(원시값·객체)를 바꾸면 바깥 변수는 어떻게 되나요? (코드 실행 결과) {#fe-73 .q}

자바스크립트는 인자를 항상 **값으로 복사해서 전달(call by value)** 합니다. 객체라면 그 **참조(주소)값이 복사**되므로, 이를 흔히 **call by sharing**이라고도 부릅니다.

```js
function update(num, list, user) {
  num += 1;          // 복사된 원시값만 바뀜
  list = [99];       // 매개변수가 새 배열을 가리키게 될 뿐
  user.name = 'Kim'; // 같은 객체를 따라가 내부를 수정
}

let n = 1;
let arr = [1, 2];
let obj = { name: 'Lee' };

update(n, arr, obj);
console.log(n, arr, obj); // 1 [1, 2] { name: 'Kim' }
```

- **원시값(`n`)**: 값 자체가 복사되므로 함수 안에서 바꿔도 바깥 변수는 그대로입니다.
- **재할당(`arr`)**: 매개변수 `list`가 새 객체를 가리키도록 바뀔 뿐, 바깥 `arr`의 참조는 그대로라 원본은 변하지 않습니다.
- **프로퍼티 수정(`obj`)**: 매개변수와 바깥 변수가 **같은 객체**를 가리키므로, 내부를 고치면 바깥에서도 변경이 보입니다.

즉 "변수를 다른 걸로 바꾸는 것"은 밖에 영향이 없고, "가리키는 객체를 고치는 것"만 영향이 있습니다.

##### 추가 학습 자료

- [ZeroCho의 JS 중급 강좌 12-1. call by value, call by reference, call by sharing](https://www.youtube.com/watch?v=-w-oJp6OVd4)
- [[think0wise.tistory] 자바스크립트 - Call by value / Call by reference / Call by sharing](https://think0wise.tistory.com/65)

#### 불변성(Immutability)이란 무엇인가요? {#fe-89 .q}

불변성은 **한 번 만든 데이터를 직접 고치지 않고, 바꿀 일이 있으면 새 데이터를 만들어 쓰는 것**을 말합니다.

- 원시값은 원래 불변이지만, **객체·배열은 기본적으로 가변**이라 의식적으로 지켜야 합니다.
- **스프레드 문법**, `map`/`filter`/`concat`처럼 새 배열을 돌려주는 메서드, `structuredClone` 등을 활용합니다.
- `Object.freeze()`로 수정을 막을 수 있지만 **얕게만** 적용됩니다. 깊은 구조는 Immer 같은 도구가 편합니다.

```js
const todo = { id: 1, done: false, tags: ['work'] };

const toggled = { ...todo, done: true };                   // 새 객체
const tagged  = { ...todo, tags: [...todo.tags, 'urgent'] }; // 중첩도 새로
```

**새 객체를 계속 만들면 손해 아닌가?** 메모리·복사 비용이 조금 늘지만 대부분 무시할 만하고, 얻는 이점이 더 큽니다.

- **변경 추적이 쉬움**: 데이터가 언제 바뀌었는지 참조 비교(`prev !== next`)만으로 알 수 있어 React 리렌더링, 메모이제이션에 유리합니다.
- **예측 가능성**: 다른 곳에서 몰래 바뀌는 사이드 이펙트가 줄어 디버깅이 쉬워집니다.
- **구조적 공유**: 바뀌지 않은 부분은 기존 참조를 재사용하므로 실제 복사량도 크지 않습니다.

##### 추가 학습 자료

- [[10분 테코톡] 소피아의 데이터타입과 불변성](https://www.youtube.com/watch?v=hM8s3ZaycGk)
- [[evan-moon] 변하지 않는 상태를 유지하는 방법, 불변성(Immutable)](https://evan-moon.github.io/2020/01/05/what-is-immutable/)

### 함수와 this {#js-functions}

#### 자바스크립트 함수에 대해서 아는대로 설명해주세요 {#fe-15 .q}

자바스크립트 함수의 가장 큰 특징은 **일급 객체**라는 점이고, 여기서 고차 함수·클로저 같은 특성이 자연스럽게 따라옵니다.

- **일급 객체**: 함수를 변수에 담고, 인자로 넘기고, 반환값으로 돌려줄 수 있습니다. 프로퍼티를 가질 수 있는 객체이기도 합니다.
- **고차 함수**: 함수를 받거나 반환하는 함수입니다. `map`, `filter`, 이벤트 핸들러 등록 등이 대표적입니다.
- **클로저**: 함수가 자신이 정의된 렉시컬 환경을 기억해, 바깥 함수가 끝난 뒤에도 그 변수에 접근합니다.
- **정의 방식에 따른 호이스팅 차이**: 함수 선언문은 통째로 끌어올려져 선언 전에 호출할 수 있지만, 함수 표현식은 변수 규칙을 따릅니다.
- **익명 함수 / 즉시 실행 함수**: 이름 없이 값으로 만들어 바로 넘기거나 실행할 수 있습니다.
- **화살표 함수**: 문법이 짧고, 자신만의 `this`·`arguments`가 없어 바깥의 `this`를 그대로 씁니다. 생성자로 쓸 수 없습니다.
- **유연한 인자**: 선언된 개수와 다르게 호출해도 에러가 나지 않고, 기본값·나머지 매개변수를 지원합니다.

```js
const makeCounter = () => {
  let count = 0;                 // 클로저로 보존
  return () => ++count;          // 함수를 반환 (일급 객체, 고차 함수)
};
const next = makeCounter();
[1, 2].forEach(() => next());    // 함수를 인자로 전달
next(); // 3
```

#### 함수 선언식과 함수 표현식의 차이점에 대해서 설명해주세요 {#fe-37 .q}

둘 다 함수를 만드는 방법이지만, 핵심 차이는 **호이스팅 동작**입니다. 선언문은 함수 전체가 미리 준비되고, 표현식은 **변수에 값이 대입된 뒤에야** 쓸 수 있습니다.

- **함수 선언문** `function foo() {}`: 실행 전에 함수 객체까지 만들어 두므로 **선언 위치보다 위에서 호출**해도 동작합니다.
- **함수 표현식** `const foo = function () {}`: 변수만 호이스팅되고 함수는 대입 시점에 생깁니다. `var`라면 호출 시 `TypeError`(undefined는 함수가 아님), `let`/`const`라면 TDZ 때문에 `ReferenceError`가 납니다.
- 표현식은 값이므로 **조건부로 함수를 정하거나**, 콜백으로 바로 넘기는 상황에 자연스럽습니다.
- 표현식을 쓰면 "정의한 다음 사용"하는 순서가 강제되어 흐름을 읽기 쉽다는 이유로 선호하기도 합니다.

```js
greet();               // OK
function greet() { console.log('hi'); }

sayBye();              // ReferenceError (TDZ)
const sayBye = () => console.log('bye');
```

#### 상황에 따라 this 바인딩이 어떻게 이뤄지는지 설명해주세요 {#fe-77 .q}

`this`는 함수가 **어디에 정의됐는지가 아니라 어떻게 호출됐는지**에 따라 정해집니다. (화살표 함수만 예외로, 정의된 위치의 `this`를 씁니다.)

- **일반 함수 호출** `fn()`: 전역 객체(`window`/`globalThis`)를 가리키고, **strict mode에서는 `undefined`** 입니다.
- **메서드 호출** `obj.fn()`: 점 앞의 객체 `obj`가 됩니다. 메서드를 변수에 꺼내 호출하면 이 연결이 끊깁니다.
- **생성자 호출** `new Fn()` / 클래스: 새로 만들어지는 인스턴스입니다.
- **명시적 바인딩**: `call`·`apply`는 지정한 `this`로 즉시 호출하고, `bind`는 `this`가 고정된 새 함수를 돌려줍니다.
- **화살표 함수**: 자기 `this`가 없어 **감싸는 스코프의 `this`를 그대로** 씁니다. 그래서 객체 리터럴의 메서드로 쓰면 기대와 다르게 동작합니다.
- **DOM 이벤트 핸들러**: 일반 함수로 등록하면 `currentTarget`, 즉 리스너가 붙은 요소가 `this`입니다.

```js
const timer = {
  sec: 0,
  start() {
    setInterval(() => this.sec++, 1000); // 화살표 함수라 this === timer
  },
};

const start = timer.start;
start(); // 메서드 호출이 아니므로 this는 timer가 아님
```

우선순위는 대략 **`new` > 명시적 바인딩 > 메서드 호출 > 기본 바인딩** 순입니다.

##### 추가 학습 자료

- [[MDN] this](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Operators/this)
- [[F-Lab] 자바스크립트의 this 바인딩 이해하기](https://f-lab.kr/insight/understanding-javascript-this-binding-20240525?gad_source=1&gad_source=1&gclid=Cj0KCQiAs5i8BhDmARIsAGE4xHzjUu8bXibmJP8ra6xF91QgcM3IPXCW86355_GB86m7BAwmTFoQCwUaAqWoEALw_wcB)

### 실행 컨텍스트와 스코프 {#execution-context-scope}

#### 실행 컨텍스트란 무엇인가요? {#execution-context .q}

코드가 실행되는 데 필요한 정보(변수, 함수 선언, `this`, 바깥 스코프 참조)를 담아 두는 환경입니다.
전역 코드가 시작될 때 전역 실행 컨텍스트가, 함수가 호출될 때마다 함수 실행 컨텍스트가 만들어져 **콜 스택**에 쌓이고, 실행이 끝나면 빠집니다.

##### 추가 학습 자료

- [[10분 테코톡] 하루의 실행 컨텍스트](https://www.youtube.com/watch?v=EWfujNzSUmw)

#### 호이스팅이란 무엇인가요? {#hoisting .q}

코드를 실행하기 전에 선언을 먼저 등록하기 때문에, 선언이 스코프 맨 위로 끌어올려진 것처럼 보이는 현상입니다.

- `var`는 선언과 함께 `undefined`로 초기화되어, 선언 전에 읽으면 `undefined`가 나옵니다.
- `let`·`const`도 등록은 되지만 초기화 전까지 <strong>TDZ(일시적 사각지대)</strong>에 있어, 선언 전에 읽으면 `ReferenceError`가 납니다.
- 함수 선언문은 함수 전체가 등록되어 선언 전에도 호출할 수 있습니다.

```js
console.log(a) // undefined
console.log(b) // ReferenceError
var a = 1
let b = 2
```

##### 추가 학습 자료

- [[코딩앙마] 자바스크립트 중급 강좌 #1 - 변수, 호이스팅, TDZ(Temporal Dead Zone)](https://www.youtube.com/watch?v=ocGc-AmWSnQ)
- [[F-Lab] 자바스크립트의 호이스팅(Hoisting) 이해하기](https://f-lab.kr/insight/understanding-javascript-hoisting)

#### 자바스크립트에서 어떻게 호이스팅이 가능한지에 대해서 설명해주세요 {#fe-22 .q}

엔진이 코드를 위에서부터 바로 실행하지 않고, **먼저 선언을 훑어 등록한 뒤 실행**하기 때문입니다. 코드가 실제로 끌어올려지는 게 아니라, 실행 컨텍스트를 만들 때 선언이 미리 기록되는 것입니다.

- **생성 단계**: 실행 컨텍스트가 만들어질 때 해당 스코프의 `var`, `let`, `const`, 함수 선언, 클래스 선언을 찾아 **렉시컬 환경(환경 레코드)에 식별자를 등록**합니다.
- **실행 단계**: 코드를 한 줄씩 실행하며 실제 값을 대입하고 함수를 호출합니다.

등록 방식이 선언 종류마다 달라서 결과도 다릅니다.

- **`var`**: 등록과 동시에 `undefined`로 초기화되어, 선언 전에 읽으면 `undefined`가 나옵니다.
- **함수 선언문**: 함수 객체까지 미리 만들어 두어 선언 전에 호출할 수 있습니다.
- **`let`/`const`/`class`**: 등록은 되지만 초기화는 선언문에 도달해야 이뤄집니다. 그 전 구간이 **TDZ**라서 접근하면 `ReferenceError`가 납니다.

```js
console.log(a); // undefined  (등록 + undefined 초기화)
console.log(b); // ReferenceError (등록됐지만 TDZ)
var a = 1;
let b = 2;
```

#### 클로저란 무엇이고 어디에 쓰나요? {#closure .q}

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

::: tip 꼬리 질문
- 반복문 안에서 `var`로 만든 클로저가 모두 같은 값을 출력하는 이유는?
- 클로저가 메모리 누수를 일으킬 수 있는 경우는?
:::

##### 추가 학습 자료

- [[얄팍한 코딩사전] 클로저(Closure) - 죽은 함수의 망령](https://www.youtube.com/watch?v=WbVVKY9CDP0)

### 객체와 프로토타입 {#js-object-prototype}

#### 자바스크립트에서 생성자 함수가 무엇인지, class 문법은 왜 도입되었는지 설명해주세요 {#fe-121 .q}

생성자 함수는 **`new`와 함께 호출해 같은 형태의 객체를 찍어 내는 일반 함수**입니다. `new`로 호출하면 빈 객체가 만들어져 `this`에 연결되고, 프로토타입이 `Fn.prototype`으로 설정된 뒤 그 객체가 반환됩니다.

```js
function User(name) {
  this.name = name;
}
User.prototype.hello = function () {
  return `hi, ${this.name}`;
};
const u = new User('rang');
```

**class 문법이 도입된 이유**

- **가독성**: 생성자와 프로토타입 메서드를 따로 적어야 했고, 상속은 `prototype`과 `constructor`를 손으로 연결해야 해서 번거롭고 실수가 잦았습니다.
- **오용 방지**: 생성자 함수는 `new` 없이 호출해도 에러 없이 실행되어 `this`가 엉뚱한 곳을 가리킬 수 있습니다. 클래스는 `new` 없이 호출하면 **에러**를 냅니다.
- **풍부한 기능**: `extends`/`super`로 상속이 간결해지고, `static`, getter/setter, `#private` 필드 등을 지원합니다.
- 클래스 본문은 **자동으로 strict mode**이고, 클래스 선언은 TDZ가 적용됩니다.

```js
class Admin extends User {
  hello() { return `[admin] ${super.hello()}`; }
}
```

내부적으로는 여전히 **프로토타입 기반**이라 문법적 설탕이라는 평가도 있지만, 위처럼 동작상의 차이도 분명히 있습니다.

##### 추가 학습 자료

- [[javascript.info] new 연산자와 생성자 함수](https://ko.javascript.info/constructor-new)
- [[RoyJung] ES6 Class는 단지 prototype 상속의 문법설탕일 뿐인가?](https://roy-jung.github.io/161007_is-class-only-a-syntactic-sugar/)

#### 프로토타입 상속의 동작 방식에 대해 설명해주세요 {#fe-65 .q}

프로토타입은 **객체가 다른 객체의 프로퍼티와 메서드를 물려받기 위한 연결 고리**입니다. 모든 객체는 숨겨진 `[[Prototype]]` 슬롯에 다른 객체(또는 `null`)를 가리키고 있습니다.

- **프로토타입 체인**: 프로퍼티를 읽을 때 자기 자신에 없으면 `[[Prototype]]`을 따라 위로 올라가며 찾고, `null`에 닿으면 `undefined`를 반환합니다.
- **연결 방법**: `Object.create(proto)`, 생성자 함수/클래스의 `prototype`(`new`로 만든 인스턴스에 연결), `Object.setPrototypeOf` 등이 있습니다.
- **메모리 효율**: 메서드를 인스턴스마다 복사하지 않고 프로토타입 한 곳에 두고 공유합니다.
- **쓰기는 체인을 타지 않음**: 값을 할당하면 프로토타입이 아니라 해당 객체에 새 프로퍼티가 생깁니다(섀도잉).
- `prototype`(함수가 가진 프로퍼티)과 `[[Prototype]]`(객체의 내부 링크, `Object.getPrototypeOf`로 조회)은 서로 다른 개념입니다.

```js
const animal = { speak() { return `${this.name} makes a sound`; } };
const cat = Object.create(animal);
cat.name = 'Nabi';

cat.speak();                               // animal에서 찾아 실행
Object.getPrototypeOf(cat) === animal;     // true
// cat → animal → Object.prototype → null
```

##### 추가 학습 자료

- [[코딩애플] 이거보고 prototype 이해 못하면 강의접음](https://www.youtube.com/watch?v=wUgmzvExL_E)
- [[javascript.info] 프로토타입 상속](https://ko.javascript.info/prototype-inheritance)
- [[임성묵님 블로그] 자바스크립트는 왜 프로토타입을 선택했을까](https://medium.com/@limsungmook/%EC%9E%90%EB%B0%94%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8%EB%8A%94-%EC%99%9C-%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85%EC%9D%84-%EC%84%A0%ED%83%9D%ED%96%88%EC%9D%84%EA%B9%8C-997f985adb42)

#### 자바스크립트 클래스의 접근제어자에 대해 설명해주세요 {#fe-55 .q}

접근제어자는 **클래스 멤버를 어디까지 노출할지 정해 캡슐화**하는 장치입니다. 자바스크립트는 **public과 `#` private만 언어 차원에서 지원**하고, protected는 없습니다.

- **public**: 아무것도 붙이지 않은 기본값으로, 어디서든 접근할 수 있습니다.
- **private (`#name`)**: 클래스 본문 안에서만 접근 가능하며, 바깥이나 **하위 클래스에서도 접근할 수 없습니다**. 런타임에 실제로 막힙니다.
- **protected**: 문법이 없어 `_name`처럼 밑줄을 붙여 "내부/하위 클래스용"이라는 **관례**로만 표시합니다. 강제력은 없습니다.

**TypeScript와의 차이**

- `public`, `private`, `protected` 키워드를 제공해 **컴파일 단계에서** 접근을 검사합니다. 다만 TS의 `private`은 JS로 변환되면 일반 프로퍼티가 되므로, 런타임 보호가 필요하면 `#`을 씁니다.
- **파라미터 프로퍼티**: 생성자 매개변수에 제어자를 붙이면 필드 선언과 대입을 한 번에 해 줍니다.

```ts
class Account {
  #pin = '0000';                            // JS 런타임 private
  constructor(public owner: string, protected balance: number) {}
}
class Savings extends Account {
  addInterest() { this.balance *= 1.01; }   // protected는 하위 클래스에서 OK
}
```

##### 추가 학습 자료

- [[타입스크립트 공식 문서] Member Visibility](https://www.typescriptlang.org/docs/handbook/2/classes.html#member-visibility)
- [[타입스크립트 공식 문서] Parameter Properties](https://www.typescriptlang.org/docs/handbook/2/classes.html#parameter-properties)

### 배열과 ES6+ {#js-es6}

#### 자바스크립트 배열에 대해서 설명해주세요 {#fe-14 .q}

자바스크립트 배열은 **0부터 시작하는 인덱스로 값에 접근하는, 길이가 자유롭게 변하는 특수한 객체**입니다. C나 Java의 고정 크기·단일 타입 배열과는 성격이 다릅니다.

- **객체 기반**: `typeof []`는 `'object'`이고, 인덱스는 사실 문자열 키입니다. 여기에 자동 갱신되는 `length`가 붙어 있습니다.
- **다양한 타입 혼합**: 숫자, 문자열, 객체 등을 한 배열에 섞어 담을 수 있습니다.
- **동적 크기**: 크기를 미리 정하지 않고 `push`, `pop`, `splice` 등으로 늘리고 줄입니다.
- **희소 배열**: 범위를 넘어 대입하면 중간이 비어 있는 칸(hole)이 생기고 `length`는 마지막 인덱스 + 1이 됩니다.
- **`length` 직접 수정**: 값을 줄이면 뒤쪽 요소가 잘려 나갑니다.
- **엔진 최적화**: V8 같은 엔진은 요소가 촘촘하고 타입이 비슷하면 내부적으로 **연속 메모리**에 저장해 빠르게 처리하고, 구멍이 많거나 크게 흩어지면 **해시 테이블(딕셔너리) 방식**으로 바꿉니다. 그래서 희소 배열이나 타입 섞기는 성능에 불리할 수 있습니다.

```js
const list = ['a', 1];
list[4] = true;
console.log(list.length); // 5
console.log(list);        // ['a', 1, <2 empty items>, true]
list.length = 1;          // ['a']
```

##### 추가 학습 자료

- [[MDN] Array](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [[JAVASCRIPT.INFO] 배열](https://ko.javascript.info/array)

#### ES6에 대해서 아는 대로 설명해 주세요 {#fe-36 .q}

ES6(ECMAScript 2015)는 **2015년에 나온 자바스크립트 표준의 대규모 개정판**으로, 오늘날 쓰는 모던 자바스크립트 문법의 기반이 된 버전입니다. 이후로는 매년 작은 단위로 개정되고 있습니다.

**주요 추가 기능**

- **`let` / `const`**: 블록 스코프 변수 선언. TDZ가 있어 선언 전 접근 시 에러가 납니다.
- **화살표 함수**: 짧은 문법, 렉시컬 `this`.
- **class**: 생성자·상속·정적 메서드를 위한 문법.
- **템플릿 리터럴**: 백틱으로 문자열 보간과 여러 줄 문자열 지원.
- **구조 분해 할당, 스프레드/나머지 문법, 기본 매개변수**.
- **Promise**: 비동기 처리를 체이닝으로 표현.
- **모듈(`import`/`export`)**: 언어 표준 모듈 시스템.
- 그 밖에 `Map`/`Set`, `Symbol`, 이터레이터·`for...of`, 제너레이터 등.

**ES6 이전 문법도 알아야 할까?** 그렇다고 생각합니다.

- 오래된 코드베이스나 라이브러리에는 `var`, 프로토타입 상속, 콜백 패턴이 여전히 많습니다.
- Babel 같은 트랜스파일 결과물이나 폴리필을 읽고 디버깅하려면 이전 방식을 이해해야 합니다.
- `class`가 결국 프로토타입 위에서 동작하는 것처럼, 새 문법을 깊이 이해하는 데도 바탕이 됩니다.

##### 추가 학습 자료

- [[w3schools] ES6 추가된 기능](https://www.w3schools.com/js/js_es6.asp)
- [[Dabel Tech Blog] ES6 이후의 변경점 총 정리](https://dabletech.oopy.io/bddc4a6e-1d91-4b62-b426-d5f01debc968)

#### 이터러블 프로토콜에 대해 설명해주세요 {#fe-135 .q}

이터러블 프로토콜은 **"이 객체는 순서대로 하나씩 꺼낼 수 있다"는 것을 약속하는 규칙**입니다. 이 규칙을 지키면 자료구조가 달라도 `for...of`, 스프레드, 구조 분해 등 **같은 문법으로 순회**할 수 있습니다.

- **이터러블(iterable)**: `Symbol.iterator` 키에 메서드를 가지고 있고, 그 메서드가 **이터레이터를 반환**하는 객체입니다. 배열, 문자열, `Map`, `Set`, `arguments`, NodeList 등이 해당합니다.
- **이터레이터(iterator)**: `next()` 메서드를 가지고, 호출할 때마다 `{ value, done }` 형태의 결과를 돌려주는 객체입니다.
- 즉 이터러블은 "순회 가능한 대상", 이터레이터는 "현재 위치를 기억하며 실제로 값을 꺼내는 커서"입니다.
- 일반 객체 리터럴은 이터러블이 아니어서 `for...of`에 바로 쓸 수 없습니다.

```js
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let cur = this.from;
    const last = this.to;
    return {
      next: () => (cur <= last ? { value: cur++, done: false } : { value: undefined, done: true }),
    };
  },
};

console.log([...range]); // [1, 2, 3]
```

##### 추가 학습 자료

- [[MDN] 이터러블 프로토콜](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Iteration_protocols#%EC%88%9C%ED%9A%8C_%EA%B0%80%EB%8A%A5_%ED%94%84%EB%A1%9C%ED%86%A0%EC%BD%9C)
- [[Inpa Dev] 이터러블 & 이터레이터 - 완벽 이해](https://inpa.tistory.com/entry/JS-%F0%9F%93%9A-%EC%9D%B4%ED%84%B0%EB%9F%AC%EB%B8%94-%EC%9D%B4%ED%84%B0%EB%A0%88%EC%9D%B4%ED%84%B0-%F0%9F%92%AF%EC%99%84%EB%B2%BD-%EC%9D%B4%ED%95%B4)

#### 제네레이터에 대해 설명해주세요 {#fe-136 .q}

제너레이터는 **실행을 중간에 멈췄다가 나중에 이어서 실행할 수 있는 함수**입니다. `function*`으로 정의하고, `yield`를 만날 때마다 값을 내보내며 일시 정지합니다.

- 호출해도 본문이 바로 실행되지 않고 **제너레이터 객체**를 반환합니다.
- `next()`를 부를 때마다 다음 `yield`까지 실행하고 `{ value, done }`을 돌려줍니다. `next(값)`으로 멈춘 지점에 값을 넣어 줄 수도 있습니다.
- 반환된 객체는 `next()`를 가진 **이터레이터이면서**, `Symbol.iterator`가 자기 자신을 반환하는 **이터러블**이기도 해서 `for...of`에 바로 쓸 수 있습니다.
- **활용**: 필요할 때만 값을 만드는 **지연 평가**(무한 수열, 대용량 데이터 처리), 커스텀 이터러블을 간단히 구현, redux-saga처럼 비동기 흐름 제어 등에 쓰입니다.

```js
function* idMaker() {
  let id = 1;
  while (true) yield id++;   // 무한 루프지만 요청할 때만 진행
}

const ids = idMaker();
ids.next().value; // 1
ids.next().value; // 2

function* take(iter, n) {
  for (const v of iter) {
    if (n-- <= 0) return;
    yield v;
  }
}
[...take(idMaker(), 3)]; // [1, 2, 3]
```

##### 추가 학습 자료

- [[javascript.info] 제네레이터](https://ko.javascript.info/generators)
- [[흑묘테크] JS : Iterator, Generator, Lazy-Evaluation](https://www.youtube.com/watch?v=AlrxmVIYxKA)

### 비동기와 이벤트 루프 {#js-async}

#### 자바스크립트는 싱글 스레드 언어인데, 어떻게 동시에 여러 작업들을 수행하나요? {#fe-30 .q}

자바스크립트 엔진 자체는 **콜 스택이 하나인 싱글 스레드**지만, 오래 걸리는 일은 **런타임 환경(브라우저의 Web API, Node.js의 libuv)에 맡기고** 결과만 나중에 받아 처리하기 때문에 비동기가 가능합니다.

- **위임**: `setTimeout`, `fetch`, 파일 I/O 같은 작업을 만나면 엔진은 이를 환경에 넘기고 바로 다음 코드를 실행합니다. 실제 대기·네트워크 처리는 환경의 다른 스레드가 담당합니다.
- **큐 대기**: 작업이 끝나면 등록해 둔 콜백이 **태스크 큐**에 들어갑니다.
- **이벤트 루프**: 콜 스택이 비면 큐에서 콜백을 꺼내 스택에 올려 실행합니다.

**태스크 큐의 종류**

- **매크로태스크 큐**: `setTimeout`, `setInterval`, I/O, UI 이벤트 콜백 등. 한 번의 루프에서 **하나씩** 꺼냅니다.
- **마이크로태스크 큐**: `Promise.then/catch/finally`, `await` 이후 코드, `queueMicrotask`, `MutationObserver` 등. 현재 작업이 끝날 때마다 **큐가 빌 때까지 전부** 처리하므로 매크로태스크보다 먼저 실행됩니다.

```js
setTimeout(() => console.log('macro'), 0);
Promise.resolve().then(() => console.log('micro'));
console.log('sync');
// sync → micro → macro
```

##### 추가 학습 자료

- [jewoo.song - [Javascript] 자바스크립트의 호출 스택과 이벤트 루프](https://iamsjy17.github.io/javascript/2019/07/20/how-to-works-js.html)

#### 이벤트 루프에 대해서 설명해주세요 {#fe-5 .q}

이벤트 루프는 **콜 스택이 비었는지 계속 확인하다가, 대기 중인 비동기 콜백을 꺼내 실행시키는 조율자**입니다. 싱글 스레드인 자바스크립트가 멈추지 않고 비동기 작업을 처리할 수 있는 이유입니다.

- **콜 스택**: 지금 실행 중인 함수들이 쌓이는 곳입니다.
- **Web API / 런타임**: 타이머, 네트워크 요청 등을 엔진 밖에서 처리합니다.
- **태스크 큐**: 완료된 작업의 콜백이 실행을 기다리는 곳입니다.
- **한 바퀴의 흐름**: 매크로태스크 하나 실행 → 마이크로태스크 큐를 모두 비움 → (필요하면) 렌더링 → 다음 매크로태스크.

그래서 `setTimeout(fn, 0)`도 즉시 실행되지 않습니다. 타이머가 끝나 큐에 들어가더라도 **현재 동기 코드와 마이크로태스크가 모두 끝난 뒤**에야 실행됩니다.

**태스크 큐의 종류**

- **매크로태스크 큐**: `setTimeout`, `setInterval`, I/O, 사용자 이벤트 등. 한 번에 하나씩 처리합니다.
- **마이크로태스크 큐**: `Promise.then`, `queueMicrotask`, `MutationObserver` 등. **우선순위가 더 높아** 매크로태스크보다 먼저, 비워질 때까지 처리됩니다. 마이크로태스크를 무한히 추가하면 렌더링이 막힐 수 있습니다.

```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
// 1 → 4 → 3 → 2
```

#### 자바스크립트 Promise에 대해서 아는 대로 설명해주세요 {#fe-35 .q}

Promise는 **아직 끝나지 않은 비동기 작업의 결과를 나중에 받기로 약속하는 객체**입니다. 콜백을 중첩하던 방식(콜백 지옥)을 체이닝으로 평평하게 만들어 흐름과 에러 처리를 읽기 쉽게 해 줍니다.

- **상태**: `pending`(대기) → `fulfilled`(성공) 또는 `rejected`(실패). 한 번 정해진(settled) 상태는 다시 바뀌지 않습니다.
- **생성**: executor 함수가 받는 `resolve`로 성공 값을, `reject`로 실패 이유를 전달합니다.
- **소비**: `then`으로 결과를, `catch`로 에러를, `finally`로 공통 정리 작업을 처리합니다. `then`은 새 Promise를 반환해 **체이닝**이 가능합니다.
- **조합**: `Promise.all`(모두 성공), `allSettled`(결과 모두 수집), `race`(가장 먼저 끝난 것), `any`(가장 먼저 성공한 것).

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

wait(500)
  .then(() => fetch('/api/me'))
  .then((res) => res.json())
  .catch((err) => console.error(err))
  .finally(() => console.log('done'));
```

**단점**

- `then`이 길게 이어지면 여전히 읽기 어렵고, 중간 결과를 여러 단계에서 써야 할 때 변수 공유가 번거롭습니다. → `async/await`로 개선합니다.
- 하나의 `catch`가 체인 전체 에러를 받기 때문에 **어느 단계에서 실패했는지 구분**하려면 코드가 복잡해집니다.
- 한 번 시작하면 **취소할 수 없어** `AbortController` 같은 별도 수단이 필요합니다.

#### Promise의 resolve()와 fulfilled에 대해서 설명해주세요 {#fe-38 .q}

`resolve()`는 Promise를 **결정짓기 위해 호출하는 함수(행위)** 이고, `fulfilled`는 그 결과로 도달하는 **상태**입니다.

- **resolve()**: executor에 전달되는 함수로, 비동기 작업이 끝났을 때 결과 값을 넘기며 호출합니다.
- **fulfilled**: Promise가 성공적으로 값을 갖게 된 상태로, 이때 `then`의 성공 콜백이 실행됩니다.
- 일반 값으로 `resolve(값)`을 호출하면 곧바로 `fulfilled`가 됩니다.
- 단, **둘이 항상 같은 것은 아닙니다.** `resolve()`에 다른 Promise(thenable)를 넘기면 그 Promise의 결과를 **따라가게** 되므로, 넘긴 Promise가 실패하면 최종 상태는 `rejected`가 됩니다. 그래서 명세는 "resolved"와 "fulfilled"를 구분합니다.
- `resolve`/`reject`는 처음 호출된 것만 효력이 있고, 이후 호출은 무시됩니다.

```js
const failed = Promise.reject(new Error('fail'));

new Promise((resolve) => resolve(failed))
  .then(() => console.log('fulfilled'))
  .catch((e) => console.log('rejected:', e.message)); // rejected: fail
```

정리하면 실패는 보통 `reject()`로 표현하지만, `resolve()`를 호출했다고 해서 반드시 성공 상태가 되는 것은 아닙니다.

#### setTimeout과 Promise가 섞인 코드의 출력 순서를 설명해주세요 {#fe-102 .q}

핵심 규칙은 **동기 코드 → 마이크로태스크 전부 → 매크로태스크 하나 → 다시 마이크로태스크 전부 → ...** 순서입니다. 직접 만든 예제로 확인해 보겠습니다.

```js
console.log('A');

setTimeout(() => {
  console.log('B');
  Promise.resolve().then(() => console.log('C'));
}, 0);

setTimeout(() => console.log('D'), 0);

Promise.resolve().then(() => {
  console.log('E');
  setTimeout(() => console.log('F'), 0);
});

queueMicrotask(() => console.log('G'));

console.log('H');
```

**결과:** `A → H → E → G → B → C → D → F`

- **동기 코드**: `A`, `H`가 먼저 출력됩니다. 이 과정에서 타이머 B·D는 매크로태스크 큐에, E·G 콜백은 마이크로태스크 큐에 등록됩니다.
- **마이크로태스크 비우기**: `E`가 출력되며 타이머 F가 매크로태스크 큐 맨 뒤에 추가되고, 이어서 `G`가 출력됩니다.
- **매크로태스크 B**: `B` 출력 후 C가 마이크로태스크로 등록됩니다. 매크로태스크 하나가 끝날 때마다 마이크로태스크를 먼저 비우므로 **D보다 `C`가 먼저** 나옵니다.
- **남은 매크로태스크**: 등록된 순서대로 `D`, `F`가 출력됩니다.

포인트는 "타이머 안에서 만든 Promise는 다음 타이머보다 먼저", "Promise 안에서 만든 타이머는 이미 대기 중인 타이머들 뒤로" 간다는 것입니다.

##### 추가 학습 자료

- [[10분 테코톡] 🍗 피터의 이벤트루프](https://www.youtube.com/watch?v=wcxWlyps4Vg)
- [[f-lab] 자바스크립트의 이벤트 루프: 동시성 관리 이해하기](https://f-lab.kr/insight/understanding-the-event-loop-in-javascript)

#### requestAnimationFrame에 대해서 설명해주세요 {#fe-90 .q}

`requestAnimationFrame(cb)`은 **브라우저가 다음 화면을 그리기 직전에 콜백을 한 번 실행해 달라고 예약하는 API**입니다. 애니메이션을 디스플레이 주사율에 맞춰 부드럽게 갱신하려고 씁니다.

- **렌더링 타이밍과 동기화**: 스타일 계산·레이아웃·페인트 직전에 실행되어, 프레임마다 정확히 한 번 상태를 갱신할 수 있습니다.
- **`setTimeout`/`setInterval`과의 차이**: 타이머는 주사율과 무관하게 돌아서 한 프레임에 여러 번 실행되거나 프레임을 건너뛰어 **끊김(jank)** 이 생길 수 있습니다. rAF는 이런 어긋남이 없습니다.
- **주사율 자동 대응**: 60Hz, 120Hz, 144Hz 등 화면에 맞게 호출 간격이 조절됩니다. 그래서 이동량은 콜백 인자로 받는 **timestamp 기반**으로 계산하는 것이 좋습니다.
- **리소스 절약**: 백그라운드 탭이나 보이지 않는 iframe에서는 호출이 멈춰 배터리와 CPU를 아낍니다.
- **별도 관리**: 콜백은 매크로/마이크로태스크 큐가 아니라 **애니메이션 프레임 콜백 목록**에 따로 보관되었다가 렌더링 단계에서 실행됩니다.

```js
const box = document.querySelector('.box');
let start;

function step(time) {
  start ??= time;
  const progress = Math.min((time - start) / 1000, 1); // 1초 동안
  box.style.transform = `translateX(${progress * 300}px)`;
  if (progress < 1) requestAnimationFrame(step);
}
requestAnimationFrame(step);
```

`cancelAnimationFrame(id)`로 예약을 취소할 수 있습니다.

##### 추가 학습 자료

- [[Inpa Dev] 웹 애니메이션 최적화 requestAnimationFrame 가이드](https://inpa.tistory.com/entry/%F0%9F%8C%90-requestAnimationFrame-%EA%B0%80%EC%9D%B4%EB%93%9C)
- [[HTML Standard] Animation Frames](https://html.spec.whatwg.org/multipage/imagebitmap-and-animations.html#list-of-animation-frame-callbacks)
- [[stackoverflow] Which queue is associated with requestAnimationFrame?](https://stackoverflow.com/questions/77008112/which-queue-is-associated-with-requestanimationframe)

### 함수 활용 패턴 {#js-patterns}

#### 디바운스와 쓰로틀에 대해서 각각 설명해주세요 {#fe-20 .q}

둘 다 **짧은 시간에 쏟아지는 이벤트의 처리 횟수를 줄이는 기법**입니다. 디바운스는 "잠잠해진 뒤 한 번", 쓰로틀은 "정해진 간격마다 최대 한 번" 실행합니다.

- **디바운스(debounce)**: 이벤트가 올 때마다 타이머를 다시 시작하고, **마지막 이벤트 후 일정 시간 동안 추가 이벤트가 없으면** 실행합니다.
  - 예: 검색어 자동완성, 입력 유효성 검사, 창 크기 조절이 끝난 뒤 레이아웃 재계산
- **쓰로틀(throttle)**: 이벤트가 계속 와도 **일정 주기당 한 번만** 실행합니다.
  - 예: 스크롤 위치 추적, 드래그, 버튼 연타 방지

```js
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, interval) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn(...args);
    }
  };
}
```

**무한 스크롤에는?** **쓰로틀**이 더 적합합니다. 스크롤은 계속 이어지는 동작이라 디바운스를 쓰면 사용자가 스크롤을 멈출 때까지 다음 데이터 요청이 늦어집니다. 쓰로틀은 스크롤 중에도 주기적으로 하단 도달 여부를 확인해 바로 불러올 수 있습니다. (요즘은 스크롤 이벤트 대신 `IntersectionObserver`를 쓰는 방법도 많이 씁니다.)

##### 추가 학습 자료

- [[zerocho] 쓰로틀링과 디바운싱](https://www.zerocho.com/category/JavaScript/post/59a8e9cb15ac0000182794fa)

#### 커링(currying)이란 무엇인지 설명하고, 활용 예시를 들어줄 수 있나요? {#fe-129 .q}

커링은 **여러 인자를 한 번에 받는 함수를, 인자를 하나씩 받는 함수들의 연쇄로 바꾸는 기법**입니다. `f(a, b, c)`를 `f(a)(b)(c)` 형태로 호출하게 만듭니다.

```js
const discount = (rate) => (price) => price * (1 - rate);

const memberPrice = discount(0.1);   // 일부 인자를 미리 고정
const vipPrice = discount(0.3);

[10000, 20000].map(memberPrice);     // [9000, 18000]
```

**장점**

- **부분 적용과 재사용**: 자주 쓰는 인자를 고정한 특화 함수를 쉽게 만들 수 있습니다.
- **함수 합성에 유리**: 인자가 하나인 함수가 되므로 `pipe`/`compose`나 `map`, `filter` 콜백에 그대로 끼워 넣기 좋습니다.
- **설정과 실행의 분리**: 앞 단계에서 설정 값을, 마지막 단계에서 실제 데이터를 받는 구조로 의도가 드러납니다.

**단점**

- 호출이 `a(1)(2)(3)`처럼 되어 익숙하지 않으면 **가독성이 떨어지고**, 디버깅 시 스택이 깊어집니다.
- 매 단계 클로저가 생겨 **약간의 성능·메모리 비용**이 있습니다.
- TypeScript에서 범용 `curry` 유틸의 **타입 정의가 복잡**해집니다.

##### 추가 학습 자료

- [JavaScript 커링(Currying) 이해하기: 6가지 실전 활용 사례](https://weezip.treefeely.com/post/learn-js-currying-with-6-examples)
- [[얄팍한 코딩사전] 커링 (Currying) - 세련된 함수형 코드 작성하기](https://www.youtube.com/watch?v=PRLWfdCFQTQ)

#### 함수형 프로그래밍에 대해 설명해주세요 {#fe-107 .q}

함수형 프로그래밍은 **부수 효과 없는 순수 함수를 조합해 프로그램을 만드는 패러다임**입니다. "어떻게 반복하고 바꿀지"보다 "**무엇을 얻고 싶은지**"를 선언적으로 표현하는 데 초점을 둡니다.

- **순수 함수**: 같은 입력에는 항상 같은 출력을 내고, 외부 상태를 읽거나 바꾸지 않습니다.
- **불변성**: 데이터를 직접 수정하지 않고 변경된 새 값을 만들어 반환합니다.
- **일급 함수와 고차 함수**: 함수를 값처럼 주고받으며 `map`, `filter`, `reduce` 등으로 로직을 조립합니다.
- **함수 합성·커링**: 작은 함수를 이어 붙여 큰 동작을 만듭니다.
- **부수 효과 격리**: 네트워크, DOM, 로깅처럼 피할 수 없는 부수 효과는 경계로 몰아넣습니다.

```js
// 명령형
const result = [];
for (const u of users) if (u.active) result.push(u.name);

// 함수형
const activeNames = users.filter((u) => u.active).map((u) => u.name);
```

**장점**

- **테스트가 쉬움**: 입력과 출력만 확인하면 되고 목(mock)이 거의 필요 없습니다.
- **예측 가능성과 유지보수성**: 상태가 몰래 바뀌지 않아 버그 원인을 추적하기 쉽고, 작은 함수 단위로 재사용됩니다.
- **동시성에 안전**: 공유 상태를 바꾸지 않으므로 병렬 처리 시 경쟁 상태 걱정이 줄어듭니다.

##### 추가 학습 자료

- [[toss tech] 함수형 프로그래밍, 프론트엔드 개발에 진짜 도움 될까? | EP.2 모닥불](https://toss.tech/article/firesidechat_frontend_2)
- [[jongminfire.dev] 함수형 프로그래밍이란?](https://jongminfire.dev/%ED%95%A8%EC%88%98%ED%98%95-%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%98%EB%B0%8D%EC%9D%B4%EB%9E%80)
- [marpple - FxJS](https://github.com/marpple/FxJS)

### 메모리 {#js-memory}

#### 자바스크립트의 메모리 관리에 대해서 아는대로 설명해주세요 {#fe-122 .q}

자바스크립트는 메모리를 **엔진이 자동으로 할당하고, 가비지 컬렉터(GC)가 자동으로 회수**합니다. C의 `malloc`/`free`처럼 개발자가 직접 관리하지 않습니다.

**할당**

- 값을 만들 때(변수 선언, 객체·배열·함수 생성 등) 엔진이 알아서 메모리를 잡습니다.
- 개념적으로 크기가 정해진 **원시값과 실행 컨텍스트 정보는 스택**, 크기가 가변적인 **객체는 힙**에 두고 변수에는 그 참조를 담는다고 설명합니다. (실제 배치는 엔진 최적화에 따라 다를 수 있습니다.)

**해제 (가비지 컬렉션)**

- 기준은 **도달 가능성(reachability)** 입니다. 전역 객체, 현재 콜 스택 등 루트에서 참조를 따라 닿을 수 없는 값은 쓰레기로 봅니다.
- **참조 카운팅**: 객체를 가리키는 참조 수를 세다가 0이 되면 해제합니다. 단순하지만 **순환 참조**는 영원히 0이 되지 않아 해제하지 못합니다.
- **Mark-and-Sweep**: 루트에서 출발해 닿는 객체를 표시(mark)하고, 표시되지 않은 객체를 청소(sweep)합니다. 서로만 참조하는 고립된 객체도 회수할 수 있어 **현대 엔진의 기본 방식**입니다.
- V8은 여기에 **세대별 수집**(금방 사라지는 객체가 많은 Young 영역은 자주, Old 영역은 가끔)과 점진적·병렬 수집을 더해 멈춤 시간을 줄입니다.

```js
let a = { name: 'A' };
let b = { name: 'B' };
a.peer = b;
b.peer = a;      // 순환 참조
a = b = null;    // 루트에서 닿지 않으므로 Mark-and-Sweep으로 회수됨
```

##### 추가 학습 자료

- [[MDN] JavaScript의 메모리 관리](https://developer.mozilla.org/ko/docs/Web/JavaScript/Guide/Memory_management)
- [[10분 테코톡] 코난의 자바스크립트 메모리 관리](https://www.youtube.com/watch?v=1BoJZqxFYfQ)

#### 자바스크립트에서 메모리 누수가 발생하는 상황들을 설명해주세요 {#fe-115 .q}

메모리 누수는 **더 이상 쓰지 않는 값인데도 어딘가에 참조가 남아 있어 GC가 회수하지 못하는 상황**입니다. 자주 나오는 원인은 다음과 같습니다.

- **해제하지 않은 이벤트 리스너**: `window`나 오래 사는 요소에 등록한 리스너가 컴포넌트·DOM을 계속 붙잡습니다. → `removeEventListener`, `AbortController`의 `signal`, React `useEffect` 정리 함수로 해제합니다.
- **정리하지 않은 타이머**: `setInterval`이 계속 돌면서 콜백이 참조하는 데이터를 유지합니다. → `clearInterval`/`clearTimeout`.
- **불필요하게 오래 사는 클로저**: 큰 데이터나 DOM을 캡처한 함수가 캐시·전역 등에 남아 있으면 함께 유지됩니다.
- **의도치 않은 전역 변수**: 선언 없이 대입하거나 전역에 데이터를 쌓으면 페이지가 살아 있는 동안 해제되지 않습니다. → strict mode, 모듈 스코프 사용.
- **분리된 DOM 참조**: 화면에서 제거한 요소를 JS 변수나 배열이 여전히 들고 있는 경우입니다.
- **무한히 커지는 캐시**: `Map`에 계속 쌓기만 하는 경우. 객체 키라면 `WeakMap`을 고려합니다.

```js
useEffect(() => {
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize); // 정리
}, []);
```

**모니터링 방법**: 크롬 DevTools **Memory 탭**에서 Heap snapshot을 여러 번 찍어 비교하거나, Allocation timeline으로 시간에 따른 할당을 봅니다. **Performance 탭**의 메모리 그래프가 계단식으로 계속 오르기만 하면 누수를 의심합니다.

##### 추가 학습 자료

- [[yceffort] 자바스크립트 메모리 누수와 해결 방법](https://yceffort.kr/2020/07/memory-leaks-in-javascript)
- [[10분 테코톡] 코난의 자바스크립트 메모리 관리](https://www.youtube.com/watch?v=1BoJZqxFYfQ)

### 모듈 {#js-modules}

#### CommonJS와 ES Module의 차이점에 대해서 설명해주세요 {#fe-17 .q}

둘 다 자바스크립트 모듈 시스템입니다. **CommonJS는 Node.js가 먼저 만든 런타임 방식**, **ES Module은 언어 표준으로 정해진 정적 방식**입니다.

- **문법**: CommonJS는 `require()` / `module.exports`, ESM은 `import` / `export`를 씁니다.
- **로딩 시점**: CommonJS는 코드 실행 중에 `require`를 만나면 **동기적으로** 읽어 옵니다. ESM은 실행 전에 의존성 그래프를 분석하고 **비동기적으로** 로드할 수 있어 브라우저에 적합합니다.
- **정적 분석**: `import`는 파일 최상위에만 올 수 있고 경로가 고정이라 빌드 도구가 미리 구조를 알 수 있습니다. 그래서 **트리 셰이킹**에 유리합니다. `require`는 조건문 안 등 어디서든 동적으로 호출할 수 있어 분석이 어렵습니다.
- **값 연결 방식**: CommonJS는 내보낸 값의 **복사본**을 받고, ESM은 원본과 연결된 **live binding**이라 원본 모듈에서 값이 바뀌면 반영됩니다.
- **기타**: ESM은 기본이 strict mode이고 top-level `await`를 지원하며, `__dirname` 대신 `import.meta`를 씁니다.
- **사용 환경**: Node.js는 오래 CommonJS가 기본이었지만 지금은 ESM도 정식 지원(`"type": "module"`, `.mjs`)하며, 브라우저·번들러 생태계와 맞추기 위해 ESM으로 옮겨 가는 추세입니다.

```js
// CommonJS
const { sum } = require('./math');
module.exports = { double: (n) => sum(n, n) };

// ES Module
import { sum } from './math.js';
export const double = (n) => sum(n, n);
```

##### 추가 학습 자료

- [[F-Lab] CommonJS와 ES Module의 차이점과 선택 기준](https://f-lab.kr/insight/commonjs-vs-esmodule-20240523?gad_source=1&gclid=Cj0KCQiAs5i8BhDmARIsAGE4xHw456mxRuIRHB_nInt-AwSkh_kP1qQULB2miyZ8AqenmZQQr8IwcmIaAnrIEALw_wcB)
- [[yceffort] commonjs란 무엇인가?](https://yceffort.kr/2023/05/what-is-commonjs)

### TypeScript {#typescript}

#### 타입스크립트를 사용하는 이유를 설명해주세요 {#fe-49 .q}

타입스크립트는 자바스크립트에 **정적 타입 검사**를 더해, 실행해 보기 전에 실수를 잡고 코드의 의도를 명확히 하기 위해 씁니다.

- **오류를 미리 발견**: 오타, 잘못된 인자, `undefined` 접근 같은 문제를 런타임이 아닌 **작성·빌드 단계**에서 알 수 있습니다.
- **개발 경험 향상**: 자동 완성, 정의로 이동, 안전한 이름 변경 등 에디터 지원이 강력해집니다.
- **타입이 곧 문서**: 함수가 무엇을 받고 무엇을 돌려주는지 코드만 보고 알 수 있어 협업과 온보딩이 쉬워집니다.
- **리팩터링에 자신감**: 구조를 바꾸면 영향받는 곳이 컴파일 에러로 드러납니다.
- **풍부한 타입 표현**: 인터페이스, 제네릭, 유니온, 유틸리티 타입 등으로 복잡한 도메인을 모델링할 수 있습니다.

**도입하지 않는 게 나을 때**

- 짧게 쓰고 버릴 **프로토타입, 간단한 스크립트·랜딩 페이지**처럼 설정 비용이 이득보다 큰 경우
- 팀이 TS에 익숙하지 않고 학습할 여유가 없는 경우
- 거대한 JS 코드베이스를 전환할 리소스가 없는 경우 (이때는 JSDoc 타입 주석 + `checkJs`로 일부 이점만 취할 수도 있습니다)

**팀을 설득한다면**: 실제로 겪었던 런타임 버그 중 타입으로 막을 수 있었던 사례를 보여 주고, `allowJs`로 **신규 파일부터 점진 도입**하며 처음엔 느슨한 설정으로 시작해 점차 엄격하게 올리는 계획을 제안하겠습니다.

##### 추가 학습 자료

- [[코딩애플] 타입스크립트 쓰는 이유 & 필수 문법 10분 정리](https://www.youtube.com/watch?v=xkpcNolC270)
- [[10분 테코톡] 시지프의 타입스크립트 도약하기](https://www.youtube.com/watch?v=kMuJz6N-Grw)

#### 타입스크립트의 타입과 인터페이스의 차이점을 설명해주세요 {#fe-31 .q}

둘 다 타입에 이름을 붙이는 방법이지만, `interface`는 **객체 구조를 정의하고 확장**하는 데, `type`은 **유니온·튜플 등 어떤 타입이든 별칭으로 표현**하는 데 강점이 있습니다.

- **표현 범위**: `interface`는 객체(와 함수·클래스) 형태만 정의합니다. `type`은 원시 타입, 유니온, 튜플, 조건부·매핑 타입까지 모두 이름 붙일 수 있습니다.
- **선언 병합**: 같은 이름의 `interface`를 여러 번 선언하면 **자동으로 합쳐집니다**. 라이브러리 타입(예: `Window`)을 보강할 때 유용합니다. `type`은 같은 이름을 다시 선언하면 에러입니다.
- **확장 방식**: `interface`는 `extends`, `type`은 `&`(인터섹션)으로 조합합니다. `extends`는 속성이 충돌하면 바로 에러를 내 주지만, `&`는 충돌 시 `never`가 되는 등 조용히 넘어갈 수 있습니다.
- **성능/에러 메시지**: 복잡한 객체 상속 구조에서는 `interface`가 컴파일러 캐싱에 유리하고 에러 메시지도 읽기 쉬운 편입니다.

```ts
interface Animal { name: string }
interface Dog extends Animal { bark(): void }
interface Dog { age: number }          // 선언 병합 → Dog에 age 추가

type Status = 'idle' | 'loading' | 'done'; // 유니온은 type으로만
type Point = [x: number, y: number];       // 튜플
type WithId<T> = T & { id: string };
```

팀 컨벤션에 따르되, 흔히 **객체 형태는 `interface`, 그 외 조합은 `type`** 으로 나눠 씁니다.

##### 추가 학습 자료

- [[F-Lab] 타입스크립트에서 타입과 인터페이스의 차이점 이해하기](https://f-lab.kr/insight/typescript-type-vs-interface-20240801?gad_source=1&gad_source=1&gclid=Cj0KCQiAs5i8BhDmARIsAGE4xHwNInBLKRs3N4UC8MmWPHxUB6qvBo9LhNWqlFQJ0zHBGlwgZL5j6tkaAm5oEALw_wcB)

#### never와 unknown 타입에 대해서 설명해주세요 {#fe-105 .q}

`unknown`은 **"무엇이든 될 수 있지만 아직 모르는 값"**(top type), `never`는 **"절대 존재할 수 없는 값"**(bottom type)을 나타냅니다.

**unknown**

- 모든 값을 할당할 수 있지만, 사용하려면 `typeof`, `instanceof`, 타입 가드 등으로 **먼저 타입을 좁혀야** 합니다.
- `any`처럼 받아들이되 검사를 강제하므로 훨씬 안전합니다. `JSON.parse` 결과, 외부 API 응답, `catch`의 에러 객체 등에 적합합니다.

**never**

- 어떤 값도 할당할 수 없고, 모든 타입에 할당 가능한 공집합입니다.
- 항상 예외를 던지거나 끝나지 않는 함수의 반환 타입, 유니온에서 걸러진 결과(`Exclude` 등) 등에서 나타납니다.
- **완전성 검사(exhaustive check)**: 모든 케이스를 처리했는지 컴파일러가 확인하게 할 수 있습니다.

```ts
type Shape = { kind: 'circle'; r: number } | { kind: 'square'; size: number };

function area(s: Shape) {
  switch (s.kind) {
    case 'circle': return Math.PI * s.r ** 2;
    case 'square': return s.size ** 2;
    default: {
      const unreachable: never = s; // 새 kind가 추가되면 여기서 에러
      return unreachable;
    }
  }
}

function parse(input: string) {
  const data: unknown = JSON.parse(input);
  if (typeof data === 'object' && data !== null && 'id' in data) return data.id;
}
```

**never와 void의 차이**: `void`는 함수가 **정상적으로 끝나지만 의미 있는 값을 반환하지 않음**을, `never`는 **함수가 정상적으로 끝나는 일 자체가 없음**을 뜻합니다.

##### 추가 학습 자료

- [[yceffort] 타입스크립트 타입 never에 대해 자세히 알아보자](https://yceffort.kr/2022/03/understanding-typescript-never)
- [[10분 테코톡] 시지프의 타입스크립트 도약하기](https://www.youtube.com/watch?v=kMuJz6N-Grw)
- [[f-lab] 타입스크립트에서의 unknown과 never 타입의 이해와 활용](https://f-lab.kr/insight/understanding-unknown-and-never-in-typescript)

#### 타입 단언이란 무엇이며 언제 사용하나요? {#fe-78 .q}

타입 단언은 `as` 키워드로 **"이 값의 타입은 내가 더 잘 안다"고 컴파일러의 추론을 덮어쓰는 문법**입니다. 실제 값을 변환하지 않고, 컴파일 단계의 타입 정보만 바꿉니다.

- **쓰는 상황**: DOM 조회 결과처럼 추론이 너무 넓을 때, 외부에서 받은 데이터의 형태를 확실히 알 때, 점진적 마이그레이션 중 임시로 등에 씁니다.
- 서로 전혀 겹치지 않는 타입으로는 바로 단언할 수 없어, `as unknown as T`처럼 우회해야 합니다(이 자체가 위험 신호입니다).
- `!`(non-null 단언)도 "null이 아니다"라는 단언의 한 형태입니다.

```ts
const input = document.querySelector('#email') as HTMLInputElement;
input.value = '';
```

**주의할 점**

- 타입 검사를 **건너뛰는 것**이라, 단언이 틀리면 컴파일은 통과해도 **런타임 에러**가 납니다.

**안전하게 쓰는 원칙**

- 먼저 **타입 좁히기**(`typeof`, `instanceof`, `in`, 조건문)로 해결할 수 있는지 봅니다.
- 반복되는 검사는 `value is T` 형태의 **사용자 정의 타입 가드**로 만들어 런타임 검사와 타입을 일치시킵니다.
- 외부 데이터는 zod 같은 **스키마 검증**을 거친 뒤 타입을 얻습니다.
- 꼭 써야 한다면 **가능한 좁은 범위**에서만 쓰고, 객체 전체보다 필요한 부분만 단언합니다.

```ts
function isInput(el: Element | null): el is HTMLInputElement {
  return el instanceof HTMLInputElement;
}
const el = document.querySelector('#email');
if (isInput(el)) el.value = ''; // 단언 없이 안전하게 사용
```

##### 추가 학습 자료

- [[캡틴판교] 타입스크립트 핸드북 - 타입 단언](https://joshua1988.github.io/ts/guide/type-assertion.html#%ED%83%80%EC%9E%85-%EB%8B%A8%EC%96%B8-type-assertion)
- [[yceffort] 타입스크립트 타입 단언](https://yceffort.kr/2019/08/20/typescript-type-assertion)

#### 타입스크립트 satisfies 키워드에 대해 설명해주세요 {#fe-112 .q}

`satisfies`는 **값이 특정 타입 조건을 만족하는지 검사하되, 변수의 타입은 값에서 추론된 구체적인 타입 그대로 유지**하게 해 주는 연산자입니다. (TypeScript 4.9+)

- **타입 주석(`: T`)과 비교**: 주석을 달면 변수 타입이 `T`로 넓어져 각 값의 구체적인 정보가 사라집니다.
- **`as`와 비교**: `as`는 검사를 건너뛰지만, `satisfies`는 빠진 키나 잘못된 값이 있으면 **에러를 냅니다**.
- 즉 "검증은 받고, 추론은 좁게" 가져가는 방식입니다.

```ts
type Route = { path: string; auth?: boolean };

const routes = {
  home: { path: '/' },
  mypage: { path: '/me', auth: true },
} satisfies Record<string, Route>;

routes.mypage.auth;   // boolean으로 정확히 추론
routes.settings;      // 에러: 없는 키 (Record<string, Route>로 주석을 달았다면 통과)
```

**활용하기 좋은 상황**

- 설정 객체, 라우트·테마·색상 맵처럼 **형태는 검증하되 키와 값의 구체 타입을 살리고 싶을 때**
- 값이 유니온 타입 중 하나일 때, 각 항목이 실제로 어떤 타입인지 그대로 쓰고 싶을 때
- `as const`와 함께 써서 리터럴 타입을 유지하면서 검증할 때

##### 추가 학습 자료

- [[TypeScript] The satisfies Operator](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html)
- [[데굴데굴 블로그] TypeScript에서 satisfies와 as const로 리터럴 타입 안전하게 다루기](https://blog.hansolbangul.com/post/typescript-satisfies-1)

#### 타입스크립트의 infer 키워드에 대해서 설명해주세요 {#fe-95 .q}

`infer`는 **조건부 타입 안에서 타입의 일부를 "이 자리에 오는 타입"으로 꺼내 변수처럼 쓰게 해 주는 키워드**입니다. 패턴 매칭으로 타입을 분해한다고 생각하면 됩니다.

- `T extends 패턴 ? 참 : 거짓`의 **`extends` 절 안에서만** 쓸 수 있습니다.
- 매칭에 성공하면 `infer X`로 잡은 타입을 참 분기에서 사용합니다.
- 내장 유틸리티 `ReturnType`, `Parameters`, `Awaited` 등이 이렇게 구현되어 있습니다.

```ts
type ElementOf<T> = T extends (infer U)[] ? U : never;
type A = ElementOf<string[]>;          // string

type Unwrap<T> = T extends Promise<infer V> ? V : T;
type B = Unwrap<Promise<number>>;      // number

type FirstArg<F> = F extends (first: infer P, ...rest: any[]) => any ? P : never;
type C = FirstArg<(id: number, name: string) => void>; // number
```

**`extends`의 두 가지 역할**

- **제네릭 제약**: `<T extends { id: string }>`처럼 타입 매개변수가 만족해야 할 조건을 겁니다.
- **조건부 타입**: `T extends U ? X : Y`에서 `T`가 `U`에 할당 가능한지에 따라 분기합니다. `T`가 유니온이면 각 멤버마다 따로 분기(분배)됩니다.

##### 추가 학습 자료

- [[타입스크립트 핸드북] infer란?](https://joshua1988.github.io/ts/usage/infer.html#infer%EB%9E%80)
- [[NAVER D2] infer, never만 보면 두려워지는 당신을 위한 고급 TypeScript](https://www.youtube.com/watch?v=xesy1i67OWI)

## JavaScript 노트 {#javascript-notes}

### 단축 평가 {#js-short-circuit-evaluation}

```js
var str = ''; // Falsy값.

var length = str && str.length;
// 문자열의 길이를 참조하지 못함 ㅠㅠ
console.log(length); // ''
```

#### 논리 연산자를 사용한 단축 평가

논리합(||) 또는 논리곱(&&) 연산자 표현식의 평가 결과는 불리언 값이 아닐 수도 있다.

논리합 또는 논리곱 연산자 표현식은 언제나 2개의 피연산자 중 어느 한 쪽으로 평가된다.

아래 예제가 이번 포스팅의 핵심이다.

```js
'Cat' && 'Dog' // -> "Dog"
'Cat' || 'Dog' // -> "Cat"
```

단축평가는 표현식을 평가하는 도중에 평가 결과가 확정된 경우 나머지 평가 과정을 생략하는 것을 말한다.

##### 논리곱 연산자 단축 평가

논리곱 연산자는 두 개의 피연산자가 모두 true로 평가될 때 true를 반환하므로, 좌항에서 우항으로 평가가 진행된다.

그리고 논리 연산의 결과를 결정하는 **두 번째 피연산자가 표현식의 평가 결과를 결정**한다.

##### 논리합 연산자 단축 평가

논리합 연산자는 두 개의 피연산자 중 하나만 true로 평가되어도 true를 반환한다.

논리합 연산자도 좌항에서 우항으로 평가가 진행된다.

그리고 논리 연산의 결과를 결정하는 **첫 번째 피연산자가 표현식의 평가 결과를 결정**한다.

#### 사용 예제

##### 1. 쉬운 예시

조건 달성 시 ‘완료’ 메세지 출력

```js
let done = true;
let message = '';
message = done && '완료';
```

미달성 시 ‘미완료’ 메세지 출력

```js
let done = false;
let message = '';
message = done && '미완료';
```

달성 시 ‘완료’ 미달성 시 ‘미완료’ 출력

```js
let done = true;
let message = '';
message = done ? '완료' : '미완료';
```

##### 2. 변수가 null, undefined 일 때

객체를 가르키는 변수가 null 또는 undefined 일 경우 **타입 에러**가 발생한다.

```js
var elem = null;
var value = elem.value; // TypeError: Cannot read property 'value' of null
```

이 때 단축 평가를 사용하면 에러를 발생시키지 않는다.

```js
var elem = null
// elem이 null이나 undefined와 같은 Falsy 값이면 elem으로 평가되고,
// elem이 Truthy 값이면 elem.value로 평가된다.
var value = elem && elem.value; // -> null
```

##### 3. 매개변수 기본값 설정할 때

함수를 호출할 때 인수를 전달하지 않으면 undefined가 할당된다.

단축평가를 이용하면 undefined로 인한 에러를 방지할 수 있다.

```js
// 1. 단축 평가를 사용한 매개변수 기본값 설정
function getStringLength(str) {
	str = str || '';
	return str.length;
}
getStringLength();      // -> 0
getStringLength('abc'); // -> 3

// 2. ES6의 매개변수 기본값 설정
function getStringLength(str = '') {
	return str.length;
}
getStringLength();      // -> 0
getStringLength('abc'); // -> 3
```

#### 옵셔널 체이닝 연산자

ES11(ECMAScript2020)에서 도입된 옵셔널 체이닝 연산자 ?.는 좌항의 피연산자가 null 도는 undefined인 경우 undefined를 반환하고, 그렇지 않으면 우항의 프로퍼티 참조를 이어간다.

1\. null인 경우

```js
var elem = null;
var value = elem?.value;
console.log(value); // undefined
```

2\. 그냥 단축 평가만 쓰면?

```js
var elem = null;
var value = elem && elem.value;
console.log(value); // null
```

3\. 단축 평가 이용 시 문제점(좌항이 Falsy값일 경우)

-> 옵셔널 체이닝 연산자를 이용하면 해결된다.

```js
var str = '';

var length = str?.length;
console.log(length); // 0
```

☝? 옵셔널 체이닝 연산자는 <strong>Falsy값(false, undefined, null, 0, -0, NaN, ‘’)이라도 null 또는 undefined가 아니면 우항의 프로퍼티 참조를 이어간다.</strong>

#### null 병합 연산자

ES11(ECMAScript2020)에서 도입된 null 병합 연산자 ??는 좌항의 피연산자가 null 또는 undefined인 경우에 우항의 피연산자를 반환하고, 그렇지 않으면 좌항의 피연산자를 반환한다.

기본값을 설정할 때 유용하다!

1\. 기본 예시

```js
var foo = null ?? 'default string';
console.log(foo); // "default string"
```

2\. 널 병합 연산자 이전에는.. 단축 평가를 썼다.

```js
var foo = '' || 'default string';
console.log(foo); // "default string"
```

단축 평가를 쓰면 좌항이 Falsy값일 경우 우항을 반환한다.

엇… 난… 이걸 ‘’(빈 스트링) 원한건데.. 'default string'이 출력됐다.

-> 이러한 경우 널 병합 연산자를 쓰면 해결된다.

```js
var foo = '' ?? 'default string';
console.log(foo);
```

☝? null 병합 연산자는 <strong>Falsy값(false, undefined, null, 0, -0, NaN, ‘’)이라도 null 또는 undefined가 아니면 좌항을 그대로 반환한다.</strong>

---

### 구조 분해 할당 {#js-destructuring}

구조 분해 할당은 구조화된 배열과 같은 이터러블 또는 객체를 destructuring하여 1개 이상의 변수에 개별적으로 할당하는 것을 말한다. 배열과 같은 이터러블 또는 객체 리터럴에서 필요한 값만 추출하여 변수에 할당할 때 유용하다.

#### in ES5

**ES5**에서 구조화된 배열을 디스트럭처링하여 1개 이상의 변수에 할당하는 방법은 다음과 같다.

```js
var arr = [1, 2, 3];

var one   = arr[0];
var two   = arr[1];
var three = arr[2];

console.log(one, two, three); // 1 2 3
```

#### in ES6

ES6의 배열 디스트럭처링 할당은 배열의 각 요소를 배열로부터 추출하여 1개 이상의 변수에 할당한다. 이 때 **배열 디스트럭처링 할당의 대상(할당문의 우변)은 이터러블이어야 하며, 할당 기준은 배열의 인덱스다**. 즉 순서대로 할당된다.

```js
const arr = [1, 2, 3];
const [one, two, three] = arr;
console.log(one, two, three); // 1 2 3
```

배열 디스트럭처링 할당을 위해서는 할당 연산자 왼쪽에 값을 할당받을 변수를 선언해야 한다. 이 때 변수를 배열 리터럴 형태([ ... ])로 선언한다.

배열 디스트럭처링 할당의 기준은 배열의 인덱스라서 순서대로 할당된다. 이 때 변수의 개수와 이터러블의 요소 개수(우변의 요소 개수)가 반드시 일치할 필요는 없다.

---

### forEach()에서 break가 안 된다면 some()과 every() {#js-foreach-break-some-every}

PS중 forEach()에서 **break를 사용할 수 없다는 사실**을 깨달았다.<br>이를 해결하기 위해 <strong>some()과 every()</strong>를 알아봤다

#### some()과 every()란?

자바스크립트 배열 메서드 중 하나로, 배열의 각 요소를 순회하면서 **특정 조건을 만족하는지 검사**하는 역할을 한다.<br>둘 다 **콜백 함수를 실행하며, Boolean 값을 반환**한다.

| **메서드** | **설명** |
| --- | --- |
| some(callback) | 배열 요소 중 **하나라도** 조건을 만족하면 true 반환 |
| every(callback) | 배열 요소가 **모두** 조건을 만족해야 true 반환 |

---

#### some() 사용법

some()은 배열 요소 중 **하나라도** **주어진 조건을 만족**하면 즉시 **true를 반환**하고 순회를 멈춘다.

```js
const numbers = [1, 3, 7, 10, 12];

// 요소 중 10보다 큰 값이 있는지 확인
const hasLargeNumber = numbers.some(num => num > 10);

console.log(hasLargeNumber); // true (12가 조건을 만족)
```

##### some()의 특징

- true를 만나면 **즉시 실행 종료**
- **빈 배열**에서는 무조건 false 반환

```js
[].some(el => el > 10); // false
```

---

#### every() 사용법

every()는 배열 요소가 **모두** **조건을 만족해야 true를 반환**한다.<br>하나라도 조건을 만족하지 않으면 즉시 false를 반환하고 순회를 멈춘다.

```js
const numbers = [2, 4, 6, 8, 10];

// 모든 요소가 짝수인지 확인
const allEven = numbers.every(num => num % 2 === 0);

console.log(allEven); // true (모든 숫자가 짝수)
```

##### every()의 특징

- **false를 만나면 즉시 실행 종료**
- **빈 배열에서는 무조건** **true** **반환**

```js
[].every(el => el > 10); // true
```

---

#### 결론

| **메서드** | **역할** | **실행 종료 조건** |
| --- | --- | --- |
| some() | 하나라도 조건을 만족하면 true 반환 | 조건을 만족하는 요소를 찾으면 종료 |
| every() | 모든 요소가 조건을 만족해야 true 반환 | 하나라도 조건을 만족하지 않으면 종료 |

---

### 초기화된 배열 만들기 {#js-init-array}

두 가지 방법이 있는데, 주의할 점도 있다 꼭 끝까지 읽어보자.

#### 1. `Array.from()` 방식

```js
const arr = Array.from({ length: 10 }, () => 0);
```

##### 유연한 초기화가 가능하다

```yaml
Array.from({ length: 10 }, (_, i) => i); // [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
```

#### 2. `Array()` 방식

```js
const arr = Array(10).fill(0);
```

##### `Array()`의 주의할 점

객체나 배열과 같이 참조가 가능한 타입으로 fill을 하게 되면, **참조값 하나가 전체 요소에 fill**된다.<br>그래서 <strong>한 요소의 값만 바꿔도 전체가 바뀐다.</strong>

```js
const arr = Array(3).fill({});
arr[0].a = 1;
console.log(arr); // [ { a: 1 }, { a: 1 }, { a: 1 } ]
// 같은 객체를 참조함 (얕은 복사)
```

반대로 `Array.from()`을 사용하면 각 요소가 독립적이라서 참조값도 대입해서 사용할 수 있다.

---

### async/await과 예전 방식 비교 {#async-await}

async와 await은 비동기 코드를 작성하고 처리하는 방식을 간단하고 직관적으로 만들어주는 문법이다. ES8(ES2017)에서 도입되었으며, Promise를 사용한 비동기 처리보다 가독성과 사용성을 크게 개선했다.

#### 구 방식

##### XHttpRequest 방식

- 모든 주요 브라우저에서 지원되므로 호환성 문제가 없다.
- 하지만 콜백 지옥에 갇히거나, 코드 복잡도가 올라갈 수 있다.

```js
function fetchData(callback) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://api.example.com/data", true);
  // POST : xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");

  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) { // 요청이 완료되면
      if (xhr.status === 200) { // 성공적인 응답
        callback(null, xhr.responseText);
      } else {
        callback(new Error(`HTTP error: ${xhr.status}`), null);
      }
    }
  };

  xhr.send();
}
```

##### Promise 방식

- then과 catch 메서드를 사용하여 비동기 작업을 체인으로 연결한다.

- 에러 처리를 한 번에 할 수 있다.

- 복잡한 체인으로 인해 가독성이 떨어질 수도 있다.

  ```js
  function fetchData() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve("Data fetched");
      }, 1000);
    });
  }

  fetchData()
    .then((data) => {
      console.log(data); // "Data fetched"
    })
    .catch((error) => {
      console.error('Error:', error);
    });
  ```

#### 개선 버전

##### async

- 항상 Promise를 반환한다.
- 함수 내에서 await 키워드를 사용할 수 있다.
- 함수 내에서 return 키워드를 사용하면 Promise.resolve와 동일하게 작동한다.
- 함수 내에서 예외가 발생하면 Promise.reject와 동일하게 작동한다.
- 단, 구 브라우저에서는 호환성이 떨어질 수 있다.

```js
async function fetchData() {
  return "Data fetched";
}

fetchData().then((data) => console.log(data)); // "Data fetched"
```

##### await

- async 함수 내에서만 사용 가능함.
- Promise가 처리될 때까지 비동기 함수를 일시 중지함.
- Promise가 해결되면 await은 그 결과 값을 반환하고, Promise가 거부되면 예외를 발생시킴

```js
async function fetchData() {
  let promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data fetched"), 1000);
  });

  let result = await promise; // `promise`가 해결될 때까지 기다림
  console.log(result); // "Data fetched"
}

fetchData();
```

##### 조합

위 두개를 조합해서 비동기 코드를 아래와 같이 짤 수 있다.

```js
async function fetchData() {
  try {
    let response = await fetch('https://api.example.com/data');
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

fetchData();
```

다음과 같은 **이점**이 있다.

- 가독성이 좋아짐
- try...catch문을 통해 에러 처리가 쉬움
- 비동직 작업을 순차적으로 실행할 수 있음

다음과 같은 **한계**가 있다.

- 병렬 처리가 어려움. 비동기 작업을 병렬로 처리하기 위해서는 **Promise.all**과 같은 방법을 사용해야 함.
- 오래된 브라우저 지원이 안됨. (트랜스파일러(Babel 등)을 사용하면 가능하긴 함)

---

### 모던 자바스크립트 27장: 배열 요점 정리 {#modern-js-ch27-array}

#### 배열이란?

- 배열이란 여러개의 값을 순차적으로 나열한 자료구조.
- 배열의 값은 요소(element)라고 부름.
- 배열은 length 프로퍼티를 가짐
- 배열은 배열 리터럴, Array 생성자 함수, Array.of, Array.from 메서드로 생성할 수 있음.

#### 자바스크립트 배열은 배열이 아니다

- 자료구조에서 말하는 배열은 동일한 크기의 메모리 공간이 빈틈없이 연속적으로 나열된 자료구조를 말함.

- 이러한 배열을 **밀집 배열**이라고 함.

- 하지만 자바스크립트의 배열은

  - 배열의 요소를 위한 각각의 메모리 공간은 동일한 크기를 갖지 않아도 되며
  - 연속적으로 이어져있지 않을 수도 있다.

- 이렇게 연속적이지 않은 배열을 **희소 배열**이라고 한다.

- 자바스크립트의 배열은 일반적인 배열의 동작을 흉내낸 **특수한 객체**이다.

- 배열의 요소는 사실 프로퍼티 값이다.

- 어떤 타입의 값이라도 배열의 요소가 될 수 있다.

##### 일반적인 배열과 자바스크립트 배열의 장단점

- 일반적인 배열은 인덱스로 요소에 빠르게 접근하지만, 삽입과 삭제 시에는 비효율적이다.
- 자바스크립트 배열은 해시테이블로 구현된 객체이므로, 인덱스로 요소에 접근하는 경우 느리지만, **요소를 삽입 삭제하는 경우 일반 배열보다 빠르다**.
- 인덱스로 배열에 요소에 접근할 때 일반적인 배열보다 느릴 수 밖에 없는 단점을 보완하려고
- 일반 객체보다는 더 배열처럼 동작하도록 최적화하긴 했다.

#### length 프로퍼티와 희소 배열

- length 프로퍼티에 임의의 숫자 값을 명시적으로 할당할 수 있다.

  - 기존 length값보다 작은 값을 할당하면 배열의 길이가 줄어든다.
  - 큰 값을 할당하면 배열의 길이가 늘어나진 않고, 희소 배열이 된다.

- **큰 값을 할당한 뒤** console.log로 찍어보면 `[1, empty * 2]`와 같이 있는 듯 보이지만, **실제 배열에는 아무런 변함이 없다**. 값 없이 비어있는 요소를 위해 메모리 공간을 확보하지 않고, 빈 요소를 생성하지도 않는다.

- 희소 배열은 요소가 연속적이지 않고, 일부가 비어있는 배열이다.

- 희소 배열은 length와 배열 요소의 개수가 일치하지 않는다. length가 개수보다 항상 ㅋ다.

- 되도록 사용하지 않는 것이 좋다.

- 배열에는 같은 타입의 요소를 연속적으로 위치시키는 것이 최선이다.

#### 배열 생성

- `new Array()` : 전달된 인수가 2개 이상이거나, 숫자가 아닌 경우 인수를 요소로 갖는 배열 생성

- `Array.of()` : ES6 도입, 전달된 인수가 1개이고, 숫자이더라도 배열 생성 가능

- `Array.from()` : ES6 도입, 유사 배열 객체 또는 이터러블 객체를 인수로 전달받아 배열로 변환하여 반환.

  - 두번째 인수로 전달한 콜백함수를 통해 **값을 만들면서 요소를 채울 수 있음**.
  - `(_, i) => i` 를 콜백으로 전달하면 요소 값으로 인덱스에 해당하는 값이 할당됨.

#### 배열 요소의 삭제(delete와 splice)

- delete 연산자로 삭제하면 배열은 희소 배열이 된다. length값도 변하지 않는다.

- 따라서, Array.prototype.splice를 사용하자.

  - `arr.splice(1, 1);` arr[1]부터 1개의 요소를 제거

#### 배열 메서드

- 결과물을 반환하는 패턴이 두 가지이다.

  - 원본 배열을 직접 변경하는 메서드 : mutator method
  - 원본 배열 직접 변경 안하고, 새로운 배열 생성하여 반환하는 메서드 : accessor method

##### Array.prototype.indexOf

- 원본 배열에 인수로 전달된 요소를 검색하여 인덱스를 반환한다.

- 인수로 전달한 요소가 여러 개 있다면 첫 번째로 검색된 요소의 인덱스를 반환한다.

- 원본 배열에 인수로 전달한 요소가 없으면 -1을 반환한다.

  ```js
  if (foods.indexOf('Orange') === -1) {
    foods.push('Orange');
  }
  ```

- ES7에서 가독성 더 좋게 쓸 수 있는 Array.prototype.includes 메서드가 도입됐다.

  ```js
  if (!foods.includes('Orange')) {
    foods.push('Orange');
  }
  ```

##### Array.prototype.push

- push메서드는 성능 면에서 좋지 않다.

- 마지막 요소로 추가할 요소가 하나뿐이면 push보다 length를 이용하자. <strong>훨씬 빠르다.</strong>

  ```js
  const arr = [1, 2];
  arr[arr.length] = 3;
  console.log(arr); // [1, 2, 3]
  ```

- ES6의 스프레드 문법을 사용하는 것도 좋다. (원본 배열을 직접 변경하지 않으므로)

  ```js
  const arr = [1, 2];
  const newArr = [...arr, 3];
  ```

- 맨 앞에 요소를 추가하는 unshift의 경우에도 스프레드 문법을 사용하는 것이 좋다.

  ```js
  const arr = [2, 3];
  const newArr = [1, ...arr];
  ```

##### Array.prototype.concat

- 인수로 전달된 값들을 원본 배열의 마지막 요소로 추가한 새로운 배열을 반환
- 원본 배열은 변경되지 않음

##### Array.prototype.splice

- 원본 **배열의 중간에 요소를 추가**하거나, 중간에 있는 요소를 **제거**하는 경우 사용

- 매개변수

  1. 제거 시작 인덱스
  2. 제거할 요소의 개수
  3. 삽입할 요소들의 목록

- 두 번째 인수를 0으로 지정하면 아무런 요소도 제거하지 않고 세 번째 요소를 삽입함.

- 두 번째 인수를 생략하면 첫 번째 인수로 전달된 시작 인덱스부터 모든 요소를 제거함.

- 세 번째 요소를 전달하지 않으면 제거만 함.

##### Arrray.prototype.slice

- 인수로 전달된 범위의 요소들을 **복사하여 배열로 반환**함.
- 원본 배열은 변경되지 않음
- 첫 번째 인수로 전달받은 인덱스부터 모든 요소를 복사하여 배열로 반환함.
- 인수를 모두 생략하면 원본 배열의 복사본을 생성하여 반환함. (얕은 복사)

##### Array.prototype.join

- 원본 배열의 모든 요소를 문자열로 변환한 후, 구분자로 연결한 문자열을 반환함.
- 기본 구분자는 `,` 콤마다.

##### Array.prototype.reverse

- reverse 메서드는 순서를 반대로 뒤집는다.
- 원본 배열이 변경된다.

##### Array.prototype.fill

- 인수로 전달받은 값을 배열의 처음부터 끝까지 요소로 채운다.

##### Array.prototype.includes

- 특정 요소가 포함되어 있는지 확인하여 true 또는 false를 반환한다.

##### Array.prototype.flat

- ES10(2019)에서 도입되었다.

- 인수로 전달한 깊이만큼 재귀적으로 배열을 평탄화한다.

- 평탄화할 깊이를 인수로 전달할 수 있는데, 생략하면 기본값은 1이다. `Infinity`를 주면 모두 평탄화한다.

  ```js
  [1, [2, [3, [4]]]].flat(); // -> [1, 2,[3, [4]]]
  [1, [2, [3, [4]]]].flat(2); // -> [1, 2, 3, [4]]
  [1, [2, [3, [4]]]].flat().flat(); // -> [1, 2, 3, [4]]
  [1, [2, [3, [4]]]].flat(Infinity); // -> [1, 2, 3, 4]
  ```

#### 배열 고차 함수

- 고차함수

  - 함수를 인수로 전달받거나 함수를 반환하는 함수
  - JS의 함수는 일급 객체이므로 함수를 갚처럼 인수로 전달, 반환이 가능함.
  - 외부 상태의 변경이나 가변 데이터를 피하고 **불변성을 지향**하는 함수형 프로그래밍에 기반을 둠.

- 함수형 프로그래밍

  - 순수 함수와 보조 함수의 조합을 통해 로직 내에 존재하는 **조건문과 반복문을 제거**하여 복잡성을 해결하고 **변수의 사용을 억제**하여 상태 변경을 피하려는 프로그래밍 패러다임.

- ✏️ 특히 배열에서는 매우 유용한 고차함수들을 제공하기 때문에 알아두면 좋다!

##### Array.prototype.sort

- 원본 배열을 직접 변경하여 정렬된 배열을 반환한다.
- 기본적으로 오름차순이다.
- 내림차순으로 정렬하려면 `reverse`메서드를 사용해서 뒤집어야 한다.

##### 주의할 점!

- 숫자 요소로 이루어진 배열을 정렬할 때는 주의가 필요하다.

  ```yaml
  const points = [40, 100, 1, 5, 2, 25, 10];
  points.sort();
  console.log(points); // [1, 10, 100, 2, 25, 40, 5]
  ```

- 의도한대로 정렬되지 않는다...??

- sort 메서드는 **배열의 요소를 일시적으로 문자열로 변환한 후 정렬**한다.

  - '1'은 유니코드로 `U+0031`이다
  - '2'는 `U+0032`다.
  - '10'은 `U+0031U+0030`이다.
  - -> 그래서 `['2', '10']`를 정렬하면 `['10', '2']`가 된다.

- 따라서, 숫자 요소를 정렬할 때에는 **sort 메서드에 정렬 순서를 정의하는 비교 함수를 인수로 전달**해야 한다.

- 비교 함수의 반환값이 0보다 작으면 첫 번째 인수가 앞으로 온다.

  ```js
  const points = [40, 100, 1, 5, 2, 25, 10];
  points.sort((a, b) => a - b); // 오름차순
  points.sort((a, b) => b - a); // 내림차순
  points.sort((a, b) => a < b); // ❌ -> 이렇게 쓰면 안된다.
  ```

- 비교 함수는 양수나 음수 또는 0을 반환해야 한다. 그래서 위 예제의 마지막줄이 안된다.

##### 객체의 정렬

```js
const todos = [
    {id : 3, name : "JS"},
    {id : 1, name : "HTML"},
    {id : 2, name : "CSS"}
]

function compare(key) {
    return (a, b) => (a[key] > b[key] ? 1 : (a[key] < b[key] ? -1 : 0));
}
todos.sort(compare('id')); // id를 기준으로 오름차순 정렬
```

##### Array.prototype.forEach

- 자신을 호출한 배열을 순회하면서 수행해야 할 처리를 콜백 함수로 전달받아 반복 호출한다.

- 콜백함수는 일만 함수로 호출되므로, 내부의 this는 undefined를 가리킨다. (클래스 내부의 모든 코드에서는 암묵적으로 strict mode가 적용되기 때문이다.)

  - this를 사용하고 싶다면 직접 전달해주거나, 화살표 함수를 사용하면 된다. 화살표 함수를 쓰자.
  - 화살표 함수를 사용하면 상위 스코프의 this를 그대로 참조한다.

- break, continue문을 사용할 수 없다.

- 희소 배열의 경우 존재하지 않는 요소는 순회 대상에서 제외된다. (map, filter, reduce도 마찬가지다.)

- for문에 비해 성능은 떨어지지만, 가독성은 더 좋다. 높은 성능이 필요한 경우가 아니면 forEach 메서드를 쓰는 것을 권장한다.

##### Array.prototype.map

- 배열의 보든 요소를 순회하며 콜백 함수를 실행하고, 그 반환값들로 구성된 새로운 배열을 반환한다.
- 요소값을 다른 값으로 매핑한 새로운 배열을 생성하기 위한 고차함수다.
- forEach와 동일하게 this 접근은 명시해주어야 하니 화살표 함수를 쓰자.

##### Array.prototype.filter

- 콜백 함수의 반환값이 true인 요소로만 구성된 새로운 배열을 반환한다.
- forEach, map과 동일하게 this 접근은 명시해주어야 하니 화살표 함수를 쓰자.

##### Array.prototype.reduce

- 얘는 좀 더 어렵다. 집중해서 보자.
- 자신을 호출한 배열의 모든 요소를 순회하며 인수로 전달받은 콜백 함수를 반복 호출한다.
- 그리고 콜백 함수의 반환값을 다음 순회 시에 첫 번째 인수로 전달하면서 콜백 함수를 호출하고
- **하나의 결과값을 만들어 반환**한다.

```js
// 1 ~ 4까지 누적합
const sum = [1, 2, 3, 4];
sum.reduce((accumulator, currentValue, index, array) => accumulator + currentValue, 0);

console.log(sum); // 10
```

- `accumulator` : 초기값 또는 콜백 함수의 이전 반환값
- `currentValue` : reduce 메서드를 호출한 배열의 요소값
- `index` : reduce 메서드를 호출한 배열의 인덱스
- `array` : reduce 메서드를 호출한 배열 자체 (this)
- , 초기값 : 생략이 가능하지만 전달하는 것이 안전하므로, 전달하자.

여러 방법으로 활용이 가능한데, 몇 가지만 살펴보자.

###### 평균 구하기

```js
const sum = [1, 2, 3, 4, 5, 6];
const average = values.reduce((acc, cur, i, { length }) => {
    return i === length - 1 ? (acc + cur) / length : acc + cur;
}, 0);

console.log(average); // 3.5
```

###### 중복 횟수 구하기

```js
const fruits = ['banana', 'apple', 'orange', 'orange', 'apple'];

const count = fruits.reduce((acc, cur) => {
    acc[cur] = (acc[cur] || 0) + 1;
    return acc;
}, {});

console.log(count); // {banana: 1, apple: 2, orange: 2}
```

###### 중복 요소 제거하기

```js
const values = [1, 2, 1, 3, 5, 4, 5, 3, 4, 4];

const result = values.reduce(
    (unique, val, i, _values) =>
        _values.indexOf(val) === i ? [...unique, val] : unique,
    []
);
console.log(result); // [1, 2, 3, 5, 4];
```

- 사실 이건 filter를 쓰는게 더 직관적이다.
- 저자는 set을 사용하는 방법을 추천한다.

이외에도 reduce로 다음과 같은 작업을 할 수 있다.

- 최대값, 최소값
- 중첩 배열 평탄화

## TypeScript 노트 {#typescript-notes}

### key-value 데이터에 타입 붙이기: 인덱스 시그니처 {#ts-index-signature}

![](/assets/img/tistory/2025-04-03-ts-index-signature/img.png)

아래와 같은 경우에 인덱스 시그니처를 이용할 수 있다.

- 국가 코드를 담는 key-value 형태의 데이터가 있다고 해보자.
- 국가 코드는 지금은 3개 뿐이지만, 앞으로 200개 가량의 국가가 추가될 거라고 하면
- 200개를 type에 추가해줘야 하는 번거로움이 있다.

```ts
type CountryCodes = {
  Korea: string,
  UnitedStates: string,
  UnitedKingdom: string,
  // 2. 여기서 매번 타입을 수정해줘야 한다.
}

const countryCodes: CountryCodes = {
  Korea: 'ko',
  UnitedStates: 'us',
  UnitedKingdom: 'uk',
  // 1. 만약 여기 국가 코드가 추가되어야 한다면?
}
```

#### 인덱스 시그니처

```ts
type CountryCodes = {
  [key: string]: string;
};

const countryCodes: CountryCodes = {
  Korea: 'ko',
  UnitedStates: 'us',
  UnitedKingdom: 'uk',
};
```

##### 주의할 점 1

단, 인덱스 시그니처는 타입에 명시한 규칙을 위반하지만 않으면 모두 허용한다.

그래서 아래와 같이 **텅 비어도** 규칙은 위반하지 않았으므로, 에러를 표시하지 않게 된다.

```ts
const countryCodes: CountryCodes = {
  // 텅..
};
```

##### 주의할 점 2

만약, 한국 코드를 필수로 저장하되, string 뿐만 아니라 number 코드까지 저장하고 싶어서 아래와 같이 작성하면 에러가 발생한다.

추가적인 프로퍼티의 value 타입은 인덱스 시그니처의 value의 타입과 **일치하거나 호환**해야한다.

```ts
type CountryCodes = {
  [key: string]: string;
  Korea: number;
};

const countryCodes: CountryCodes = {
  Korea: 410,
};
```

---

### enum 열거형 사용하기 {#ts-enum}

이전 회사에서 enum을 굉장히 많이 서서 그런지 enum에 대한 갈구가 있었는데 TS에 enum타입이 있었구나!

#### 숫자형 enum

아래와 같이 작성하면 된다.

```ts
enum Role {
  ADMIN, // 0
  USER,
  GUEST = 10, // 이 다음부터는 11, 12, ...
}

const user1 = {
  name: "머랑",
  role: Role.ADMIN,
}
```

C++에서와 동일하게 시작하는 숫자를 지정할 수 있다.

#### 문자형 enum

```ts
enum Language {
  Korean = 'ko',
  English = 'en',
}

const user1 = {
  name: "머랑",
  language: Language.Korean,
}
```

#### TS를 빌드해서 JS가 되면서 enum이 제거되면 버그가 발생하는거 아니야?

아니다. TS를 빌드해도 enum은 JS에 객체 형태로 남아있게 된다.

![](/assets/img/tistory/2025-04-04-ts-enum/img.png)

---

### any, unknown 타입 {#ts-any-unknown}

#### any 타입

- 자바스크립트처럼 어떤 타입이든지 변수에 담을 수 있게 하려면 'any' 타입을 사용하면 된다.
- number값이 들어있어도, string 관련 메서드도 자유롭게 사용할 수 있게 된다.
- 반대로, **모든 타입의 값에 any 타입의 값을 대입할 수 있다**.
- 치트키 같은 타입이다. 근데 문제가 안발생하냐? -> NO! 문제가 💥**런타임에 발생**💥한다. (최악의 상황)
- 쓰지 말자.

#### unknown 타입

- any와 마찬가지로 어떤 타입이든 담을 수 있다.
- 하지만, any와는 다르게 반대로 **다른 타입에 unknown 타입의 값을 대입할 수 없다**.
- 덧셈, 뺄셈, 나눗셈, 곱셈 등의 연산과 문자열 관련 메서드도 사용이 불가하다.
- 이걸 활용하려면 조건문으로 검사한 뒤 사용해야 한다.
- 그래서, any보단 **차라리 unknown**을 써야 한다.

```ts
let unknownVar: unknown;

// 어떤 타입이든 담을 순 있다.
unknownVar = "";
unknownVar = 1;
unknownVar = () => {};

// 타입 체크를 한 뒤 이용해야 한다.
if (typeof unknownVar === "number") {
  num = unknownVar;
}
```

---

### 타입 호환성: 업캐스팅과 다운캐스팅 {#ts-upcasting-downcasting}

타입스크립트의 타입은 집합이다.

예를 들어 number 타입의 경우 10, 1.5, -1, Infinity와 같은 숫자를 모두 포함한다.

그런데 만약 타입에 10이라고 적는다면? 10이라는 값만 가질 수 있는 타입이 된다. 이를 **number literal type**이라고 부른다.

number literal 타입은 number타입에 포함되는 구조라서 number타입은 **슈퍼타입**, number literal타입은 **서브타입**이라고 부를 수 있다.

#### 타입 호환성

![](/assets/img/tistory/2025-04-11-ts-upcasting-downcasting/img.png)

타입 호환 시에 주의할 점은 슈퍼타입에 서브타입을 대입할 순 있지만, 서브타입에 슈퍼타입을 대입할 수 없다는 점이다. 마치 정사각형은 사각형이지만, 사각형 모두가 정사각형은 아닌 것처럼 말이다.

---

### 객체 타입의 값을 변경할 때 주의사항: 불변성 {#ts-immutability}

#### 불변성

불변성이란 **데이터가 최초 생성된 후 그 상태를 변경할 수 없는 성질**이다. 불변성을 지키는 것은 예측이 가능하고, 안정적인 코드를 만드는데 중요하다. 그런데, 객체와 배열같은 참조 타입은 **가변적**이다. 예를 들어, 객체의 프로퍼티 값을 변경할 수 있다. 다음과 같이 말이다.

- `person.name = "yerang"`

만약 불변성을 유지하고 싶다면, 객체의 프로퍼티를 직접 변경하지 않고 **새로운 객체를 생성하는 방식**을 사용해야 한다. 예를 들면 다음과 같다.

```ts
const person = { name: "yerang", age: 27 };

// 불변성 유지
const updatedPerson = { ...person, age: 28 };
```

추가적으로 스프레드 연산자, `Object.assign()`, `Object.freeze()`와 같은 내장 기능을 활용하거나, Immutable js와 같은 도구를 활용할 수 있다.

#### 불변성을 유지하면 성능 측면에서 안좋지 않나?

업데이트마다 새로운 객체를 생성해야 하므로 메모리 비용이 약간 증가할 수 있다. 하지만 이 비용은 일반적으로 무시할만한 수준이고, 불변성 유지는 <strong>장기적으로 유지보수성과 안정성을 크게 향상시킨다.</strong>

그리고, <strong>불변성은 데이터의 변경 흐름을 추적하기 쉽게 만들어준다.</strong> 가변 데이터를 이곳저곳에서 수정해가며 사용하면 데이터가 언제, 어디서 변경되었는지 파악하기 어렵다. 반면에, 불변성을 지키면 데이터 변경이 항상 새로운 객체 생성을 통해 이루어지므로 변경 지점을 명확하게 추적할 수 있다.

---

### 객체 타입 간 호환성 {#ts-object-compatibility}

#### 객체에도 슈퍼타입이 있다.

아래 예제를 보면,

- Animal에 Dog 타입을 대입하는 것은 되지만
- Dog에 Animal 타입을 대입하는 것은 불가능하다.

이유는 **Animal 타입이 슈퍼타입이기 때문**이다. 모든 객체 타입은 각각 다른 객체 타입들과 슈퍼-서브 타입 관계를 갖는다. 객체 타입도 마찬가지로 업캐스팅은 되고, 다운캐스팅은 안되기 때문에 서브타입인 Dog에 슈퍼타입인 Animal을 대입할 수 없다.

```ts
type Animal = {
  name: string;
  color: string;
};

type Dog = {
  name: string;
  color: string;
  breed: string;
};

let animal: Animal = {
  name: "기린",
  color: "yellow",
};

let dog: Dog = {
  name: "돌돌이",
  color: "brown",
  breed: "진도",
};

animal = dog; // ✅ OK
dog = animal; // ❌ NO
```

#### 초과 프로퍼티 검사

아래와 같은 코드가 있을 때, Book은 슈퍼타입이므로, book2 변수 선언 시 서브타입에 해당하는 값으로 초기화하려고 하면 오류가 발생한다.

이유는 ‘**초과 프로퍼티 검사**’가 발생했기 때문이다. 초과 프로퍼티 검사란 **변수를 객체 리터럴로 초기화 할 때 발동**하는 타입스크립트의 특수한 기능이다.

이 기능은 타입에 정의된 프로퍼티 외의 다른 초과된 프로퍼티를 갖는 객체를 변수에 할당할 수 없도록 막는다.

```ts
type Book = {
  name: string;
  price: number;
};

type ProgrammingBook = {
  name: string;
  price: number;
  skill: string;
};

(...)

let book2: Book = { // 오류 발생
  name: "한 입 크기로 잘라먹는 리액트",
  price: 33000,
  skill: "reactjs",
};
```

대입을 가능하게 하려면 **서브타입에 값을 대입한 후에, 해당 서브타입 객체를 슈퍼타입에 대입하는 방법**을 이용해야 한다.

---

### 타입 단언 {#ts-type-assertion}

#### 타입 단언이 뭘까

```ts
type Person = {
  name: string;
  age: number;
};

let person: Person = {}; // ❌ 에러 발생
person.name = "";
person.age = 23;
```

위와 같은 코드가 있다고 해보자. Person 타입으로 선언했지만, 빈 객체로 초기화했기 때문에 에러가 발생한다.<br>이럴 때 이용하는 것이 **타입 단언**이다. 타입 단언을 이용하면 빈 객체도 Person 타입으로 만들 수 있다.

```ts
type Person = {
  name: string;
  age: number;
};

let person = {} as Person;
person.name = "";
person.age = 23;
```

#### 초과 프로퍼티에서도 유용!

정말 어쩔 수 없이 기존 타입에 특정 프로퍼티를 추가해야 할 때도 이용 가능하다.

```ts
type Dog = {
  name: string;
  color: string;
};

let dog: Dog = {
  name: "돌돌이",
  color: "brown",
  breed: "진도",
} as Dog
```

#### 타입 단언의 규칙

- A가 B의 슈퍼타입이거나
- A가 B의 서브타입이어야 한다.

```ts
let num1 = 10 as never;   // ✅ 10은 never의 슈퍼타입 (업 캐스팅)
let num2 = 10 as unknown; // ✅ 10은 unknown의 슈퍼타입 (업 캐스팅)

let num3 = 10 as string;  // ❌ number와 string 타입은 슈퍼-서브 관계가 아니다. 겹치지 않는다.
let num3 = 10 as unknown as string; // ✅ 다중 단언을 이용하면 통과한다. 근데 쓰지말자.
```

#### const 단언

일반적인 변수를 const로 선언한 것 처럼 만들어주는 방법

주로 객체 타입에서 사용된다. 모든 프로퍼티가 읽기 전용이 된다. 매번 `readonly`를 붙여줄 필요가 없다.

```ts
let num4 = 10 as const;
// 10 Number Literal 타입으로 단언됨

let cat = {
  name: "야옹이",
  color: "yellow",
} as const;
// 모든 프로퍼티가 readonly를 갖도록 단언됨
```

#### Non null 단언

익명 게시글 작성이 가능할 때 아래와 같은 코드가 있다고 하자.

Non Null 단언은 지금까지 살펴본 값 as 타입 형태를 따르지 않는 단언이다. 값 뒤에 느낌표(!) 를 붙여주면 "이 값은 `undefined`이거나 `null`이 아니야!" 하고 단언할 수 있다.

```ts
type Post = {
  title: string;
  author?: string;
};

let post: Post = {
  title: "게시글1",
};

const len: number = post.author!.length;
```

---

### instanceof와 in 타입 가드 {#ts-type-guard}

```ts
type Person = {
  name: string;
  age: number;
};

function func(value: number | string | Date | null | Person) {
  if (typeof value === "number") {
    console.log(value.toFixed());
  } else if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else if (value instanceof Date) {
    console.log(value.getTime());
  } else if (value && "age" in value) {
    console.log(`${value.name}은 ${value.age}살 입니다`)
  }
}
```

#### instanceof 타입가드

instanceof를 이용하면 <strong>내장 클래스 타입을 보장할 수 있는 타입가드를 만들 수 있다.</strong>

그러나 `Instanceof`는 **내장 클래스 또는 직접 만든 클래스에만 사용이 가능**한 연산이다. 따라서 직접 만든 타입(예시에서는 `Person`)과 함께 사용할 수 없다.

#### in 타입 가드

우리가 직접 만든 타입과 함께 사용하려면 다음과 같이 in 연산자를 이용해야 한다.

특정 프로퍼티가 포함되어있는지 확인할 수 있지만 해당 객체 자체의 존재 여부는 확인하지 않기 때문에 `value &&` 를 붙여서 확인해주어야 한다.

---

### 서로소 유니온 타입: 묶어서 선언할 때 유의할 점 {#ts-discriminated-union}

아래 예제에서 **1번 방법**을 이용하면, 아래 사항을 알 수 없다.

- Failed의 경우에 Error가 포함된다는 점
- Success에서 response가 포함된다는 점

그래서 processResult 함수에서도 task.error? 나 task.error!와 같이 그 프로퍼티 있어!하고 추가로 얘기를 해줘야 한다.

그래서 **2번 방법**과 같이, 각 타입을 정의하고 해당 타입을 |으로 엮어서 서로소 유니온 타입을 표현하는 것이 가독성과 관리 면에서 더 좋다.

```ts
// 비동기 작업의 결과를 처리하는 객체

// 1️⃣번 방법
type AsyncTask = {
  state: "SUCCESS" | "FAILED" | "LOADING";
  error?: { ... };
  response?: { ... };
};

// 2️⃣번 방법
type LoadingTask = {
  state: "LOADING";
};
type FailedTask = {
  state: "FAILED";
  error: {
    message: string;
  };
};
type SuccessTask = {
  state: "SUCCESS";
  response: {
    data: string;
  };
};
type AsyncTask = LoadingTask | FailedTask | SuccessTask; //서로소 유니언 타입이다!

// 로딩중 -> 콘솔에 로딩중 출력
// 실패 -> 실패 : 에러메세지 출력
// 성공 -> 성공 : 데이터를 출력
function processResult(task: AsyncTask) {
  switch (task.state) {
    case "LOADING": {
      console.log(`로딩 중`);
      break;
    }
    case "FAILED": {
      console.log(`에러발생 : ${task.error.message}`);
      break;
    }
    case "SUCCESS": {
      console.log(`성공 : ${task.response.data}`);
      break;
    }
  }
}
```

---

### 함수 타입 {#ts-function-type}

함수 타입은 어떤 "타입의" 매개변수를 받고, 어떤 "타입의" 결과값을 반환하는지 표현한다.<br>반환값 타입은 생략해도 알아서 추론하기 때문에 생략해도 괜찮다.

```ts
function func(a: number, b: number) {
    return a + b;
}
```

#### 화살표 함수의 타입

일반 함수에서와 동일하게 반환값 타입은 생략해도 알아서 추론하기 때문에 생략해도 괜찮다.

```ts
const add = (a: number, b: number): number => a + b;
```

#### 필수 매개변수와 선택적 매개변수

```ts
function intruduce(name = "머랑", tall: number) {
    console.log(`name : ${name}`);
      if (typeof tall === "number") {
        console.log(`tall : ${tall}`);
    }
}
introduce("머랑이");
```

매개변수명 뒤에 `?`를 붙여서 선택적 매개변수로 설정할 수 있다.<br>단, 선택적 매개변수를 이용할 때는 타입가드를 붙여주어 에러를 방지하자.<br>그리고 선택적 매개변수는 항상 필수 매개변수보다 뒷쪽에 위치해야 한다.

#### 가변 길이 매개변수

```ts
functino getSum(...rest: number[]) {
    let sum = 0;
    rest.forEach((it) => (sum += it));
    return sum;
}
getSum(1, 2, 3); // 6
getSum(1, 2, 3, 4, 5); // 15
```

만약, 매개변수 길이를 3개로 고정시키고 싶으면 튜플 타입을 이용하면 된다.

```ts
functino getSum(...rest: [number, number, number]) {
    let sum = 0;
    rest.forEach((it) => (sum += it));
    return sum;
}
```
