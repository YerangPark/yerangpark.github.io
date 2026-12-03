# JavaScript

<NoteList topic="javascript" />

## 면접 질문 {#questions}

::: info 앞으로 정리할 질문
- this와 바인딩
- 프로토타입과 상속
- 이벤트 루프와 비동기
- 모듈 시스템
:::

### 실행 컨텍스트와 스코프 {#execution-context-scope}

#### 실행 컨텍스트란 무엇인가요? {#execution-context}

::: details 답변 보기
코드가 실행되는 데 필요한 정보(변수, 함수 선언, `this`, 바깥 스코프 참조)를 담아 두는 환경입니다.
전역 코드가 시작될 때 전역 실행 컨텍스트가, 함수가 호출될 때마다 함수 실행 컨텍스트가 만들어져 **콜 스택**에 쌓이고, 실행이 끝나면 빠집니다.
:::

#### 호이스팅이란 무엇인가요? {#hoisting}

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

#### 클로저란 무엇이고 어디에 쓰나요? {#closure}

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

---

## 공부 노트 {#notes}

### JavaScript 노트 {#javascript-notes}

<p class="note-desc">자바스크립트를 쓰면서 새로 알게 된 문법과 동작, 웹 기초.</p>

#### 단축 평가 {#js-short-circuit-evaluation}

<!-- <p class="section-date">2023-02-10</p> -->

```js
var str = ''; // Falsy값.

var length = str && str.length;
// 문자열의 길이를 참조하지 못함 ㅠㅠ
console.log(length); // ''
```

##### 논리 연산자를 사용한 단축 평가

논리합(||) 또는 논리곱(&&) 연산자 표현식의 평가 결과는 불리언 값이 아닐 수도 있다.

논리합 또는 논리곱 연산자 표현식은 언제나 2개의 피연산자 중 어느 한 쪽으로 평가된다.

아래 예제가 이번 포스팅의 핵심이다.

```js
'Cat' && 'Dog' // -> "Dog"
'Cat' || 'Dog' // -> "Cat"
```

단축평가는 표현식을 평가하는 도중에 평가 결과가 확정된 경우 나머지 평가 과정을 생략하는 것을 말한다.

###### 논리곱 연산자 단축 평가

논리곱 연산자는 두 개의 피연산자가 모두 true로 평가될 때 true를 반환하므로, 좌항에서 우항으로 평가가 진행된다.

그리고 논리 연산의 결과를 결정하는 **두 번째 피연산자가 표현식의 평가 결과를 결정**한다.

###### 논리합 연산자 단축 평가

논리합 연산자는 두 개의 피연산자 중 하나만 true로 평가되어도 true를 반환한다.

논리합 연산자도 좌항에서 우항으로 평가가 진행된다.

그리고 논리 연산의 결과를 결정하는 **첫 번째 피연산자가 표현식의 평가 결과를 결정**한다.

##### 사용 예제

###### 1. 쉬운 예시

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

###### 2. 변수가 null, undefined 일 때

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

###### 3. 매개변수 기본값 설정할 때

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

##### 옵셔널 체이닝 연산자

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

##### null 병합 연산자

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

#### 구조 분해 할당 {#js-destructuring}

<!-- <p class="section-date">2023-11-05</p> -->

구조 분해 할당은 구조화된 배열과 같은 이터러블 또는 객체를 destructuring하여 1개 이상의 변수에 개별적으로 할당하는 것을 말한다. 배열과 같은 이터러블 또는 객체 리터럴에서 필요한 값만 추출하여 변수에 할당할 때 유용하다.

##### in ES5

**ES5**에서 구조화된 배열을 디스트럭처링하여 1개 이상의 변수에 할당하는 방법은 다음과 같다.

```js
var arr = [1, 2, 3];

var one   = arr[0];
var two   = arr[1];
var three = arr[2];

console.log(one, two, three); // 1 2 3
```

##### in ES6

ES6의 배열 디스트럭처링 할당은 배열의 각 요소를 배열로부터 추출하여 1개 이상의 변수에 할당한다. 이 때 **배열 디스트럭처링 할당의 대상(할당문의 우변)은 이터러블이어야 하며, 할당 기준은 배열의 인덱스다**. 즉 순서대로 할당된다.

