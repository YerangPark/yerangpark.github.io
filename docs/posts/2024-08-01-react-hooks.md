---
title: "[React] 훅 정리"
date: 2024-08-01 22:11:48 +09:00
tags: [React]
migratedFrom: tistory
---

# [React] 훅 정리

훅은 함수 컴포넌트 안의 상태나 라이프 사이클을 다루기 위한 기능이다. 다루는 대상이나 기능에 따라 여러 종류가 있다. 훅의 도입에 따라 클래스 컴포넌트와 동등한 기능을 가진 함수 컴포넌트를 기술할 수 있게 됐다. 컴포넌트 안의 상태와 로직을 훅으로 추출한다. 이에 따라 컴포넌트 코드를 깔끔하게 유지할 수 있어 코드 재사용성을 높일 수 있다.

### 상태 훅

---

#### `useState`

하나의 새로운 상태를 작성한다. 업데이트 함수를 호출하면 상태가 바뀌고, 훅이 있는 컴포넌트는 다시 그려진다.

```bash
const [상태, 업데이트_함수] = useState(초기 상태)
```

업데이트 함수를 호출할 때 인수로 값 뿐만 아니라 함수를 호출할 수 있다. 함수를 전달하면 함수의 반환값이 다음 상태가 된다. 또한 해당 함수에는 현재 상태가 들어간다.

함수를 이용하면 현재 상태에서 1을 증가시키는 코드를 짤 수 있다.

```jsx
업데이트_함수((현재_상태) => 현재_상태 + 1)
```

#### `useReducer`

복잡한 상태 전이를 간단하게 기술할 수 있다. useState보다 복잡한 용도에 적합하다.<br>useState에서는 업데이트 함수에 다음 상태를 직접 전달했지만, useReducer에서는 업데이트 함수(dispatch)에 action이라 불리는 데이터를 전달한다.

```jsx
reducer(현재_상태, action) {
    return 다음_상태
}
const [현재_상태, dispatch] = useReducer(reducer, reducer_초기_상태)
```

#### 간단한 예제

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

### 메모이제이션 훅

---

#### `useMemo`

리액트의 컴포넌트는 다음 시점에 다시 그려지는데,

- props나 내부 상태가 업데이트 됐을 때
- 컴포넌트 안에서 참조하는 Context 값이 업데이트 됐을 때
- 부모 컴포넌트가 다시 그려졌을 때

화면 그리기가 자식에게 전파되는 것을 막기 위해 메모이제이션 컴포넌트를 사용한다. 이를 사용하면 props나 context값이 바뀌지 않은 경우에는 부모 컴포넌트에 의한 화면 다시 그리기가 발생하지 않는다.

메모이제이션 컴포넌트는 함수 컴포넌트를 memo 함수로 감싸서 작성한다.

#### 예제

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

#### `useCallback`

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

#### `useMemo`

`useMemo`는 값을 메모이제이션한다. 값이 필요할 때만 계산하여 성능을 최적화하는 데 도움을 준다. 예를 들어, 무거운 계산이 필요한 작업을 수행할 때 사용하면 좋다.

첫 번째 인수는 값을 생성하는 함수, 두 번째 인수에는 의존 배열을 전달한다. useCallback과 마찬가지로 컴포넌트를 그릴 때 의존 배열을 비교한다. 의존 배열의 값이 이전에 그릴 때와 다른 경우에는 함수를 실행하고, 그 결과를 새로운 값으로 메모에 저장한다.

```jsx
// num이 변경될 때만 factorial을 계산함
const factorial = useMemo(() => factorialCalc(num), [num]);
```

### 부가 작용 훅(그리기와는 직접적인 관계가 없는 처리)

---

#### `useEffect`

`useEffect()`를 사용하면 props나 state가 업데이트되고, 다시 그리기가 완료된 후 처리가 실행된다. 의존 배열을 지정해서, 특정 데이터가 변화할 때만 처리하도록 설정할 수 있다. 주로 데이터 가져오기, DOM 조작의 용도로 쓰인다.

#### `useLayoutEffect`

`useLayoutEffect`는 DOM이 업데이트 된 후, 화면에 실제로 그려지기 전에 실행된다.

`useEffect`로 값을 읽어 화면에 표시해주는 경우, 리로드 할 때마다 잠깐동안 US표기로 표시되어 살짝 이상하게 보일 수 있는데, `useLayoutEffect`를 사용하면 초기화면 반영 이전에 데이터를 읽어 뿌려주므로 해결이 가능하다.

단, `useLayoutEffect`로 실행하는 처리는 동기적으로 실행되어, 무거운 처리 실행 시 화면 그리기가 지연되므로 주의해야한다.

### Context를 위한 훅

---

#### `useContext`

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

### ref 훅

---

#### `useRef`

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

#### `useImperativeHandle`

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

### 그 외 훅

---

#### 커스텀훅

리액트에서 개발자가 자신의 로직을 재사용할 수 있도록 만든 훅이다. 리액트의 내장 훅을 조합하여 새로운 훅을 만들어 여러 컴포넌트에서 동일한 로직을 재사용할 수 있게 해준다.

#### `useDebugValue`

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
