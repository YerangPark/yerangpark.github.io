---
title: "[React] useRef는 뭐고, 언제 쓸까"
date: 2025-04-16 18:04:23 +09:00
tags: [React]
migratedFrom: tistory
---

# [React] useRef는 뭐고, 언제 쓸까

검색창에 검색어를 입력했을 때 자동완성을 띄워주는 다음과 같은 UI를 개발중이었다.

![](/assets/img/tistory/2025-04-16-react-useref/img.png)

검색창에서 포커스가 아웃되면 드롭다운된 자동완성 리스트를 안보이게 만들어줘야 했다.

하지만 검색창 컴포넌트와 자동완성 리스트 컴포넌트는 각기 다른 컴포넌트로 분리되어있다.

내가 스스로 구현 방안에 대한 생각해본 결과는 아래와 같다.

1. 부모 컴포넌트에 isFocused라는 상태값을 하나 만들어두고
2. 검색창 컴포넌트에서 onFocus시에 isFocused를 true로,
3. onBlur시에 isFocused를 false로 바꿔준다.

하지만 LLM에게 물어봤을 때, useRef를 사용하는 방법으로 안내를 해주었다. 공부를 위해 useRef가 뭔지 부터, 내가 떠올린 방법과 useRef를 사용하는 방법은 어떻게 다른지 탐구해보려고 한다.

## useRef란

- useRef는 react의 훅 중 하나로, DOM 요소에 직접 접근할 수 있게 해준다.
- 값이 변경되어도 리렌더링을 하지 않는다. <strong>(useState와 다른 점)</strong>

## 내가 생각한 방법과 어떻게 다른가?

### 1. useRef + addEventListener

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

### 2. onFocus, onBlur props 전달

```ts
<input onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} />
```

- 해당 Input 요소에 대해서만 focus와 blur로만 판단하기 때문에, <strong>자동완성 영역을 클릭해도 자동완성 리스트가 사라진다.</strong>

## 추가로 useRef를 활용 가능한 사례

1. 버튼 클릭했을 때 input에 포커싱하기
2. 렌더링에 영향을 받지 않고 값을 저장하기 때문에, 렌더링 시점마다 state는 새로운 값으로 바뀌므로 이전 값을 비교하기 어려울 때 렌더링 이전 값을 저장해둘 수 있음
3. 드래그 도중 마우스 위치를 추적해야 할 때 (state로 하면 너무 자주 렌더링되기 때문에!)