```js
const arr = [1, 2, 3];
const [one, two, three] = arr;
console.log(one, two, three); // 1 2 3
```

배열 디스트럭처링 할당을 위해서는 할당 연산자 왼쪽에 값을 할당받을 변수를 선언해야 한다. 이 때 변수를 배열 리터럴 형태([ ... ])로 선언한다.

배열 디스트럭처링 할당의 기준은 배열의 인덱스라서 순서대로 할당된다. 이 때 변수의 개수와 이터러블의 요소 개수(우변의 요소 개수)가 반드시 일치할 필요는 없다.

---

#### forEach()에서 break가 안 된다면 some()과 every() {#js-foreach-break-some-every}

<!-- <p class="section-date">2025-03-21</p> -->

PS중 forEach()에서 **break****를 사용할 수 없다는 사실**을 깨달았다.<br>이를 해결하기 위해 <strong>some()과 every()</strong>를 알아봤다

##### some()과 every()란?

자바스크립트 배열 메서드 중 하나로, 배열의 각 요소를 순회하면서 **특정 조건을 만족하는지 검사**하는 역할을 한다.<br>둘 다 **콜백 함수를 실행하며, Boolean 값을 반환**한다.

| **메서드** | **설명** |
| --- | --- |
| some(callback) | 배열 요소 중 **하나라도** 조건을 만족하면 true 반환 |
| every(callback) | 배열 요소가 **모두** 조건을 만족해야 true 반환 |

---

##### 📌 some() 사용법

some()은 배열 요소 중 **하나라도** **주어진 조건을 만족**하면 즉시 **true****를 반환**하고 순회를 멈춘다.

```js
const numbers = [1, 3, 7, 10, 12];

// 요소 중 10보다 큰 값이 있는지 확인
const hasLargeNumber = numbers.some(num => num > 10);

console.log(hasLargeNumber); // true (12가 조건을 만족)
```

###### some()의 특징

- true를 만나면 **즉시 실행 종료**
- **빈 배열**에서는 무조건 false 반환

```js
[].some(el => el > 10); // false
```

---

##### 📌 every() 사용법

every()는 배열 요소가 **모두** **조건을 만족해야 true****를 반환**한다.<br>하나라도 조건을 만족하지 않으면 즉시 false를 반환하고 순회를 멈춘다.

```js
const numbers = [2, 4, 6, 8, 10];

// 모든 요소가 짝수인지 확인
const allEven = numbers.every(num => num % 2 === 0);

console.log(allEven); // true (모든 숫자가 짝수)
```

###### every()의 특징

- **false****를 만나면 즉시 실행 종료**
- **빈 배열에서는 무조건** **true** **반환**

```js
[].every(el => el > 10); // true
```

---

##### 결론

| **메서드** | **역할** | **실행 종료 조건** |
| --- | --- | --- |
| some() | 하나라도 조건을 만족하면 true 반환 | 조건을 만족하는 요소를 찾으면 종료 |
| every() | 모든 요소가 조건을 만족해야 true 반환 | 하나라도 조건을 만족하지 않으면 종료 |

---

#### 초기화된 배열 만들기 {#js-init-array}

<!-- <p class="section-date">2025-03-21</p> -->

두 가지 방법이 있는데, 주의할 점도 있다 꼭 끝까지 읽어보자.

##### 1. `Array.from()` 방식

```js
const arr = Array.from({ length: 10 }, () => 0);
```

###### 유연한 초기화가 가능하다

```yaml
Array.from({ length: 10 }, (_, i) => i); // [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
```

##### 2. `Array()` 방식

```js
const arr = Array(10).fill(0);
```

###### `Array()`의 주의할 점

객체나 배열과 같이 참조가 가능한 타입으로 fill을 하게 되면, **참조값 하나가 전체 요소에 fill**된다.<br>그래서 <strong>한 요소의 값만 바꿔도 전체가 바뀐다.</strong>

```js
const arr = Array(3).fill({});
arr[0].a = 1;
console.log(arr); // [ { a: 1 }, { a: 1 }, { a: 1 } ]
// 같은 객체를 참조함 (얕은 복사)
```

