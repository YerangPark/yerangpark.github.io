---
title: "forEach()에서 break가 안된다면 some()과 every()"
date: 2025-03-21 11:03:50 +09:00
tags: [JavaScript]
migratedFrom: tistory
---

# forEach()에서 break가 안된다면 some()과 every()

PS중 forEach()에서 **break****를 사용할 수 없다는 사실**을 깨달았다.<br>이를 해결하기 위해 <strong>some()과 every()</strong>를 알아봤다

## some()과 every()란?

자바스크립트 배열 메서드 중 하나로, 배열의 각 요소를 순회하면서 **특정 조건을 만족하는지 검사**하는 역할을 한다.<br>둘 다 **콜백 함수를 실행하며, Boolean 값을 반환**한다.

| **메서드** | **설명** |
| --- | --- |
| some(callback) | 배열 요소 중 **하나라도** 조건을 만족하면 true 반환 |
| every(callback) | 배열 요소가 **모두** 조건을 만족해야 true 반환 |

---

## 📌 some() 사용법

some()은 배열 요소 중 **하나라도** **주어진 조건을 만족**하면 즉시 **true****를 반환**하고 순회를 멈춘다.

```js
const numbers = [1, 3, 7, 10, 12];

// 요소 중 10보다 큰 값이 있는지 확인
const hasLargeNumber = numbers.some(num => num > 10);

console.log(hasLargeNumber); // true (12가 조건을 만족)
```

### some()의 특징

- true를 만나면 **즉시 실행 종료**
- **빈 배열**에서는 무조건 false 반환

```js
[].some(el => el > 10); // false
```

---

## 📌 every() 사용법

every()는 배열 요소가 **모두** **조건을 만족해야 true****를 반환**한다.<br>하나라도 조건을 만족하지 않으면 즉시 false를 반환하고 순회를 멈춘다.

```js
const numbers = [2, 4, 6, 8, 10];

// 모든 요소가 짝수인지 확인
const allEven = numbers.every(num => num % 2 === 0);

console.log(allEven); // true (모든 숫자가 짝수)
```

### every()의 특징

- **false****를 만나면 즉시 실행 종료**
- **빈 배열에서는 무조건** **true** **반환**

```js
[].every(el => el > 10); // true
```

---

## 결론

| **메서드** | **역할** | **실행 종료 조건** |
| --- | --- | --- |
| some() | 하나라도 조건을 만족하면 true 반환 | 조건을 만족하는 요소를 찾으면 종료 |
| every() | 모든 요소가 조건을 만족해야 true 반환 | 하나라도 조건을 만족하지 않으면 종료 |
