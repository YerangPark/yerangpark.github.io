---
title: "[비동기] async, await과 구 방식 비교"
date: 2025-03-24 14:00:18 +09:00
tags: [JavaScript]
migratedFrom: tistory
---

# [비동기] async, await과 구 방식 비교

async와 await은 비동기 코드를 작성하고 처리하는 방식을 간단하고 직관적으로 만들어주는 문법이다. ES8(ES2017)에서 도입되었으며, Promise를 사용한 비동기 처리보다 가독성과 사용성을 크게 개선했다.

## 구 방식

### XHttpRequest 방식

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

### Promise 방식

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

## 개선 버전

### async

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

### await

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

### 조합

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