반대로 `Array.from()`을 사용하면 각 요소가 독립적이라서 참조값도 대입해서 사용할 수 있다.

---

#### async/await과 예전 방식 비교 {#async-await}

<!-- <p class="section-date">2025-03-24</p> -->

async와 await은 비동기 코드를 작성하고 처리하는 방식을 간단하고 직관적으로 만들어주는 문법이다. ES8(ES2017)에서 도입되었으며, Promise를 사용한 비동기 처리보다 가독성과 사용성을 크게 개선했다.

##### 구 방식

###### XHttpRequest 방식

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

###### Promise 방식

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

##### 개선 버전

###### async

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

###### await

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

###### 조합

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

#### MIME과 MIME 타입, 뭐가 다를까? {#mime-type}

<!-- <p class="section-date">2025-04-15</p> -->

![](/assets/img/tistory/2025-04-15-mime-type/img.png)

웹 개발을 하다 보면 `Content-Type: application/json` 같은 헤더를 자주 보게 되는데, 여기서 말하는 **MIME 타입**은 뭘 의미하고, **MIME**와는 어떤 관계일까 궁금해졌다. **MIME와 MIME 타입의 개념 차이와 역할**을 정리할 것이다.

---

##### MIME란?

> MIME (Multipurpose Internet Mail Extensions)<br>원래는 이메일에서 텍스트 외에 이미지, 오디오, 파일 등을 첨부할 수 있게 만든 표준 규약이다.

- 초기 이메일 시스템은 <strong>텍스트(ASCII 문자)</strong>만 전송 가능했음
- MIME을 통해 이메일 본문에 **파일, 이미지, 비디오 등을 첨부**할 수 있게 됨
- 이후 이 구조가 유용해서, **HTTP 같은 웹 프로토콜에서도 널리 사용**됨

---

##### MIME 타입이란?

> MIME의 표준 형식을 따라 콘텐츠의 종류를 표현하는 문자열

MIME 타입은 **서버가 클라이언트에게 “이건 어떤 종류의 데이터야~”라고 알려주는 역할**을 한다.

###### 📌 MIME 타입 형식

```js
<type>/<subtype>
```

###### 📌 예시

| MIME 타입 | 설명 |
| --- | --- |
| `text/plain` | 일반 텍스트 |
| `text/html` | HTML 문서 |
| `application/json` | JSON 데이터 |
| `image/png` | PNG 이미지 |
| `video/mp4` | MP4 동영상 |

---

##### MIME과 MIME 타입의 관계

| 항목 | 설명 |
| --- | --- |
| **MIME** | 텍스트 외 다양한 콘텐츠 전송을 위한 **전체 프로토콜/표준** |
| **MIME 타입** | MIME 표준 내에서 정의된 **개별 콘텐츠의 형식** |
| **관계** | MIME 타입은 MIME의 **핵심 요소 중 하나**로, 콘텐츠의 종류를 명시 |

---

##### 실제 사용 예 (HTTP)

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

---

#### 모던 자바스크립트 27장: 배열 요점 정리 {#modern-js-ch27-array}

<!-- <p class="section-date">2025-04-16</p> -->

##### 배열이란?

- 배열이란 여러개의 값을 순차적으로 나열한 자료구조.
- 배열의 값은 요소(element)라고 부름.
- 배열은 length 프로퍼티를 가짐
- 배열은 배열 리터럴, Array 생성자 함수, Array.of, Array.from 메서드로 생성할 수 있음.

##### 자바스크립트 배열은 배열이 아니다

- 자료구조에서 말하는 배열은 동일한 크기의 메모리 공간이 빈틈없이 연속적으로 나열된 자료구조를 말함.

- 이러한 배열을 **밀집 배열**이라고 함.

- 하지만 자바스크립트의 배열은

  - 배열의 요소를 위한 각각의 메모리 공간은 동일한 크기를 갖지 않아도 되며
  - 연속적으로 이어져있지 않을 수도 있다.

- 이렇게 연속적이지 않은 배열을 **희소 배열**이라고 한다.

- 자바스크립트의 배열은 일반적인 배열의 동작을 흉내낸 **특수한 객체**이다.

- 배열의 요소는 사실 프로퍼티 값이다.

- 어떤 타입의 값이라도 배열의 요소가 될 수 있다.

###### 일반적인 배열과 자바스크립트 배열의 장단점

- 일반적인 배열은 인덱스로 요소에 빠르게 접근하지만, 삽입과 삭제 시에는 비효율적이다.
- 자바스크립트 배열은 해시테이블로 구현된 객체이므로, 인덱스로 요소에 접근하는 경우 느리지만, **요소를 삽입 삭제하는 경우 일반 배열보다 빠르다**.
- 인덱스로 배열에 요소에 접근할 때 일반적인 배열보다 느릴 수 밖에 없는 단점을 보완하려고
- 일반 객체보다는 더 배열처럼 동작하도록 최적화하긴 했다.

##### length 프로퍼티와 희소 배열

- length 프로퍼티에 임의의 숫자 값을 명시적으로 할당할 수 있다.

  - 기존 length값보다 작은 값을 할당하면 배열의 길이가 줄어든다.
  - 큰 값을 할당하면 배열의 길이가 늘어나진 않고, 희소 배열이 된다.

- **큰 값을 할당한 뒤** console.log로 찍어보면 `[1, empty * 2]`와 같이 있는 듯 보이지만, **실제 배열에는 아무런 변함이 없다**. 값 없이 비어있는 요소를 위해 메모리 공간을 확보하지 않고, 빈 요소를 생성하지도 않는다.

- 희소 배열은 요소가 연속적이지 않고, 일부가 비어있는 배열이다.

- 희소 배열은 length와 배열 요소의 개수가 일치하지 않는다. length가 개수보다 항상 ㅋ다.

- 되도록 사용하지 않는 것이 좋다.

- 배열에는 같은 타입의 요소를 연속적으로 위치시키는 것이 최선이다.

##### 배열 생성

- `new Array()` : 전달된 인수가 2개 이상이거나, 숫자가 아닌 경우 인수를 요소로 갖는 배열 생성

- `Array.of()` : ES6 도입, 전달된 인수가 1개이고, 숫자이더라도 배열 생성 가능

- `Array.from()` : ES6 도입, 유사 배열 객체 또는 이터러블 객체를 인수로 전달받아 배열로 변환하여 반환.

  - 두번째 인수로 전달한 콜백함수를 통해 **값을 만들면서 요소를 채울 수 있음**.
  - `(_, i) => i` 를 콜백으로 전달하면 요소 값으로 인덱스에 해당하는 값이 할당됨.

##### 배열 요소의 삭제(delete와 splice)

- delete 연산자로 삭제하면 배열은 희소 배열이 된다. length값도 변하지 않는다.

- 따라서, Array.prototype.splice를 사용하자.

  - `arr.splice(1, 1);` arr[1]부터 1개의 요소를 제거

##### 배열 메서드

- 결과물을 반환하는 패턴이 두 가지이다.

  - 원본 배열을 직접 변경하는 메서드 : mutator method
  - 원본 배열 직접 변경 안하고, 새로운 배열 생성하여 반환하는 메서드 : accessor method

###### Array.prototype.indexOf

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

###### Array.prototype.push ⭐️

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

###### Array.prototype.concat

- 인수로 전달된 값들을 원본 배열의 마지막 요소로 추가한 새로운 배열을 반환
- 원본 배열은 변경되지 않음

###### Array.prototype.splice

- 원본 **배열의 중간에 요소를 추가**하거나, 중간에 있는 요소를 **제거**하는 경우 사용

- 매개변수

  1. 제거 시작 인덱스
  2. 제거할 요소의 개수
  3. 삽입할 요소들의 목록

- 두 번째 인수를 0으로 지정하면 아무런 요소도 제거하지 않고 세 번째 요소를 삽입함.

- 두 번째 인수를 생략하면 첫 번째 인수로 전달된 시작 인덱스부터 모든 요소를 제거함.

- 세 번째 요소를 전달하지 않으면 제거만 함.

###### Arrray.prototype.slice

- 인수로 전달된 범위의 요소들을 **복사하여 배열로 반환**함.
- 원본 배열은 변경되지 않음
- 첫 번째 인수로 전달받은 인덱스부터 모든 요소를 복사하여 배열로 반환함.
- 인수를 모두 생략하면 원본 배열의 복사본을 생성하여 반환함. (얕은 복사)

###### Array.prototype.join

- 원본 배열의 모든 요소를 문자열로 변환한 후, 구분자로 연결한 문자열을 반환함.
- 기본 구분자는 `,` 콤마다.

###### Array.prototype.reverse

- reverse 메서드는 순서를 반대로 뒤집는다.
- 원본 배열이 변경된다.

###### Array.prototype.fill

- 인수로 전달받은 값을 배열의 처음부터 끝까지 요소로 채운다.

###### Array.prototype.includes

- 특정 요소가 포함되어 있는지 확인하여 true 또는 false를 반환한다.

###### Array.prototype.flat

- ES10(2019)에서 도입되었다.

- 인수로 전달한 깊이만큼 재귀적으로 배열을 평탄화한다.

- 평탄화할 깊이를 인수로 전달할 수 있는데, 생략하면 기본값은 1이다. `Infinity`를 주면 모두 평탄화한다.

  ```js
  [1, [2, [3, [4]]]].flat(); // -> [1, 2,[3, [4]]]
  [1, [2, [3, [4]]]].flat(2); // -> [1, 2, 3, [4]]
  [1, [2, [3, [4]]]].flat().flat(); // -> [1, 2, 3, [4]]
  [1, [2, [3, [4]]]].flat(Infinity); // -> [1, 2, 3, 4]
  ```

##### 배열 고차 함수

- 고차함수

  - 함수를 인수로 전달받거나 함수를 반환하는 함수
  - JS의 함수는 일급 객체이므로 함수를 갚처럼 인수로 전달, 반환이 가능함.
  - 외부 상태의 변경이나 가변 데이터를 피하고 **불변성을 지향**하는 함수형 프로그래밍에 기반을 둠.

- 함수형 프로그래밍

  - 순수 함수와 보조 함수의 조합을 통해 로직 내에 존재하는 **조건문과 반복문을 제거**하여 복잡성을 해결하고 **변수의 사용을 억제**하여 상태 변경을 피하려는 프로그래밍 패러다임.

- ✏️ 특히 배열에서는 매우 유용한 고차함수들을 제공하기 때문에 알아두면 좋다!

###### Array.prototype.sort

- 원본 배열을 직접 변경하여 정렬된 배열을 반환한다.
- 기본적으로 오름차순이다.
- 내림차순으로 정렬하려면 `reverse`메서드를 사용해서 뒤집어야 한다.

###### 🚨 주의할 점!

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

###### 객체의 정렬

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

###### Array.prototype.forEach

- 자신을 호출한 배열을 순회하면서 수행해야 할 처리를 콜백 함수로 전달받아 반복 호출한다.

- 콜백함수는 일만 함수로 호출되므로, 내부의 this는 undefined를 가리킨다. (클래스 내부의 모든 코드에서는 암묵적으로 strict mode가 적용되기 때문이다.)

  - this를 사용하고 싶다면 직접 전달해주거나, 화살표 함수를 사용하면 된다. 화살표 함수를 쓰자.
  - 화살표 함수를 사용하면 상위 스코프의 this를 그대로 참조한다.

- break, continue문을 사용할 수 없다.

- 희소 배열의 경우 존재하지 않는 요소는 순회 대상에서 제외된다. (map, filter, reduce도 마찬가지다.)

- for문에 비해 성능은 떨어지지만, 가독성은 더 좋다. 높은 성능이 필요한 경우가 아니면 forEach 메서드를 쓰는 것을 권장한다.

###### Array.prototype.map

- 배열의 보든 요소를 순회하며 콜백 함수를 실행하고, 그 반환값들로 구성된 새로운 배열을 반환한다.
- 요소값을 다른 값으로 매핑한 새로운 배열을 생성하기 위한 고차함수다.
- forEach와 동일하게 this 접근은 명시해주어야 하니 화살표 함수를 쓰자.

###### Array.prototype.filter

- 콜백 함수의 반환값이 true인 요소로만 구성된 새로운 배열을 반환한다.
- forEach, map과 동일하게 this 접근은 명시해주어야 하니 화살표 함수를 쓰자.

###### Array.prototype.reduce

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

---

### TypeScript 노트 {#typescript-notes}

<p class="note-desc">타입스크립트를 공부하며 정리한 노트. 기본 타입부터 타입 호환성, 타입 가드, 서로소 유니온까지.</p>

#### key-value 데이터에 타입 붙이기: 인덱스 시그니처 {#ts-index-signature}

<!-- <p class="section-date">2025-04-03</p> -->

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

##### 인덱스 시그니처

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

###### 주의할 점 1

단, 인덱스 시그니처는 타입에 명시한 규칙을 위반하지만 않으면 모두 허용한다.

그래서 아래와 같이 **텅 비어도** 규칙은 위반하지 않았으므로, 에러를 표시하지 않게 된다.

```ts
const countryCodes: CountryCodes = {
  // 텅..
};
```

###### 주의할 점 2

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

#### enum 열거형 사용하기 {#ts-enum}

<!-- <p class="section-date">2025-04-04</p> -->

이전 회사에서 enum을 굉장히 많이 서서 그런지 enum에 대한 갈구가 있었는데 TS에 enum타입이 있었구나!

##### 숫자형 enum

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

##### 문자형 enum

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

##### TS를 빌드해서 JS가 되면서 enum이 제거되면 버그가 발생하는거 아니야?

아니다. TS를 빌드해도 enum은 JS에 객체 형태로 남아있게 된다.

![](/assets/img/tistory/2025-04-04-ts-enum/img.png)

---

#### any, unknown 타입 {#ts-any-unknown}

<!-- <p class="section-date">2025-04-04</p> -->

##### any 타입

- 자바스크립트처럼 어떤 타입이든지 변수에 담을 수 있게 하려면 'any' 타입을 사용하면 된다.
- number값이 들어있어도, string 관련 메서드도 자유롭게 사용할 수 있게 된다.
- 반대로, **모든 타입의 값에 any 타입의 값을 대입할 수 있다**.
- 치트키 같은 타입이다. 근데 문제가 안발생하냐? -> NO! 문제가 💥**런타임에 발생**💥한다. (최악의 상황)
- 쓰지 말자.

##### unknown 타입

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

#### 타입 호환성: 업캐스팅과 다운캐스팅 {#ts-upcasting-downcasting}

<!-- <p class="section-date">2025-04-11</p> -->

타입스크립트의 타입은 집합이다.

예를 들어 number 타입의 경우 10, 1.5, -1, Infinity와 같은 숫자를 모두 포함한다.

그런데 만약 타입에 10이라고 적는다면? 10이라는 값만 가질 수 있는 타입이 된다. 이를 **number literal type**이라고 부른다.

number literal 타입은 number타입에 포함되는 구조라서 number타입은 **슈퍼타입**, number literal타입은 **서브타입**이라고 부를 수 있다.

##### 타입 호환성

![](/assets/img/tistory/2025-04-11-ts-upcasting-downcasting/img.png)

타입 호환 시에 주의할 점은 슈퍼타입에 서브타입을 대입할 순 있지만, 서브타입에 슈퍼타입을 대입할 수 없다는 점이다. 마치 정사각형은 사각형이지만, 사각형 모두가 정사각형은 아닌 것처럼 말이다.

---

#### 객체 타입의 값을 변경할 때 주의사항: 불변성 {#ts-immutability}

<!-- <p class="section-date">2025-04-16</p> -->

##### 불변성

불변성이란 **데이터가 최초 생성된 후 그 상태를 변경할 수 없는 성질**이다. 불변성을 지키는 것은 예측이 가능하고, 안정적인 코드를 만드는데 중요하다. 그런데, 객체와 배열같은 참조 타입은 **가변적**이다. 예를 들어, 객체의 프로퍼티 값을 변경할 수 있다. 다음과 같이 말이다.

- `person.name = "yerang"`

만약 불변성을 유지하고 싶다면, 객체의 프로퍼티를 직접 변경하지 않고 **새로운 객체를 생성하는 방식**을 사용해야 한다. 예를 들면 다음과 같다.

```ts
const person = { name: "yerang", age: 27 };

// 불변성 유지
const updatedPerson = { ...person, age: 28 };
```

추가적으로 스프레드 연산자, `Object.assign()`, `Object.freeze()`와 같은 내장 기능을 활용하거나, Immutable js와 같은 도구를 활용할 수 있다.

##### 불변성을 유지하면 성능 측면에서 안좋지 않나?

업데이트마다 새로운 객체를 생성해야 하므로 메모리 비용이 약간 증가할 수 있다. 하지만 이 비용은 일반적으로 무시할만한 수준이고, 불변성 유지는 <strong>장기적으로 유지보수성과 안정성을 크게 향상시킨다.</strong>

그리고, <strong>불변성은 데이터의 변경 흐름을 추적하기 쉽게 만들어준다.</strong> 가변 데이터를 이곳저곳에서 수정해가며 사용하면 데이터가 언제, 어디서 변경되었는지 파악하기 어렵다. 반면에, 불변성을 지키면 데이터 변경이 항상 새로운 객체 생성을 통해 이루어지므로 변경 지점을 명확하게 추적할 수 있다.

---

#### 객체 타입 간 호환성 {#ts-object-compatibility}

<!-- <p class="section-date">2025-04-22</p> -->

##### 객체에도 슈퍼타입이 있다.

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

##### 초과 프로퍼티 검사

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

#### 타입 단언 {#ts-type-assertion}

<!-- <p class="section-date">2025-04-22</p> -->

##### 타입 단언이 뭘까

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

##### 초과 프로퍼티에서도 유용!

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

##### 타입 단언의 규칙

- A가 B의 슈퍼타입이거나
- A가 B의 서브타입이어야 한다.

```ts
let num1 = 10 as never;   // ✅ 10은 never의 슈퍼타입 (업 캐스팅)
let num2 = 10 as unknown; // ✅ 10은 unknown의 슈퍼타입 (업 캐스팅)

let num3 = 10 as string;  // ❌ number와 string 타입은 슈퍼-서브 관계가 아니다. 겹치지 않는다.
let num3 = 10 as unknown as string; // ✅ 다중 단언을 이용하면 통과한다. 근데 쓰지말자.
```

##### const 단언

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

##### Non null 단언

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

#### instanceof와 in 타입 가드 {#ts-type-guard}

<!-- <p class="section-date">2025-04-28</p> -->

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

##### instanceof 타입가드

instanceof를 이용하면 <strong>내장 클래스 타입을 보장할 수 있는 타입가드를 만들 수 있다.</strong>

그러나 `Instanceof`는 **내장 클래스 또는 직접 만든 클래스에만 사용이 가능**한 연산이다. 따라서 직접 만든 타입(예시에서는 `Person`)과 함께 사용할 수 없다.

##### in 타입 가드

우리가 직접 만든 타입과 함께 사용하려면 다음과 같이 in 연산자를 이용해야 한다.

특정 프로퍼티가 포함되어있는지 확인할 수 있지만 해당 객체 자체의 존재 여부는 확인하지 않기 때문에 `value &&` 를 붙여서 확인해주어야 한다.

---

#### 서로소 유니온 타입: 묶어서 선언할 때 유의할 점 {#ts-discriminated-union}

<!-- <p class="section-date">2025-04-28</p> -->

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

#### 함수 타입 {#ts-function-type}

<!-- <p class="section-date">2025-05-27</p> -->

함수 타입은 어떤 "타입의" 매개변수를 받고, 어떤 "타입의" 결과값을 반환하는지 표현한다.<br>반환값 타입은 생략해도 알아서 추론하기 때문에 생략해도 괜찮다.

```ts
function func(a: number, b: number) {
    return a + b;
}
```

##### 화살표 함수의 타입

일반 함수에서와 동일하게 반환값 타입은 생략해도 알아서 추론하기 때문에 생략해도 괜찮다.

```ts
const add = (a: number, b: number): number => a + b;
```

##### 필수 매개변수와 선택적 매개변수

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

##### 가변 길이 매개변수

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
