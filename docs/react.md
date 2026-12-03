# React

## 목차

[[toc]]

## 기술 질문 {#questions}

### 컴포넌트와 상태 {#react-basics}

#### 리액트에서 컴포넌트란 무엇인가요? {#fe-48 .q}

컴포넌트는 **화면의 한 부분을 담당하는 UI 단위**로, 자신의 마크업·스타일·동작을 한데 묶어 두고 여러 곳에서 조립해 쓰는 블록입니다. 지금은 대부분 **함수형 컴포넌트 + Hooks**로 작성합니다.

- 입력은 **props**, 내부 기억은 **state**, 출력은 JSX입니다. 같은 입력이면 같은 UI를 돌려주는 것이 이상적입니다.
- 작은 컴포넌트를 **조합(composition)** 해서 큰 화면을 만들기 때문에 재사용과 유지보수가 쉬워집니다.

**설계할 때 신경 쓰는 점**

- **책임을 하나로**: 데이터 가져오기, 비즈니스 로직, 표현(UI)이 한 컴포넌트에 몰리지 않게 커스텀 훅이나 하위 컴포넌트로 나눕니다.
- **인터페이스(props) 설계**: 특정 도메인 데이터에 묶이지 않도록 필요한 값과 콜백만 받게 하고, `children`이나 합성 패턴으로 확장 여지를 둡니다.
- **상태의 위치**: 상태는 그것을 쓰는 컴포넌트들의 가장 가까운 공통 부모에 둡니다.
- **성능**: 렌더링이 무거운 부분은 분리해서 리렌더 범위를 좁힙니다.
- 다만 정답은 상황마다 다르므로, 지나친 추상화보다는 **현재 요구사항에 맞는 수준**으로 나누는 것이 중요합니다.

##### 추가 학습 자료

- [토스ㅣSLASH 22 - Effective Component 지속 가능한 성장과 컴포넌트](https://www.youtube.com/watch?v=fR8tsJ2r7Eg)
- [[10분 테코톡] 호프의 프론트엔드에서 컴포넌트](https://www.youtube.com/watch?v=aAs36UeLnTg)

#### jsx란 무엇이며, 이는 자바스크립트에서 어떻게 변환되나요? {#fe-113 .q}

JSX는 **JavaScript 안에서 HTML처럼 생긴 문법으로 UI 구조를 표현하게 해주는 문법 확장**입니다. 브라우저가 바로 이해하지 못하므로 Babel·SWC 같은 도구가 **함수 호출 코드로 변환**한 뒤 실행됩니다.

```jsx
// 작성한 코드
const card = <Card title="공지">내용</Card>;

// 변환 결과 (React 17+ 자동 런타임)
import { jsx as _jsx } from 'react/jsx-runtime';
const card = _jsx(Card, { title: '공지', children: '내용' });
```

- 결과물은 실제 DOM이 아니라 **React 엘리먼트(평범한 JS 객체)** 입니다. React는 이 객체 트리를 비교해 필요한 부분만 DOM에 반영합니다.
- 표현식이므로 `{}` 안에 변수, 삼항 연산자, `map` 등을 넣을 수 있습니다.
- **React 전용이 아닙니다.** 변환 대상 함수(pragma)만 바꾸면 Preact, Solid, Vue 등에서도 JSX를 쓸 수 있습니다.

**왜 최상위 요소가 하나여야 하나요?**

- JSX 하나는 함수 호출 하나, 즉 **값 하나**로 바뀝니다. 함수가 값 두 개를 그냥 나란히 반환할 수 없듯이 형제 태그 두 개를 그대로 return할 수 없습니다.
- 불필요한 `<div>`를 늘리고 싶지 않다면 **Fragment**(`<>...</>`)로 감싸면 됩니다.

##### 추가 학습 자료

- [[react.dev] JSX로 마크업 작성하기](https://ko.react.dev/learn/writing-markup-with-jsx#why-do-multiple-jsx-tags-need-to-be-wrapped)

#### 리액트의 props와 state에 대해서 설명해주세요 {#fe-6 .q}

**props**는 부모가 넘겨주는 **외부 입력값**이고, **state**는 컴포넌트가 **스스로 소유하고 바꾸는 내부 값**입니다. 둘 다 바뀌면 리렌더링을 일으킨다는 점은 같지만, "누가 바꿀 수 있느냐"가 다릅니다.

- **props**: 읽기 전용입니다. 자식은 받은 값을 그대로 쓰거나 가공해서 보여줄 뿐 직접 수정하지 않습니다.
- **state**: `useState`/`useReducer`로 만들고 setter로만 갱신합니다. 갱신하면 해당 컴포넌트와 하위 트리가 다시 렌더링됩니다.

**props를 자식이 바꾸면 안 되는 이유**

- React는 **단방향 데이터 흐름**을 따릅니다. 데이터의 주인이 한 곳(부모)이어야 값이 어디서 바뀌었는지 추적하기 쉽고, 같은 컴포넌트를 어디에 꽂아도 똑같이 동작합니다.
- 자식이 props 객체를 직접 바꾸면 부모의 state와 화면이 어긋나고, React도 변경을 감지하지 못합니다.

**자식이 값을 바꿔야 한다면**

값을 부모의 state로 두고, **바꾸는 함수를 props로 내려주는**(상태 끌어올리기) 방식을 씁니다.

```jsx
function Parent() {
  const [name, setName] = useState('');
  return <NameInput value={name} onChange={setName} />;
}

function NameInput({ value, onChange }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}
```

#### 리액트의 Controlled Component와 Uncontrolled Component의 차이점에 대해서 설명해주세요 {#fe-7 .q}

입력값의 **단일 진실 공급원(source of truth)이 React state인지, DOM인지**에 따라 나뉩니다.

- **Controlled**: `value`를 state로 묶고 `onChange`에서 state를 갱신합니다. 매 입력마다 React가 값을 알고 있으므로 **실시간 검증, 포맷팅(전화번호 하이픈 등), 다른 필드와의 연동**이 쉽습니다. 대신 키 입력마다 리렌더가 일어납니다.
- **Uncontrolled**: 값은 DOM이 들고 있고, 필요할 때 `ref`나 `FormData`로 꺼내 읽습니다. 초기값은 `defaultValue`로 줍니다. 코드가 짧고 리렌더가 적으며, `<input type="file">`처럼 원래 제어할 수 없는 요소에도 씁니다.

```jsx
// Controlled
const [email, setEmail] = useState('');
<input value={email} onChange={(e) => setEmail(e.target.value)} />;

// Uncontrolled
const emailRef = useRef(null);
const submit = () => console.log(emailRef.current.value);
<input ref={emailRef} defaultValue="" />;
```

**언제 무엇을 쓰나요?**

- 제출 시점에만 값이 필요하고 필드가 단순하다면 **Uncontrolled**로 충분합니다. (React 19의 form `action`도 `FormData` 기반이라 이 방식과 잘 맞습니다.)
- 입력 중에 유효성 메시지를 보여주거나, 값에 따라 UI가 바뀌어야 하면 **Controlled**가 적합합니다.
- 필드가 많은 폼은 React Hook Form처럼 비제어 방식을 기반으로 성능을 챙기는 라이브러리를 쓰기도 합니다.

##### 추가 학습 자료

- [[10분 테코톡] 세인의 제어 컴포넌트와 비제어 컴포넌트](https://www.youtube.com/watch?v=PBgQKK6nelo&t=253s)

#### 리액트에서 index를 key값으로 사용하면 안되는 이유에 대해서 설명해주세요 {#fe-21 .q}

key는 React가 리렌더 사이에 **"이 항목이 아까 그 항목인지"를 식별하는 이름표**인데, index는 항목이 아니라 **자리**를 가리키기 때문에 순서가 바뀌면 이름표가 엉뚱한 항목에 붙게 됩니다.

- 맨 앞에 항목을 추가하거나 중간을 삭제·정렬하면 모든 index가 밀립니다. React는 key가 같은 컴포넌트를 "같은 것"으로 보고 **state와 DOM을 재사용**하므로, 입력 중이던 텍스트나 체크 상태가 **다른 항목으로 옮겨 붙는 버그**가 생깁니다.
- 실제로 바뀐 건 하나인데 뒤쪽 항목 전체가 바뀐 것으로 판단돼 **불필요한 업데이트**도 늘어납니다.
- 추가·삭제·재정렬이 전혀 없는 **고정된 목록**이라면 index를 써도 문제는 없습니다.

```jsx
// 앞에 항목을 추가하면 기존 input의 값이 한 칸씩 어긋남
{todos.map((todo, i) => <TodoItem key={i} todo={todo} />)}

// 항목 자체의 고유값 사용
{todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)}
```

**고유한 key를 만드는 방법**

- 가장 좋은 것은 서버/DB가 주는 **id**입니다.
- 없다면 변하지 않는 필드들을 조합하거나, **데이터를 만들 때** `crypto.randomUUID()` 등으로 id를 붙여 둡니다.
- 렌더 중에 `Math.random()`으로 key를 만들면 매번 key가 바뀌어 전부 새로 마운트되므로 피해야 합니다.

##### 추가 학습 자료

- [[Robin Porkorny]Index as a key is an anti-pattern](https://robinpokorny.medium.com/index-as-a-key-is-an-anti-pattern-e0349aece318)
- [[Jeongkuk Seo] 배열의 index를 key로 쓰면 안되는 이유](https://medium.com/sjk5766/react-%EB%B0%B0%EC%97%B4%EC%9D%98-index%EB%A5%BC-key%EB%A1%9C-%EC%93%B0%EB%A9%B4-%EC%95%88%EB%90%98%EB%8A%94-%EC%9D%B4%EC%9C%A0-3ce48b3a18fb)
- [[Stack Overflow] How to create unique keys for React elements?](https://stackoverflow.com/questions/39549424/how-to-create-unique-keys-for-react-elements)

### 렌더링 {#rendering}

#### 컴포넌트는 언제 리렌더링되나요? {#when-rerender .q}

- 자신의 **state가 바뀔 때** (`Object.is`로 비교해 값이 같으면 건너뜁니다)
- **부모가 리렌더링될 때** (props가 바뀌지 않아도 기본적으로 함께 렌더링됩니다)
- 구독 중인 **Context 값이 바뀔 때**

`ref` 값을 바꾸거나 state 객체를 직접 수정하는 것만으로는 리렌더링되지 않습니다.

#### 가상 DOM과 재조정(Reconciliation)을 설명해 주세요. {#reconciliation .q}

React는 렌더링 결과를 가벼운 객체 트리로 만들고, 이전 트리와 비교해 **바뀐 부분만** 실제 DOM에 반영합니다. 이 비교 과정을 재조정이라고 합니다.

- 엘리먼트 타입이 다르면 하위 트리를 통째로 새로 만듭니다.
- 리스트는 `key`로 같은 항목인지 판단합니다. 그래서 인덱스를 key로 쓰면 순서가 바뀔 때 상태가 엉킬 수 있습니다.

##### 추가 학습 자료

- [[React] 재조정 (Reconciliation)](https://ko.legacy.reactjs.org/docs/reconciliation.html)
- [[10분 테코톡] 돔하디의 Virtual DOM](https://www.youtube.com/watch?v=6rDBqVHSbgM)

#### React의 리렌더링 과정에 대해 설명해주세요 {#fe-141 .q}

리렌더링은 **Trigger → Render → Commit** 세 단계로 진행됩니다. 요약하면 "업데이트 요청 → 새 UI 계산 → 바뀐 부분만 DOM에 반영"입니다.

- **Trigger**: `setState`, 부모 리렌더, Context 값 변경 등으로 업데이트가 예약됩니다. 이때 바로 렌더하지 않고 업데이트 큐에 쌓아 둡니다.
- **Render**: React가 해당 컴포넌트 함수를 다시 호출해 새 엘리먼트 트리를 만들고, 이전 트리와 비교(**재조정, reconciliation**)해 무엇이 바뀌었는지 계산합니다. 이 단계에서는 **DOM을 건드리지 않습니다.**
- **Commit**: 계산된 변경 사항만 실제 DOM에 적용하고, ref 연결과 layout effect를 실행합니다. 이후 브라우저가 화면을 그리고 `useEffect`가 실행됩니다.

**setState를 부를 때마다 리렌더링되나요?**

아닙니다. React 18부터는 **자동 배칭**으로 같은 작업 안에서 발생한 여러 업데이트를 모아 **한 번만** 렌더합니다. 또 새 값이 이전 값과 `Object.is`로 같으면 렌더를 건너뛸 수 있습니다.

```jsx
const onSave = async () => {
  await save();
  setSaving(false);
  setToast('저장됨'); // 두 업데이트가 묶여 렌더 1회
};
```

##### 추가 학습 자료

- [[react.dev] 렌더링 그리고 커밋](https://ko.react.dev/learn/render-and-commit)
- [[react.dev] state 업데이트 큐](https://ko.react.dev/learn/queueing-a-series-of-state-updates)

#### 리액트의 render phase와 commit phase에 대해서 설명해주세요 {#fe-12 .q}

React의 렌더링은 **무엇을 바꿀지 계산하는 render phase**와 **실제로 DOM에 반영하는 commit phase**로 나뉩니다.

- **render phase**
  - 컴포넌트 함수를 호출해 새 트리를 만들고 이전 Fiber 트리와 비교해 변경 목록을 준비합니다.
  - 부수 효과가 없는 **순수한 계산**이어야 합니다. 그래서 동시성 렌더링에서는 이 단계를 **중단·재시작·폐기**할 수 있습니다. (StrictMode가 렌더를 두 번 돌려 보는 것도 이 때문입니다.)
- **commit phase**
  - 준비된 변경을 DOM에 한 번에 적용합니다. 사용자가 중간 상태를 보지 않도록 **동기적으로, 끊기지 않고** 실행됩니다.
  - DOM 반영 → ref 연결 → `useLayoutEffect` 실행 → 브라우저 페인트 → `useEffect` 실행 순으로 이어집니다.

**두 단계를 나눠서 얻는 이점**

- 계산(render)은 우선순위에 따라 미루거나 버릴 수 있어서, 입력 같은 급한 업데이트가 들어오면 그것부터 처리할 수 있습니다.
- 반영(commit)은 완성된 결과만 한 번에 적용하므로 **화면이 반쯤 바뀐 상태로 보이지 않고** 일관성이 유지됩니다.
- 따라서 render 단계에 API 호출이나 구독 같은 부수 효과를 넣으면 여러 번 실행될 수 있으니, 이런 작업은 이벤트 핸들러나 effect로 옮겨야 합니다.

#### 리액트의 Batching Update에 대해서 설명해주세요 {#fe-139 .q}

배칭은 **짧은 시간 안에 발생한 여러 state 업데이트를 모아 한 번의 리렌더로 처리**하는 최적화입니다. 업데이트마다 렌더하면 중간 상태가 그려지고 비용도 커지기 때문입니다.

- 업데이트는 즉시 반영되지 않고 큐에 쌓였다가, 현재 작업이 끝난 뒤 **한꺼번에 계산**됩니다.
- 그래서 `setCount(count + 1)`을 세 번 호출해도 같은 `count`를 기준으로 계산되어 1만 늘어납니다. 이전 값에 이어서 계산하려면 `setCount(c => c + 1)` 같은 **업데이터 함수**를 씁니다.

**React 18 자동 배칭과의 차이**

- **React 17 이하**: React 이벤트 핸들러 안에서만 배칭됐습니다. `setTimeout`, Promise `then`, 네이티브 `addEventListener` 콜백 안의 업데이트는 하나하나 따로 렌더됐습니다.
- **React 18+**: `createRoot`를 쓰면 **어디서 발생했든** 같은 틱의 업데이트를 자동으로 묶습니다.

```jsx
fetchUser().then((user) => {
  setUser(user);
  setLoading(false);
  // 17: 렌더 2회 / 18+: 렌더 1회
});
```

- 드물게 업데이트 직후 DOM을 바로 읽어야 한다면 `flushSync`로 배칭에서 빼낼 수 있습니다.

##### 추가 학습 자료

- [리액트 배칭의 모든 것](https://yozm.wishket.com/magazine/detail/2493/)
- [리액트 공식 문서](https://ko.react.dev/learn/queueing-a-series-of-state-updates)

#### 리액트에서 컴포넌트가 불필요하게 리렌더링되는 상황을 방지하기 위한 방법을 설명해 주세요 {#fe-41 .q}

먼저 **리렌더 원인을 줄이는 구조**를 잡고, 그래도 비싼 부분에만 **메모이제이션**을 적용하는 순서로 접근합니다.

- **상태를 필요한 곳 가까이 두기**: 입력값처럼 자주 바뀌는 state를 상위에 두면 형제 트리까지 다시 렌더됩니다. 쓰는 컴포넌트 안으로 내리면 범위가 줄어듭니다.
- **children으로 넘기기**: 자주 바뀌는 래퍼가 무거운 자식을 `children`으로 받으면, 래퍼가 리렌더돼도 자식 엘리먼트는 재사용됩니다.
- **`React.memo`**: props가 얕은 비교로 같으면 렌더를 건너뜁니다.
- **`useCallback` / `useMemo`**: memo된 자식에 넘기는 함수·객체의 참조를 유지하거나, 비싼 계산 결과를 재사용합니다.
- **Context 쪼개기**: 값이 자주 바뀌는 Context는 분리하거나 selector 기반 상태 라이브러리를 사용합니다.
- **React DevTools Profiler**로 실제로 느린 컴포넌트를 찾은 뒤 손대는 것이 원칙입니다.

```jsx
const Row = memo(function Row({ item, onSelect }) { /* ... */ });

const handleSelect = useCallback((id) => setSelected(id), []);
```

**메모이제이션은 많이 할수록 좋은가요?**

아닙니다. 이전 값 저장(메모리)과 의존성 비교도 비용이고, 의존성을 잘못 적으면 오래된 값을 쓰는 버그가 생깁니다. memo되지 않은 자식에 넘기는 콜백을 `useCallback`으로 감싸는 것은 효과가 거의 없습니다. 측정해서 병목인 곳에만 쓰는 것이 좋고, **React Compiler**를 도입하면 이런 메모이제이션 상당 부분을 자동으로 처리해 줍니다.

#### 리액트에서 성능 최적화를 위해 적용할 수 있는 방법들을 설명해주세요 {#fe-8 .q}

React 성능 최적화는 크게 **불필요한 렌더링 줄이기**와 **불러오는 코드·데이터 줄이기** 두 방향으로 접근합니다.

- **리렌더 범위 줄이기**: state를 쓰는 곳 가까이에 두고, 무거운 영역은 컴포넌트로 분리합니다.
- **메모이제이션**: `React.memo`로 props가 같은 컴포넌트의 렌더를 건너뛰고, `useMemo`·`useCallback`으로 비싼 계산 결과나 함수 참조를 유지합니다. (React Compiler를 쓰면 상당 부분 자동화됩니다.)
- **코드 스플리팅**: `React.lazy` + `Suspense`로 당장 필요 없는 컴포넌트를 별도 청크로 나눠 필요할 때 불러옵니다.
- **긴 목록 가상화**: 수천 개 행은 react-window 같은 도구로 보이는 부분만 렌더합니다.
- **동시성 기능**: `useTransition`, `useDeferredValue`로 무거운 업데이트의 우선순위를 낮춰 입력 반응성을 지킵니다.

**코드 스플리팅은 언제 쓰나요?**

- 번들이 커져 **초기 로딩(LCP, TTI)이 느려질 때**, 첫 화면에 필요한 코드만 먼저 받게 합니다.
- **라우트 단위**: 페이지별로 쪼개는 것이 가장 효과가 큽니다.
- **조건부로 쓰이는 무거운 UI**: 모달, 차트, 에디터처럼 사용자가 특정 행동을 해야 보이는 부분에 적합합니다.

```jsx
const Chart = lazy(() => import('./Chart'));

<Suspense fallback={<Spinner />}>
  {showChart && <Chart data={data} />}
</Suspense>
```

##### 추가 학습 자료

- [[10분 테코톡] 앨버의 리액트 렌더링 최적화](https://www.youtube.com/watch?v=1YAWshEGU6g)

### 훅 {#react-hooks-questions}

#### 왜 useState를 조건문 안에서 사용하면 안 되나요? {#fe-85 .q}

React는 Hook을 이름이 아니라 **호출 순서**로 구분하기 때문입니다. 조건문 안에서 호출하면 렌더마다 순서가 달라져 state가 엉뚱한 Hook에 연결됩니다.

- 컴포넌트마다 Hook 상태가 **순서대로 늘어선 목록(연결 리스트)** 으로 저장됩니다. 첫 번째 `useState` 호출은 첫 번째 칸, 두 번째 호출은 두 번째 칸을 읽는 식입니다.
- 어떤 렌더에서 조건 때문에 Hook 하나가 빠지면 그 뒤의 Hook들이 **한 칸씩 당겨져** 다른 칸의 값을 읽게 됩니다.

```jsx
function Profile({ isAdmin }) {
  if (isAdmin) {
    const [role, setRole] = useState('admin'); // 칸 0 (조건부)
  }
  const [name, setName] = useState('');        // isAdmin이 바뀌면 칸 0/1이 뒤섞임
}
```

- 그래서 Hook은 **컴포넌트(또는 커스텀 훅) 최상단에서, 매 렌더 같은 순서로** 호출해야 합니다. 조건이 필요하면 Hook 안에서 분기하거나, 조건부로 렌더되는 하위 컴포넌트로 분리합니다.
- `eslint-plugin-react-hooks`의 `rules-of-hooks` 규칙이 이를 잡아 줍니다.
- 예외로 React 19의 `use`는 조건문 안에서 호출할 수 있습니다.

##### 추가 학습 자료

- [[React] Hook의 규칙](https://ko.legacy.reactjs.org/docs/hooks-rules.html)
- [[d5br5.dev] React useState 동작 원리 이해하기](https://d5br5.dev/blog/deep_dive/react_useState_understanding)

#### useRef는 언제 사용하나요? {#fe-63 .q}

`useRef`는 `{ current }` 형태의 **변경 가능한 상자**를 만들어 주는 Hook으로, 리렌더가 일어나도 같은 객체가 유지되고 **값을 바꿔도 리렌더를 일으키지 않습니다.**

- **DOM 요소 참조**: JSX의 `ref` 속성에 연결하면 커밋 이후 `current`에 실제 DOM 노드가 들어갑니다. 포커스, 스크롤 이동, 요소 크기 측정, 외부 라이브러리(차트·지도) 초기화에 씁니다.
- **렌더와 무관한 값 보관**: 타이머 id, 이전 값, 최신 콜백, "이미 요청했는지" 같은 플래그처럼 화면에 보여줄 필요는 없지만 렌더 간에 기억해야 하는 값을 담습니다.

```jsx
function SearchBox() {
  const inputRef = useRef(null);
  const debounceId = useRef(null);

  const onChange = (e) => {
    clearTimeout(debounceId.current);
    debounceId.current = setTimeout(() => search(e.target.value), 300);
  };

  return (
    <>
      <input ref={inputRef} onChange={onChange} />
      <button onClick={() => inputRef.current.focus()}>검색창으로</button>
    </>
  );
}
```

- 렌더 중에 `ref.current`를 읽거나 쓰면 결과를 예측하기 어려우므로, **이벤트 핸들러나 effect 안에서** 다루는 것이 원칙입니다.
- 화면에 반영돼야 하는 값이라면 ref가 아니라 state를 써야 합니다.

##### 추가 학습 자료

- [[React 공식 문서] useRef](https://ko.react.dev/reference/react/useRef)
- [[별코딩] React Hooks에 취한다 - useRef 완벽 정리 1# 변수 관리](https://www.youtube.com/watch?v=VxqZrL4FLz8)

#### 리액트에서 변수 관리 시 useRef를 사용하는 것은 let을 사용하는 것과 어떤 차이가 있나요? {#fe-100 .q}

핵심 차이는 **리렌더 후에도 값이 살아남느냐**입니다. 컴포넌트 안의 `let`은 함수가 다시 호출될 때마다 새로 만들어지지만, `useRef`의 값은 React가 컴포넌트 인스턴스에 붙여 보관하므로 유지됩니다.

| | 컴포넌트 안 `let` | `useRef` | `useState` |
| --- | --- | --- | --- |
| 리렌더 후 값 유지 | X (초기화) | O | O |
| 값 변경 시 리렌더 | X | X | O |

- 그래서 **타이머 id, 이전 값, 구독 객체**처럼 렌더 간에 기억해야 하지만 화면에는 영향을 주지 않는 값은 `useRef`에 둡니다. `let`에 저장하면 다음 렌더에서 사라져 cleanup에서 타이머를 지울 수 없습니다.

**그럼 컴포넌트 바깥에 `let`을 두면 되지 않나요?**

값은 유지되지만 권장되지 않습니다.

- 모듈 변수는 **모든 인스턴스가 공유**합니다. 같은 컴포넌트를 두 번 렌더하면 서로의 값을 덮어씁니다.
- React가 모르는 값이라 변경해도 화면이 갱신되지 않고, 언마운트돼도 정리되지 않아 **예측하기 어렵습니다.**
- SSR에서는 서버 프로세스 안에서 **여러 사용자 요청 간에 값이 공유**되는 위험도 있습니다.

인스턴스마다 독립적인 값이 필요하다면 `useRef`나 `useState`를 쓰는 것이 맞습니다.

##### 추가 학습 자료

- [Mastering React's useRef Hook: A Deep Dive](https://dev.to/samabaasi/mastering-reacts-useref-hook-a-deep-dive-1548)
- [[ZeroCho TV] useRef와 let 변수의 차이를 아시나요?](https://www.youtube.com/watch?v=dz8-fdIEFPw)

#### useEffect가 호출되는 시점에 대해 설명해 주세요 {#fe-34 .q}

`useEffect`는 **렌더 결과가 화면에 커밋된 뒤** 실행되며, 언제 다시 실행될지는 **의존성 배열**이 결정합니다.

- **마운트 후**: 첫 렌더가 커밋되고 나면 effect 본문이 실행됩니다. 구독, 이벤트 등록, 외부 시스템 연결 등을 여기서 합니다.
- **의존성이 바뀐 렌더 후**: 이전 effect의 **cleanup이 먼저 이전 값으로 실행**되고, 그다음 effect가 새 값으로 다시 실행됩니다.
- **언마운트 시**: 마지막 cleanup이 실행되어 리스너 제거, 타이머 해제, 구독 취소 등을 합니다.

| 두 번째 인자 | 실행 시점 |
| --- | --- |
| 생략 | 매 렌더 후 |
| `[]` | 마운트 후 1회 (cleanup은 언마운트 시) |
| `[a, b]` | 마운트 후 + `a`나 `b`가 바뀐 렌더 후 |

```jsx
useEffect(() => {
  const conn = connect(roomId);
  return () => conn.disconnect(); // roomId가 바뀌거나 언마운트될 때
}, [roomId]);
```

- 보통 브라우저가 화면을 그린 **뒤에** 실행되므로 페인트를 막지 않습니다.
- 개발 모드 StrictMode에서는 cleanup이 제대로 작성됐는지 확인하려고 마운트 직후 **setup → cleanup → setup**을 한 번 더 실행합니다.

##### 추가 학습 자료

- [[React] effect 정리가 업데이트 시마다 실행되는 이유](https://ko.legacy.reactjs.org/docs/hooks-effect.html#explanation-why-effects-run-on-each-update)
- [[React] 외부 시스템과 연결](https://ko.react.dev/reference/react/useEffect#connecting-to-an-external-system)

#### useEffect와 useLayoutEffect의 차이점에 대해서 설명해주세요 {#fe-23 .q}

둘 다 커밋 이후에 실행되지만, `useLayoutEffect`는 **DOM 반영 직후·브라우저가 화면을 그리기 전에 동기적으로**, `useEffect`는 **화면을 그린 뒤에** 실행된다는 점이 다릅니다.

- **실행 순서**: DOM 업데이트 → `useLayoutEffect` → 브라우저 페인트 → `useEffect`
- **`useLayoutEffect`**: 실행이 끝날 때까지 페인트가 막힙니다. 그래서 **요소 크기·위치를 측정해 곧바로 레이아웃을 조정**해야 할 때(툴팁 위치 계산, 스크롤 복원 등) 쓰면 사용자는 조정된 결과만 보게 되어 **깜빡임이 없습니다.**
- **`useEffect`**: 페인트를 막지 않아 반응성이 좋습니다. 데이터 요청, 구독, 로깅 등 **화면 배치에 직접 관여하지 않는 작업**의 기본 선택입니다.

```jsx
function Tooltip({ targetRect, children }) {
  const ref = useRef(null);
  const [top, setTop] = useState(0);

  useLayoutEffect(() => {
    const { height } = ref.current.getBoundingClientRect();
    setTop(targetRect.top - height - 8); // 그려지기 전에 위치 확정
  }, [targetRect]);

  return <div ref={ref} style={{ position: 'absolute', top }}>{children}</div>;
}
```

- `useLayoutEffect` 안의 작업이 무거우면 화면이 그만큼 늦게 그려지므로, **기본은 `useEffect`**, 시각적 깜빡임이 보일 때만 `useLayoutEffect`로 바꿉니다.
- 서버 렌더링 환경에서는 레이아웃 정보가 없어 실행되지 않습니다.

##### 추가 학습 자료

- [[F-Lab] React의 useEffect와 useLayoutEffect 이해하기](https://f-lab.kr/insight/understanding-useeffect-and-uselayouteffect-in-react-20240618?gad_source=1&gclid=Cj0KCQiAs5i8BhDmARIsAGE4xHxS3kYk36u3puO4sBg1VUM0jPwZPrMBYk7CUGUq3wzBdt6Md0nOxRcaAgVjEALw_wcB)

#### 부모·자식 컴포넌트와 useEffect가 있는 코드의 로그 출력 순서를 설명해주세요 {#fe-144 .q}

핵심 규칙은 **렌더(함수 본문)는 부모 → 자식**, **effect는 커밋 후 자식 → 부모** 순서이며, 업데이트 때는 **이전 effect의 cleanup이 전부 먼저** 실행된 뒤 새 effect가 실행된다는 것입니다.

```jsx
function Cart() {
  const [items, setItems] = useState([]);
  console.log('A: Cart 렌더');

  useEffect(() => {
    console.log('B: Cart effect');
    return () => console.log('C: Cart cleanup');
  }, [items]);

  return (
    <>
      <button onClick={() => setItems((prev) => [...prev, '사과'])}>담기</button>
      <Badge count={items.length} />
    </>
  );
}

function Badge({ count }) {
  console.log('D: Badge 렌더');

  useEffect(() => {
    console.log('E: Badge effect');
    return () => console.log('F: Badge cleanup');
  }, [count]);

  return <span>{count}</span>;
}
```

**마운트 시: A → D → E → B**

- 렌더 단계에서 `Cart`가 먼저 호출되고, 반환한 JSX 안의 `Badge`가 이어서 호출됩니다.
- 커밋 후 effect는 **트리의 안쪽(자식)부터** 실행되므로 `Badge`의 E가 `Cart`의 B보다 먼저 찍힙니다.

**버튼 클릭 시: A → D → F → C → E → B**

- `items`가 바뀌어 `Cart`가 다시 렌더되고, `count`가 바뀐 `Badge`도 다시 렌더됩니다.
- 커밋 후 React는 의존성이 바뀐 effect들의 **cleanup을 모두 먼저**(자식 → 부모) 실행하고, 그다음 **새 effect를 모두**(자식 → 부모) 실행합니다.
- 만약 `Badge`의 의존성이 `[]`였다면 F와 E는 찍히지 않고 A → D → C → B가 됩니다.

참고로 개발 모드 StrictMode에서는 렌더와 마운트 effect가 한 번씩 더 실행되므로 로그가 중복되어 보입니다.

### 에러 처리와 동시성 {#react-error-concurrency}

#### 리액트의 Strict Mode에 대해서 설명해주세요 {#fe-11 .q}

`StrictMode`는 **개발 중에만 동작하는 검사 도구**로, 렌더링이 순수한지, effect 정리가 제대로 되는지, 더 이상 권장되지 않는 API를 쓰는지를 미리 드러내 줍니다. 화면에 아무것도 그리지 않고 프로덕션 빌드에는 영향이 없습니다.

- **렌더를 두 번 호출**: 컴포넌트 본문, `useState`/`useMemo` 초기화 함수, 업데이터 함수 등을 한 번 더 실행합니다. 렌더 중에 외부 값을 바꾸는 등 **순수하지 않은 코드**가 있으면 결과가 달라져 버그가 드러납니다.
- **effect를 마운트 → 해제 → 재마운트**: setup 직후 cleanup과 setup을 한 번 더 실행해 **cleanup 누락**(중복 구독, 해제되지 않은 타이머 등)을 찾아냅니다. 화면 이탈 후 복귀나 Fast Refresh 상황을 흉내 내는 것입니다.
- **레거시 API 경고**: `componentWillMount` 같은 안전하지 않은 생명주기 메서드, 문자열 ref, `findDOMNode` 등 사용 시 경고합니다.

```jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

**두 번씩 실행되면 성능에 문제가 없나요?**

개발 모드에서만 일어나는 동작이라 프로덕션 성능과는 무관합니다. 오히려 두 번 실행해서 문제가 생긴다면 실제 서비스에서도 잠재적인 버그라는 신호이므로 코드를 고쳐야 합니다.

##### 추가 학습 자료

- [FE 재남 - [React 공식문서 reference] #6-3. ＜StrictMode＞](https://www.youtube.com/watch?v=UoMdirFwFsU)

#### Error Boundary가 무엇이며, 이를 사용하는 이유는 무엇인가요? {#fe-39 .q}

Error Boundary는 **자식 트리에서 렌더링 중 던져진 에러를 잡아 그 영역만 대체 UI로 바꿔 주는 컴포넌트**입니다. 없으면 렌더 에러 하나로 React가 전체 트리를 언마운트해 **흰 화면**이 됩니다.

- 클래스 컴포넌트에서 `static getDerivedStateFromError`(대체 UI로 전환할 state 설정)와 `componentDidCatch`(에러 로깅)를 구현해 만듭니다. 함수형 API는 아직 없어 보통 `react-error-boundary` 라이브러리를 씁니다.
- 잡는 범위: 자식의 **렌더링, 생명주기, 생성자**에서 발생한 에러
- 못 잡는 범위: 이벤트 핸들러, `setTimeout`/Promise 등 비동기 콜백, 서버 렌더링, Boundary 자신의 에러
- 페이지 전체, 위젯 단위 등 **여러 단계로 배치**하면 한 부분이 깨져도 나머지는 계속 쓸 수 있습니다.

```jsx
<ErrorBoundary fallback={<p>댓글을 불러오지 못했습니다.</p>}>
  <Comments postId={id} />
</ErrorBoundary>
```

**선언적으로 처리한다는 것의 의미**

- 각 컴포넌트에서 `try/catch`와 `if (error)` 분기를 직접 작성하는 대신, "이 영역에서 에러가 나면 이 UI를 보여준다"고 **감싸는 구조로 선언**만 합니다.
- 컴포넌트는 정상 흐름만 신경 쓰면 되므로 **비즈니스 로직과 에러 처리가 분리**되고, JSX 구조만 봐도 에러가 어디까지 격리되는지 한눈에 보여 유지보수가 쉬워집니다. `Suspense`가 로딩을 다루는 방식과 같은 발상입니다.

##### 추가 학습 자료

- [[리액트 공식문서] error boundary로 렌더링 오류 포착하기](https://ko.react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [[카카오 엔터테인먼트] 정호일님 - React의 Error Boundary를 이용하여 효과적으로 에러 처리하기](https://fe-developers.kakaoent.com/2022/221110-error-boundary/)

#### React의 Error Boundary는 왜 비동기 에러를 잡지 못하나요? {#fe-147 .q}

Error Boundary는 **React가 렌더링하는 도중에 던져진 에러**만 잡을 수 있는데, 비동기 콜백은 **렌더링이 이미 끝난 뒤 별도의 태스크에서** 실행되기 때문입니다.

- React는 컴포넌트를 렌더할 때 내부적으로 에러를 감싸고 있다가, 에러가 나면 가장 가까운 Boundary를 찾아 대체 UI로 전환합니다.
- `setTimeout`, `fetch().then()` 같은 콜백은 렌더 호출 스택이 다 비워진 후 이벤트 루프에 의해 실행됩니다. 이때 던진 에러는 React의 렌더 흐름 바깥에 있어 Boundary까지 전달되지 않습니다. (이벤트 핸들러도 같은 이유로 잡히지 않습니다.)

**어떻게 처리하나요?**

- 비동기 코드 안에서 `try/catch`로 잡아 에러 state로 UI를 분기합니다.
- 잡은 에러를 **state에 넣고 다음 렌더에서 다시 throw**하면 Boundary가 처리할 수 있습니다.
- TanStack Query의 `throwOnError`, React 19의 `use(promise)`처럼 **렌더 중에 에러를 던져 주는** 도구를 쓰면 Suspense·Error Boundary와 자연스럽게 연결됩니다.

```jsx
const [, setState] = useState();

const load = async () => {
  try {
    await fetchData();
  } catch (e) {
    setState(() => { throw e; }); // 렌더 중에 던져져 Boundary가 잡음
  }
};
```

##### 추가 학습 자료

- [[행복한 시지프] ErrorBoundary 가 포착할 수 없는 에러와 그 이론적 원리 분석](https://happysisyphe.tistory.com/66)
- [[React] 에러 경계의 소개](https://ko.legacy.reactjs.org/docs/error-boundaries.html#introducing-error-boundaries)

#### useEffect를 이용하여 로딩 상태 관리하는 방법과 Suspense를 활용하는 방법에 대한 차이점을 설명해주세요 {#fe-43 .q}

기존 방식은 **컴포넌트가 스스로 로딩 상태를 들고 분기**하는 명령형 방식이고, `Suspense`는 **"아직 준비 안 됨"을 위로 알리면 바깥의 경계가 대신 로딩 UI를 보여주는** 선언형 방식입니다.

- **useEffect + loading state**: 처음엔 데이터 없이 렌더한 뒤 effect에서 요청하고, `isLoading`·`error`·`data`를 직접 관리합니다. 요청이 여러 개면 조건 분기가 늘어나고, 부모·자식이 차례로 요청하는 **워터폴**이 생기기 쉽습니다.
- **Suspense**: 자식이 데이터를 기다리는 동안 렌더를 "중단"하면 가장 가까운 `<Suspense>`의 `fallback`이 보입니다. 컴포넌트는 **데이터가 있다고 가정하고** 작성하면 되어 코드가 단순해지고, 로딩 UI를 어디서 보여줄지는 경계 배치로 결정합니다.

```jsx
// 기존
if (isLoading) return <Spinner />;
return <Profile user={user} />;

// Suspense
<Suspense fallback={<Spinner />}>
  <Profile /> {/* 내부에서 useSuspenseQuery 또는 use(promise) */}
</Suspense>
```

**Suspense의 단점**

- `fetch`만으로는 동작하지 않고, **Suspense를 지원하는 데이터 소스**(TanStack Query, React 19 `use`, 프레임워크 등)가 필요합니다.
- 경계를 잘못 나누면 스피너가 여러 개 따로 나타났다 사라지는 **어수선한 UI**가 되거나, 반대로 너무 넓게 잡으면 큰 영역이 통째로 가려집니다.
- 한 경계 안의 형제 컴포넌트들이 각자 요청하면 순차 요청이 될 수 있어 **prefetch 등 데이터 흐름 설계**가 필요합니다.

#### 리액트 동시성 모드(Concurrent Mode)에 관해서 설명해주세요 {#fe-42 .q}

동시성 렌더링은 **렌더링 작업을 잘게 나눠 중간에 멈추거나 버릴 수 있게 하고, 급한 업데이트를 먼저 처리하는 React 18+의 방식**입니다. 과거에는 렌더가 시작되면 끝날 때까지 메인 스레드를 붙잡았지만, 이제는 사용자 입력 같은 작업이 들어오면 무거운 렌더를 잠시 양보할 수 있습니다.

- 업데이트를 **긴급(입력, 클릭)** 과 **비긴급(결과 목록, 화면 전환)** 으로 나누고, 비긴급 렌더는 백그라운드에서 준비했다가 완성되면 커밋합니다.
- 별도 "모드"를 켜는 것이 아니라 `createRoot`를 쓰고 **동시성 기능을 사용한 업데이트에만** 적용됩니다.

**동시성을 활용하는 기능**

- **`useTransition` / `startTransition`**: 특정 state 업데이트를 비긴급으로 표시합니다. `isPending`으로 진행 중 표시도 할 수 있습니다.
- **`useDeferredValue`**: 값의 "지연된 버전"을 만들어, 입력은 즉시 반영하고 무거운 하위 트리는 나중 값으로 렌더합니다.
- **Suspense**와 함께 쓰면 전환 중에 기존 화면을 유지한 채 새 화면을 준비할 수 있습니다.

```jsx
const [query, setQuery] = useState('');
const deferredQuery = useDeferredValue(query);

<input value={query} onChange={(e) => setQuery(e.target.value)} />
<SearchResults query={deferredQuery} />
```

**언제 쓰고, 주의할 점은?**

- 타이핑하며 결과를 필터링하는 검색, 탭·페이지 전환, 큰 차트·목록 갱신처럼 **입력 반응성이 렌더 비용에 밀리는 곳**에 효과적입니다.
- 렌더 자체를 빠르게 해 주지는 않습니다. 근본적으로 느린 렌더는 메모이제이션·가상화로 줄여야 합니다.
- 모든 업데이트를 transition으로 감싸면 화면 반영이 늦어지므로 **필요한 곳에만** 적용합니다. 또 render 단계가 여러 번 실행될 수 있으므로 렌더는 순수해야 합니다.

### 상태 관리와 데이터 패칭 {#react-state-data}

#### 전역 상태 관리 라이브러리는 왜 사용하나요? {#fe-61 .q}

여러 컴포넌트가 함께 쓰는 상태를 **트리 구조와 무관하게 한곳에서 관리하고, 필요한 컴포넌트만 구독**하게 하려고 사용합니다.

- **props drilling 해소**: 멀리 떨어진 컴포넌트가 같은 값을 써야 할 때 중간 컴포넌트들을 거쳐 넘기지 않아도 됩니다.
- **로직 분리**: 상태와 변경 규칙(액션, 스토어 함수)을 컴포넌트 밖으로 빼서 UI는 화면에만 집중하고, 상태 로직은 따로 테스트할 수 있습니다.
- **리렌더 최적화**: Context는 값이 바뀌면 구독자 전부가 리렌더되지만, Zustand·Redux·Jotai 등은 **selector로 필요한 조각만 구독**해 영향 범위를 좁힙니다.
- **디버깅 도구**: 상태 변화 이력을 추적하는 DevTools, 미들웨어(persist 등)를 쓸 수 있습니다.

```js
const useCartStore = create((set) => ({
  items: [],
  add: (item) => set((s) => ({ items: [...s.items, item] })),
}));

const count = useCartStore((s) => s.items.length); // items가 바뀔 때만 리렌더
```

**도입 시 주의할 점**

- 작은 프로젝트에서는 `useState`, 상태 끌어올리기, Context만으로 충분할 수 있어 **오버엔지니어링**이 되기 쉽습니다.
- 서버에서 받아온 데이터는 TanStack Query 같은 **서버 상태 도구**로 관리하고, 전역 스토어에는 진짜 클라이언트 상태만 두는 것이 좋습니다.
- 무엇이든 전역에 넣으면 의존 관계가 흐려지므로, **실제로 여러 곳에서 공유되는 상태**인지 먼저 따져 봅니다.

##### 추가 학습 자료

- [[10분 테코톡] 온스타의 상태관리](https://www.youtube.com/watch?v=jqir73Lourk)
- [[ReactEurope] recoil 제작자의 recoil 설명 영상](https://www.youtube.com/watch?v=_ISAA_Jt9kI&t=125s)
- [[우현민님의 블로그] 전역 상태 관리를 사용하지 않는 7가지 이유](https://velog.io/@woohm402/no-global-state-manager?utm_source=oneoneone)

#### Tanstack Query를 사용하는 이유를 설명해 주세요 {#fe-45 .q}

TanStack Query는 **서버 상태(서버가 원본을 가진 데이터)를 가져오고, 캐싱하고, 최신으로 유지하는 일**을 대신 맡아 주는 라이브러리입니다. 서버 상태는 비동기이고, 다른 사용자에 의해 언제든 바뀔 수 있어 클라이언트 상태와 성격이 다릅니다.

- **캐싱과 중복 제거**: 같은 query key의 요청은 한 번만 보내고, 여러 컴포넌트가 같은 캐시를 공유합니다.
- **자동 갱신**: stale 데이터를 창 포커스·재연결·마운트 시 백그라운드에서 다시 가져와(stale-while-revalidate) 화면은 즉시 보여주고 최신화합니다.
- **상태 관리 코드 감소**: `isPending`, `isError`, `data`, 재시도, 페이지네이션, 무한 스크롤 등을 기본 제공해 `useEffect` + 여러 state로 짜던 코드가 사라집니다.
- **변경 후 동기화**: `useMutation`과 `invalidateQueries`로 관련 데이터를 다시 가져오거나 낙관적 업데이트를 할 수 있습니다.

```jsx
const { data, isPending } = useQuery({
  queryKey: ['todos', userId],
  queryFn: () => fetchTodos(userId),
  staleTime: 60_000,
});
```

**단점과 한계**

- `staleTime`, `gcTime`, invalidate 시점을 잘못 잡으면 **오래된 데이터가 보이거나 요청이 과도**해집니다.
- **query key 설계**, 캐시 무효화 범위 등 익혀야 할 개념이 꽤 있습니다.
- 클라이언트 전용 상태(모달 열림, 폼 입력 등)를 관리하는 도구는 아니므로, 필요하면 Zustand 같은 도구와 함께 씁니다.

##### 추가 학습 자료

- [제작자가 소개하는 Tanstack Query [영문]](https://www.youtube.com/watch?v=seU46c6Jz7E)
- [[HIGHJOON DEV] (번역) Practical React Query](https://highjoon-dev.vercel.app/blogs/1-practical-react-query)

#### tanstack-query에서 stale time과 gc time의 차이점에 대해서 설명해주세요 {#fe-4 .q}

`staleTime`은 **데이터를 언제까지 "최신"으로 믿을지**, `gcTime`은 **아무도 쓰지 않는 캐시를 언제 메모리에서 지울지**를 정합니다. 하나는 refetch 여부, 다른 하나는 캐시 보존 기간에 관한 설정입니다.

- **`staleTime`** (기본 0)
  - 데이터를 받아온 후 이 시간 동안은 **fresh** 상태라, 컴포넌트가 새로 마운트되거나 창에 포커스가 와도 **네트워크 요청 없이 캐시를 그대로** 씁니다.
  - 시간이 지나면 **stale**이 되고, 다음 refetch 트리거 때 캐시를 먼저 보여준 뒤 백그라운드에서 다시 가져옵니다.
- **`gcTime`** (기본 5분, v4까지는 `cacheTime`)
  - 해당 쿼리를 구독하는 컴포넌트가 하나도 없게 된 시점(**inactive**)부터 시간을 잽니다.
  - 그 안에 다시 사용되면 캐시를 즉시 보여줄 수 있고, 시간이 지나면 캐시가 삭제되어 다음엔 처음부터 로딩합니다.

```jsx
useQuery({
  queryKey: ['categories'],
  queryFn: fetchCategories,
  staleTime: 10 * 60 * 1000, // 10분간은 다시 요청하지 않음
  gcTime: 30 * 60 * 1000,    // 안 쓰이게 된 뒤 30분간 캐시 보관
});
```

- 거의 안 바뀌는 데이터(카테고리, 설정)는 `staleTime`을 길게, 자주 바뀌는 데이터는 짧게 둡니다.
- `gcTime`이 `staleTime`보다 짧으면 fresh 기간이 남아 있어도 캐시가 먼저 지워질 수 있으니 보통 `gcTime`을 더 길게 잡습니다.

##### 추가 학습 자료

- [[tanstack-query 공식문서] caching example](https://tanstack.com/query/v5/docs/framework/react/guides/caching)
- [[tanstack-query 공식문서] staleTime property](https://tanstack.com/router/latest/docs/framework/react/api/router/RouteOptionsType#staletime-property)

#### 낙관적 업데이트에 관하여 설명해주세요 {#fe-29 .q}

낙관적 업데이트는 **요청이 성공할 것이라 가정하고 서버 응답 전에 UI부터 바꾸는 기법**입니다. 실패하면 이전 상태로 **롤백**합니다.

- 좋아요, 북마크, 체크리스트 완료처럼 **실패 확률이 낮고 결과가 단순한 동작**에 쓰면 네트워크 지연과 무관하게 즉각적인 반응을 줄 수 있습니다.
- 구현 흐름: 이전 값 백업 → 화면 즉시 변경 → 요청 → 실패 시 백업으로 복구하고 안내 → 성공·실패와 무관하게 서버 데이터로 재동기화
- TanStack Query의 `onMutate`/`onError`/`onSettled`, React 19의 `useOptimistic`으로 구현할 수 있습니다.

```jsx
const [optimisticLiked, setOptimisticLiked] = useOptimistic(liked);

async function toggle() {
  startTransition(async () => {
    setOptimisticLiked(!optimisticLiked); // 즉시 반영
    await toggleLike(postId);             // 실패하면 원래 값으로 돌아감
  });
}
```

**많이 적용할수록 좋을까요?**

아닙니다.

- **결제, 송금, 재고 차감**처럼 틀린 정보가 잠깐이라도 보이면 안 되는 작업에는 부적합합니다. 서버 확인 후 반영하는 것이 신뢰를 지킵니다.
- 실패율이 높은 환경에서는 **화면이 바뀌었다가 되돌아가는 일**이 잦아 오히려 혼란을 줍니다.
- 서버가 값을 가공해서 돌려주는 경우(정렬 순서, 계산 결과 등)는 예측이 어려워 적용하기 까다롭습니다.

##### 추가 학습 자료

- [[Tecoble] 낙관적 업데이트로 사용자 경험을 개선해보자!](https://tecoble.techcourse.co.kr/post/2023-08-15-how-to-improve-ux-with-optimistic-update/)

### Next.js와 렌더링 전략 {#nextjs-questions}

#### 클라이언트 사이드 라우팅이 동작하는 과정에 대해 설명해주세요 {#fe-126 .q}

클라이언트 사이드 라우팅은 **서버에 새 HTML을 요청하지 않고, JavaScript가 URL만 바꾼 뒤 그 경로에 맞는 컴포넌트를 렌더하는 방식**입니다. History API를 이용합니다.

**동작 과정**

- 라우터의 링크 컴포넌트는 실제로 `<a>` 태그를 렌더하지만, 클릭 이벤트에서 `preventDefault()`로 **브라우저의 기본 페이지 이동을 막습니다.**
- 대신 `history.pushState()`로 주소창 URL과 히스토리 스택만 갱신합니다. 이 호출은 요청도, 렌더도 일으키지 않습니다.
- 라우터는 내부 state(현재 location)를 바꿔 리렌더를 일으키고, 새 경로와 매칭되는 라우트의 컴포넌트를 렌더합니다. 레이아웃처럼 공통 부분은 그대로 유지됩니다.
- 뒤로/앞으로 가기를 누르면 브라우저가 `popstate` 이벤트를 발생시키고, 라우터가 이를 구독하고 있다가 바뀐 URL에 맞춰 다시 렌더합니다.
- 새 화면에 필요한 데이터는 JSON API로만 받아오면 되므로 전환이 빠르고 상태(입력값, 스크롤 등)를 유지하기 쉽습니다.

```js
link.addEventListener('click', (e) => {
  e.preventDefault();
  history.pushState(null, '', '/about');
  render(matchRoute(location.pathname));
});

window.addEventListener('popstate', () => render(matchRoute(location.pathname)));
```

- 주의할 점: 사용자가 `/about`에서 **새로고침**하면 서버로 직접 요청이 가므로, 서버가 모든 경로에 `index.html`을 응답하도록(fallback) 설정해야 404가 나지 않습니다.

##### 추가 학습 자료

- [[김정환 블로그] 리액트 라우터 만들기](https://jeonghwan-kim.github.io/dev/2022/05/06/react-router.html)
- [React Rotuer 공식 홈페이지](https://reactrouter.com/home)

#### SSR(Server Side Rendering)에 대해 설명해주세요 {#fe-25 .q}

차이는 **HTML을 어디서 완성하느냐**입니다. SSR은 **서버가 데이터를 채운 HTML을 만들어** 보내고, CSR은 **거의 빈 HTML과 JS 번들을 보낸 뒤 브라우저가 화면을 만듭니다.**

- **CSR**: 첫 화면이 보이려면 JS 다운로드·실행·데이터 요청이 모두 끝나야 해서 초기 표시가 느리고 SEO에 불리하지만, 이후 페이지 전환은 빠르고 서버 부담이 적습니다.
- **SSR**: 응답 HTML에 이미 콘텐츠가 있어 **첫 화면이 빨리 보이고** 크롤러가 내용을 바로 읽을 수 있습니다. React/Next.js에서는 이후 **hydration**으로 이벤트를 연결해 SPA처럼 동작하게 만듭니다.

**SSR의 장점**

- **SEO·링크 미리보기**에 유리합니다. 블로그, 커머스 상품 페이지처럼 검색 노출이 중요한 곳에 적합합니다.
- **FCP/LCP 개선**: 저사양 기기나 느린 네트워크에서도 콘텐츠가 먼저 보입니다.

**SSR의 단점**

- 요청마다 서버가 렌더해야 해서 **서버 비용과 TTFB**가 늘어날 수 있습니다. (정적으로 만들 수 있는 페이지는 SSG/ISR이 낫습니다.)
- 화면은 보이는데 hydration 전이라 **클릭이 안 되는 구간**(보이는 시점과 상호작용 가능 시점의 차이)이 생깁니다.
- 서버/클라이언트 환경 차이(`window` 접근, 날짜·랜덤 값 등)로 **hydration 불일치**를 신경 써야 하고, 구현 복잡도가 올라갑니다.
- 최근에는 Streaming SSR, Server Components로 hydration 부담과 초기 대기 시간을 줄이는 방향으로 발전했습니다.

##### 추가 학습 자료

- [[드림코딩] 서버사이드 렌더링 (개발자라면 상식으로 알고 있어야 하는 개념 정리 ⭐️)](https://www.youtube.com/watch?v=iZ9csAfU5Os)

#### Next.js를 사용하는 이유가 무엇인가요? {#fe-72 .q}

Next.js는 React로 실제 서비스를 만들 때 필요한 **라우팅, 렌더링 전략, 번들링, 최적화를 프레임워크 차원에서 한 번에 제공**하기 때문에 많이 선택됩니다. React는 UI 라이브러리일 뿐이라 이런 것들을 직접 조합해야 합니다.

- **파일 시스템 기반 라우팅**: `app/` 폴더 구조가 곧 URL이 되고, 레이아웃·로딩·에러 UI를 파일 규칙으로 선언합니다.
- **다양한 렌더링 방식**: SSG, SSR, ISR, Streaming을 페이지·컴포넌트 단위로 섞어 쓸 수 있고, **React Server Components**를 기본으로 지원합니다.
- **풀스택 기능**: Route Handler, Server Actions로 별도 백엔드 없이 API와 데이터 변경 로직을 둘 수 있습니다.
- **기본 최적화**: 라우트별 코드 스플리팅, 링크 프리페치, `next/image`, `next/font`, 데이터 캐싱 등을 설정 없이 얻습니다.
- **배포 생태계**: Vercel 등과 결합해 엣지·서버리스 배포가 간편합니다.

**도입할 때의 단점**

- 정해진 규칙과 추상화가 많아 **구조를 자유롭게 바꾸기 어렵고**, 내부 동작(특히 캐싱)이 블랙박스처럼 느껴질 수 있습니다.
- 서버/클라이언트 컴포넌트 경계, 캐시 무효화 등 **React 외의 개념을 추가로 학습**해야 하고, 메이저 버전마다 기본 동작이 바뀌어 따라가는 비용이 있습니다.
- 서버 기능을 쓰면 Node 서버나 호스팅 환경이 필요해 **순수 정적 SPA보다 운영 부담**이 생깁니다. 단순한 관리자 화면 같은 경우엔 Vite 기반 SPA가 더 가벼울 수 있습니다.

##### 추가 학습 자료

- [Vercel CEO Guillermo Rauch와 함께하는 팟캐스트](https://softwareengineeringdaily.com/2020/03/02/nextjs-with-guillermo-rauch/)
- [[vercel] lead maintainer가 소개하는 Next.js](https://www.youtube.com/watch?v=yPG1iaBCJuM)

#### 왜 기본 img 태그 대신 next/Image를 사용하셨나요? {#fe-103 .q}

`next/image`를 쓰면 **이미지 최적화 작업(리사이징, 포맷 변환, 지연 로딩, 레이아웃 고정)을 직접 구현하지 않고 기본으로 얻을 수 있기 때문**입니다. 이미지는 보통 페이지에서 가장 무거운 리소스라 LCP와 CLS에 직접 영향을 줍니다.

- **자동 리사이징·포맷 변환**: 요청한 기기 너비에 맞는 크기로 줄이고, 브라우저가 지원하면 WebP/AVIF로 변환해 전송합니다. `srcset`/`sizes`도 알아서 생성합니다.
- **지연 로딩 기본 적용**: 뷰포트 근처에 올 때 로드합니다. 첫 화면의 히어로 이미지는 `priority`(최신 버전은 `preload`)로 우선 로드할 수 있습니다.
- **레이아웃 이동 방지**: `width`/`height`(또는 `fill`)를 요구해 공간을 미리 확보하므로 **CLS**가 줄어듭니다.
- **placeholder**: `placeholder="blur"`로 로딩 중 흐린 미리보기를 보여줄 수 있습니다.

```jsx
import Image from 'next/image';

<Image src={product.thumbnail} alt={product.name} width={320} height={320} placeholder="blur" blurDataURL={product.blur} />
```

**단점**

- 외부 도메인 이미지는 `next.config`의 `images.remotePatterns`에 등록해야 하는 등 **설정이 필요**합니다.
- 최적화가 **서버에서 요청 시점에** 일어나므로, 정적 export 환경에서는 그대로 쓸 수 없고 커스텀 loader나 외부 이미지 CDN이 필요합니다. 트래픽이 많으면 서버/호스팅 비용도 고려해야 합니다.

**`next/image` 없이도 최적화할 수 있나요?**

가능합니다. 빌드 시 크기별 이미지를 미리 만들고 `<picture>`·`srcset`·`loading="lazy"`·명시적 크기를 직접 지정하거나, Cloudinary·imgix 같은 이미지 CDN을 쓰면 됩니다. 다만 이를 매번 챙기는 비용을 줄이려고 `next/image`를 선택한 것입니다.

##### 추가 학습 자료

- [[next js 한글문서] Image](https://nextjs-ko.org/docs/pages/api-reference/components/image)
- [[kakao entertainment] Next/Image를 활용한 이미지 최적화](https://fe-developers.kakaoent.com/2022/220714-next-image/)

#### Streaming SSR에 관하여 설명해주세요 {#fe-51 .q}

Streaming SSR은 **서버가 HTML을 끝까지 다 만든 뒤 보내지 않고, 준비된 부분부터 조각조각 흘려보내는 SSR**입니다. 느린 데이터 하나 때문에 페이지 전체가 기다리지 않게 하는 것이 목적입니다.

- 기존 SSR은 "모든 데이터 조회 → 전체 HTML 생성 → 전송 → JS 전체 로드 → 전체 hydration"이 **한 덩어리로 직렬** 진행됐습니다.
- Streaming SSR은 `Suspense` 경계를 기준으로 **껍데기(shell)와 fallback을 먼저 보내고**, 데이터가 준비된 영역의 HTML을 같은 응답 스트림에 이어서 보내 제자리에 끼워 넣습니다.
- React의 `renderToPipeableStream`(Node)·`renderToReadableStream`(Web Streams)이 이를 지원하고, Next.js App Router에서는 `loading.tsx`나 `<Suspense>`만으로 적용됩니다.
- **Selective Hydration**도 함께 동작해, 먼저 도착한 영역부터 hydration되고 사용자가 클릭한 영역을 우선 처리합니다.

```jsx
export default function Page() {
  return (
    <>
      <ProductInfo />                       {/* 바로 전송 */}
      <Suspense fallback={<ReviewSkeleton />}>
        <Reviews />                         {/* 준비되면 이어서 전송 */}
      </Suspense>
    </>
  );
}
```

- 효과: **TTFB·FCP가 빨라지고**, 핵심 콘텐츠를 먼저 볼 수 있습니다.

**Hydration과 관련해 생길 수 있는 문제와 해결**

- 서버에서 그린 HTML과 클라이언트 첫 렌더 결과가 다르면 **hydration mismatch** 경고와 UI 깜빡임이 생깁니다. 현재 시간, 랜덤 값, `window`/`localStorage` 의존 값이 대표적인 원인입니다.
- 해결: 서버가 사용한 데이터를 클라이언트에 **그대로 전달**(TanStack Query의 dehydrate/hydrate 등)하고, 브라우저 전용 값은 effect 이후에 반영합니다.
- 스트리밍이 시작되면 상태 코드와 헤더를 바꾸기 어려우므로, 리다이렉트·404 같은 판단은 shell을 보내기 전에 처리해야 합니다.

##### 추가 학습 자료

- [renderToPipeableStream 관련 공식 문서](https://ko.react.dev/reference/react-dom/server/renderToPipeableStream)

#### 서버 컴포넌트에 대해서 설명해주세요 {#fe-50 .q}

서버 컴포넌트(RSC)는 **서버(또는 빌드 시점)에서만 실행되고, 그 결과만 클라이언트로 보내는 React 컴포넌트**입니다. 컴포넌트 코드 자체는 브라우저 번들에 포함되지 않습니다. React 19에서 안정화되었고 Next.js App Router에서는 기본값입니다.

- **번들 크기 감소**: 마크다운 파서, 날짜 라이브러리처럼 렌더에만 쓰는 의존성이 클라이언트로 가지 않습니다.
- **데이터 접근이 가까움**: `async` 컴포넌트에서 DB나 내부 API를 직접 `await`할 수 있어, 클라이언트-서버 왕복과 워터폴이 줄어듭니다.
- **보안**: API 키, DB 접속 정보, 내부 로직이 브라우저에 노출되지 않습니다.
- **역할 분리**: 상호작용이 필요한 부분만 `'use client'` 클라이언트 컴포넌트로 만들고, 서버 컴포넌트가 이를 자식으로 렌더합니다. 결과는 HTML과 RSC Payload 형태로 전달됩니다.

```tsx
// 서버 컴포넌트
export default async function PostPage({ params }) {
  const post = await db.post.findUnique({ where: { id: params.id } });
  return (
    <article>
      <h1>{post.title}</h1>
      <LikeButton postId={post.id} /> {/* 'use client' */}
    </article>
  );
}
```

**단점과 제약**

- `useState`, `useEffect`, 이벤트 핸들러, 브라우저 API를 쓸 수 없어 **인터랙션은 클라이언트 컴포넌트로 분리**해야 합니다.
- 서버 → 클라이언트로 넘기는 props는 **직렬화 가능한 값**이어야 합니다(함수 전달 불가, Server Action 제외).
- **서버 런타임이 필요**하고 서버 성능이 곧 응답 속도에 영향을 주며, 서버/클라이언트 경계를 설계하는 학습 비용이 있습니다.

##### 추가 학습 자료

- [리액트 공식 문서](https://ko.react.dev/reference/rsc/server-components)
- [React 18: 리액트 서버 컴포넌트 준비하기](https://tech.kakaopay.com/post/react-server-components/)

#### Server Action이란 무엇인가요? {#fe-74 .q}

Server Action(React 용어로 Server Function)은 **`'use server'`로 표시해 서버에서 실행되지만, 클라이언트에서 일반 함수처럼 호출할 수 있는 비동기 함수**입니다. 프레임워크가 함수 호출을 POST 요청으로 바꿔 주므로 API 엔드포인트를 따로 만들지 않아도 됩니다.

- 파일 상단이나 함수 본문 첫 줄에 `'use server'`를 적어 정의합니다.
- `<form action={fn}>`에 넘기면 제출 시 `FormData`를 받아 실행되고, 버튼 클릭 등에서 직접 호출할 수도 있습니다.
- 실행 후 `revalidatePath`/`revalidateTag`로 캐시를 갱신하거나 `redirect`할 수 있습니다.

```tsx
// actions.ts
'use server';

export async function addComment(postId: string, formData: FormData) {
  const body = String(formData.get('body') ?? '');
  await db.comment.create({ data: { postId, body } });
  revalidatePath(`/posts/${postId}`);
}

// page.tsx
<form action={addComment.bind(null, post.id)}>
  <textarea name="body" />
  <button>등록</button>
</form>
```

**장점**

- **API 라우트와 fetch 코드가 사라져** 데이터 변경 로직이 사용하는 곳 가까이에 모입니다. 타입도 그대로 공유됩니다.
- 함수 본문은 서버에만 있으므로 **비밀 키나 내부 로직이 번들에 포함되지 않고** 클라이언트 JS도 줄어듭니다.
- 네이티브 form 제출을 기반으로 하므로 **JS가 로드되기 전에도 동작**하는 점진적 향상(progressive enhancement)이 가능합니다.
- `useActionState`, `useFormStatus`, `useOptimistic`과 함께 쓰면 대기 상태·결과·낙관적 UI를 쉽게 처리합니다.

**주의할 점**: Server Action은 결국 **누구나 호출할 수 있는 공개 엔드포인트**이므로, 함수 안에서 인증·권한 확인과 입력 검증을 반드시 해야 합니다.

##### 추가 학습 자료

- [[coding apple] Next.js의 Server actions 기능](https://codingapple.com/unit/nextjs-server-actions/)
- [[Next.js] Server Actions and Mutations](https://nextjs-ko.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)

#### Next.js Middleware에 대해서 설명해주세요 {#fe-149 .q}

Next.js 미들웨어는 **요청이 페이지나 Route Handler에 도달하기 전에 실행되어, 요청을 검사하고 리다이렉트·리라이트·헤더 수정 등을 할 수 있는 코드**입니다. 프로젝트 루트(또는 `src`)의 `middleware.ts` 하나로 정의하며, Next.js 16부터는 `proxy.ts`로 이름이 바뀌었습니다.

- **대표 용도**: 로그인 여부 확인 후 리다이렉트, 지역·언어별 경로 리라이트(i18n), A/B 테스트 분기, 보안 헤더 추가, 봇 차단
- `config.matcher`로 실행할 경로를 좁혀 불필요한 실행을 막습니다.
- 모든 매칭 요청마다 실행되므로 **가볍게** 유지해야 합니다. 무거운 DB 조회 대신 쿠키·토큰 존재 여부 같은 빠른 확인 위주로 쓰고, 최종 권한 검사는 실제 데이터 접근 지점에서도 다시 합니다.

```ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  if (!req.cookies.has('session')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/mypage/:path*'] };
```

**Edge Runtime이란?**

- Node.js 전체가 아니라 **Web 표준 API(`fetch`, `Request`/`Response`, `URL`, Web Crypto 등)만 제공하는 경량 런타임**입니다. 사용자와 가까운 엣지 위치에서 실행되어 콜드 스타트가 짧고 응답이 빠릅니다.
- 대신 `fs`, 네이티브 모듈 등 Node 전용 API와 일부 npm 패키지는 쓸 수 없고 코드 크기 제한도 있습니다.
- 미들웨어는 원래 Edge Runtime 전용이었지만, 최근 버전에서는 Node.js 런타임도 선택할 수 있습니다.

**실무 사용 예시로 답한다면**

"비로그인 사용자가 마이페이지·대시보드 경로에 접근하면 미들웨어에서 세션 쿠키를 확인해 로그인 페이지로 보내고, 로그인 후 원래 경로로 돌아오도록 `redirect` 파라미터를 붙였습니다"처럼 구체적인 흐름으로 설명하면 좋습니다.

##### 추가 학습 자료

- [한글 번역 공식 문서](https://nextjs-ko.org/docs/app/building-your-application/routing/middleware)

#### 최신 버전의 Next.js가 제공하는 캐싱 기능들에 대해 설명해주세요 {#fe-118 .q}

Next.js App Router에는 **요청 메모이제이션, 데이터 캐시, 풀 라우트 캐시, 라우터 캐시** 네 겹의 캐시가 있습니다. 앞의 셋은 서버, 마지막은 브라우저에 있습니다.

- **Request Memoization (서버, 한 번의 렌더 동안)**: 같은 렌더 트리 안에서 URL·옵션이 같은 `fetch`를 여러 컴포넌트가 호출해도 실제 요청은 한 번만 보냅니다. 그래서 데이터를 props로 내려주지 않고 필요한 곳에서 각자 호출해도 됩니다. `fetch`가 아닌 함수는 React `cache()`로 같은 효과를 냅니다.
- **Data Cache (서버, 요청·배포를 넘어 지속)**: `fetch` 응답을 서버에 저장합니다. `cache: 'force-cache'`로 캐싱, `next: { revalidate: 60 }`으로 주기적 갱신, `cache: 'no-store'`로 매번 새로 요청하며, `revalidateTag`/`revalidatePath`로 필요할 때 무효화합니다.
- **Full Route Cache (서버, 빌드/재검증 시 생성)**: 정적으로 렌더 가능한 라우트의 HTML과 RSC Payload를 저장해 두고 그대로 응답합니다(SSG/ISR). `cookies()`, `headers()`, `searchParams` 같은 동적 API나 캐시하지 않는 fetch를 쓰면 동적 렌더링으로 바뀌어 적용되지 않습니다.
- **Router Cache (브라우저, 세션 동안)**: 방문하거나 `<Link>`로 프리페치한 라우트의 RSC Payload를 메모리에 보관해, 뒤로 가기·재방문 시 서버 요청 없이 즉시 전환합니다. 레이아웃은 유지되고 바뀐 부분만 다시 그립니다.

```ts
const res = await fetch('https://api.example.com/products', {
  next: { revalidate: 300, tags: ['products'] },
});
// 상품 수정 후 Server Action에서 revalidateTag('products')
```

- 버전에 따라 기본값이 바뀐 점도 주의해야 합니다. **Next.js 15부터는 `fetch`와 GET Route Handler가 기본적으로 캐싱되지 않고**, 페이지에 대한 라우터 캐시 유지 시간도 0으로 바뀌어 명시적으로 opt-in하는 방향이 되었습니다.

##### 추가 학습 자료

- [[Next.js 한글 문서] Caching in Next.js](https://nextjs-ko.org/docs/app/building-your-application/caching)
- [[kakao entertainment] Next.js 캐싱으로 웹 서버 성능 최적화](https://fe-developers.kakaoent.com/2024/240418-optimizing-nextjs-cache/)

#### Progressive Partial Rendering(PPR)에 대해서 설명해주세요 {#fe-133 .q}

페이지를 한 번에 완성해서 보여주는 대신, **중요한 부분을 먼저 렌더해 보여주고 나머지는 준비되는 대로 단계적으로 채우는** 렌더링 전략입니다. 사용자가 핵심 콘텐츠를 빨리 보게 해 **체감 로딩 속도**를 높이는 것이 목적입니다.

- **구현 수단**: Streaming SSR(Suspense 경계 단위로 HTML을 나눠 전송), 선택적·점진적 hydration, 서버 렌더와 클라이언트 렌더를 섞는 하이브리드 렌더링, 스켈레톤 UI 등을 조합합니다.
- **Next.js의 PPR(Partial Prerendering)**: 같은 맥락의 기능으로, 한 라우트 안에서 **정적인 껍데기는 빌드 시 미리 만들어 CDN에서 즉시 응답**하고, `Suspense`로 감싼 동적 영역(장바구니, 개인화 추천 등)만 요청 시점에 스트리밍해 채웁니다.
- 효과: **FCP·LCP**가 빨라지고, 무거운 영역 때문에 페이지 전체가 막히지 않아 **TTI·INP**도 개선됩니다.

```tsx
export default function ProductPage() {
  return (
    <>
      <ProductDetail />                     {/* 정적, 먼저 표시 */}
      <Suspense fallback={<RecommendSkeleton />}>
        <PersonalRecommend />               {/* 동적, 나중에 채움 */}
      </Suspense>
    </>
  );
}
```

**Lazy Loading과의 차이**

- **Lazy Loading**은 이미지·컴포넌트 같은 **개별 리소스를 필요한 시점(뷰포트 진입, 사용자 동작)에 불러오는 기법**입니다.
- 점진적 부분 렌더링은 **페이지 전체를 우선순위에 따라 나눠 그리는 상위 전략**이고, Lazy Loading은 그 전략을 구성하는 수단 중 하나입니다.

**SEO에 미치는 영향**

- 핵심 콘텐츠가 서버에서 HTML로 먼저 내려가므로 크롤러가 JS 실행 없이도 내용을 읽을 수 있어 유리합니다.
- LCP, CLS, INP 같은 **Core Web Vitals** 개선이 검색 순위에도 긍정적으로 작용합니다.
- 다만 검색에 꼭 노출돼야 할 텍스트를 클라이언트에서만 늦게 그리는 영역에 두면 색인되지 않을 수 있으므로, **SEO에 중요한 콘텐츠는 초기 HTML에 포함**되도록 경계를 나눠야 합니다. fallback 크기를 실제 콘텐츠와 맞춰 레이아웃 이동도 막아야 합니다.

#### BFF(Backend For Frontend)란 무엇인가요? {#fe-94 .q}

BFF(Backend for Frontend)는 **특정 프론트엔드(웹, 앱 등) 전용으로 두는 중간 서버**로, 여러 백엔드 API를 대신 호출하고 화면에 딱 맞는 형태로 가공해 내려주는 역할을 합니다.

- **API 조합(aggregation)**: MSA 환경에서 한 화면에 사용자·주문·추천 등 여러 서비스 데이터가 필요하면, 브라우저가 여러 번 요청하는 대신 BFF가 서버 간 통신으로 모아 **한 번의 응답**으로 줍니다. 요청 수와 클라이언트 코드 복잡도가 줄어듭니다.
- **클라이언트별 최적화**: 웹, 모바일, TV 등 플랫폼마다 필요한 필드와 응답 구조가 다르므로, 각자의 BFF에서 필요한 데이터만 골라 페이로드를 줄입니다.
- **보안·인증 처리**: API 키나 액세스 토큰을 서버에 두고, 브라우저와는 HttpOnly 쿠키로만 세션을 주고받게 할 수 있습니다.
- **CORS·프로토콜 차이 흡수**: 같은 출처에서 BFF를 호출하므로 CORS 문제가 줄고, gRPC나 레거시 API 응답을 프론트가 쓰기 좋은 JSON으로 바꿔 줍니다.
- **변경 격리**: 백엔드 API 스펙이 바뀌어도 BFF에서 흡수하면 클라이언트 코드 수정 범위가 작아지고, 프론트엔드 팀이 필요한 API를 스스로 빠르게 만들 수 있습니다.

```js
// BFF: 상품 상세 화면용 엔드포인트
app.get('/bff/products/:id', async (req, res) => {
  const [product, stock, reviews] = await Promise.all([
    productApi.get(req.params.id),
    stockApi.get(req.params.id),
    reviewApi.summary(req.params.id),
  ]);
  res.json({ ...pick(product, ['id', 'name', 'price']), inStock: stock.qty > 0, rating: reviews.avg });
});
```

- 다만 서버가 하나 더 생기는 만큼 **운영·모니터링 부담, 홉 증가로 인한 지연**이 생기고, 비즈니스 로직이 BFF로 새어 들어가지 않도록 역할을 "화면을 위한 조합·가공"으로 제한해야 합니다. Next.js의 Route Handler나 서버 컴포넌트가 사실상 BFF 역할을 하기도 합니다.

##### 추가 학습 자료

- [[kakao entertainment] 카카오페이지는 BFF를 어떻게 적용했을까?](https://fe-developers.kakaoent.com/2022/220310-kakaopage-bff/)
- [[moon medium] API 수정 요청? 이제 그만! BFF로 프론트엔드에 책임 떠넘기기](https://medium.com/@wjdwoeotmd/api-%EC%88%98%EC%A0%95-%EC%9A%94%EC%B2%AD-%EC%9D%B4%EC%A0%9C-%EA%B7%B8%EB%A7%8C-bff%EB%A1%9C-%ED%94%84%EB%A1%A0%ED%8A%B8%EC%97%94%EB%93%9C%EC%97%90-%EC%B1%85%EC%9E%84-%EB%96%A0%EB%84%98%EA%B8%B0%EA%B8%B0-%EF%B8%8F-f2605c95f652)

## React 노트 {#react-notes}

### 프로젝트 만들기 {#react-create-project}

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/dvQMbg7n6mY?si=4oIZayRPwTXWtFCS)

#### 프로젝트 시작하기

- 프로젝트 만들기 : npx create-react-app {디렉토리 명}
- 웹 서버 시작하기(웹 페이지 띄우기) : npm start

서버 구동 시 자동으로 `http://localhost:3000` 주소를 가지는 웹 페이지가 뜨고, src/App.js 파일을 열어 수정 후 저장하면 수정 내용이 즉시 반영된다. (이걸 Hot Module Replacement, **HMR**이라고 부른다.)

#### 디렉토리 구성 알아보기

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

#### 서버 종료하기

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

#### 개발자 도구로 html 구조와 js파일을 함께 분석

![](/assets/img/tistory/2023-11-03-react-create-project/img.png)

![](/assets/img/tistory/2023-11-03-react-create-project/img_1.png)

- Element에서 &lt;div id="root"> 내부에 &lt;div class="App">이 있다. App.js 코드 상으로도 div태그에 className으로 "App"이 할당되어 있다.
- className이란 옵션이 어색할 수 있는데, 자바스크립트 내부에 HTML을 작성하는 문법이다. 이건 다음 포스팅에서 이어서!

---

### 컴포넌트와 JSX {#react-component-jsx}

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/6szcPNsEGsw?si=AWrCvv9roHeIgjgi)

#### 컴포넌트란

리엑트로 만든 페이지는 컴포넌트들로 구성된다. 페이지들 단위로 작성되는 것이 아니라, 각 부분을 컴포넌트로 만들어서 조립해서 사용한다. 비슷한 부분은 코드를 재사용할 수 있고 유지보수가 쉬워진다는 장점이 있다. 아래의 예시를 보자.

![간단하게 컴포넌트로 나눠봤을 때 예시는 이렇다.](/assets/img/tistory/2023-11-03-react-component-jsx/img.png)
<p class="img-caption">간단하게 컴포넌트로 나눠봤을 때 예시는 이렇다.</p>

더 자세히 쪼개자면 뉴스 컴포넌트 안에 단일 뉴스 컴포넌트, 탭 컴포넌트 ... 등으로 또 나눌 수 있다. 이런 컴포넌트는 다른 페이지에서도 재사용이 가능하다.

##### 코드로 돌아가기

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

#### JSX 직접 작성해 보기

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

### 컴포넌트 직접 만들어보기 {#react-make-component}

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/dvQMbg7n6mY?si=4oIZayRPwTXWtFCS)

#### Hello 컴포넌트 작성하기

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

#### 만든 Hello 컴포넌트 사용하기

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

#### Welcome 컴포넌트 작성하기

Welcome도 Hello컴포넌트와 같이 작성하되, &lt;p> 태그가 아닌 &lt;h2> 태그로 작성했다.

![여기까지의 결과물](/assets/img/tistory/2023-11-03-react-make-component/img.png)
<p class="img-caption">여기까지의 결과물</p>

#### Hello 컴포넌트 안에 World 컴포넌트 작성하기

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

##### 미리보기

![](/assets/img/tistory/2023-11-03-react-make-component/img_1.png)

##### 구조

![](/assets/img/tistory/2023-11-03-react-make-component/img_2.png)

![](/assets/img/tistory/2023-11-03-react-make-component/img_3.png)

---

### CSS 작성법 {#react-css}

\* 이 강의 내용은 코딩앙마 리액트 강의를 보고 정리한 내용입니다.[(link)](https://youtu.be/-1auqB4hvus?si=0UKxv_IyDT21FG9A)

#### 1. 인라인 스타일 사용하기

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

#### 2. css파일 사용하기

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

##### 미리보기

![](/assets/img/tistory/2023-11-03-react-css/img_1.png)

##### 이번엔 Hello.css를 새로 만들어서 테스트해보자

<strong>📄 Hello.css</strong>

```css
.box {
    width: 200px;
    height: 50px;
    background-color: greenyellow;
}
```

<strong>📄 Hello.js</strong> 상단에 import문 추가 : `import './Hello.css';`

##### 미리보기

![오! 바뀌었다!](/assets/img/tistory/2023-11-03-react-css/img_2.png)
<p class="img-caption">오! 바뀌었다!</p>

##### 이번엔 App.js에도 box 클래스를 갖는 태그를 중복으로 추가해보자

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

#### 3. CSS 모듈을 활용한 방법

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

##### App.module.css를 새로 추가해보자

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

##### 요소 까보기

![](/assets/img/tistory/2023-11-03-react-css/img_7.png)

해당 컴포넌트에 특화된 네이밍으로 클래스 명이 기입되어있다. 그리고 뒤엔 심지어 해쉬값까지 적혀있어서 중복될 일이 없다.

컴포넌트 단위로 관리할 수 있어서 오버라이딩과 같은 문제를 피할 수 있다.

\* 근데 코딩앙마님이 진행하는 이번 플젝에서는 따로 css를 모듈로 작성하지 않고, index.css에서 통짜로 작업하신다고 한다. css의 양이 많지도 않고, 한 파일에 몰아서 작성하기 위해서.

---

### 이벤트 처리 {#react-event-handling}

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

#### 방법 1. 함수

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

#### 방법 2. 인라인 함수로 작성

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

##### 인자 이용하기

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

#### onChange 옵션 이용하기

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

### state, useState (이벤트로 DOM 값 수정하는 법) {#react-state-usestate}

state는 컴포넌트가 가지고 있는 속성값이다. 이 속성값이 변하면 React는 자동으로 UI를 다시 그려준다.

그래서 사용자 입장에서 다시 그려줄 필요가 없어 편리하다는 장점이 있다.

##### 예제) Hello.js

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

##### 바닐라 자바스크립트에서는 이렇게 작성한다.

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

#### 리액트가 변수 값의 변화를 인지할 수 있도록 작성하는 방법!

그렇다면 리액트가 인지할 수 있도록 state로 만드는 방법이 뭘까? 리액트 Hook인 **useState**를 사용하면 된다.

Hook은 리액트의 16.8버전부터 사용할 수 있다. 초기의 리액트는 state와 lifeCycle을 관리하려면 Class형 컴포넌트를 만들어야 했다. 그리고 단순히 UI만 표현해주는 컴포넌트를 함수형으로 작성했다. 리액트 16.8버전부터는 모든 컴포넌트를 함수형으로 만들 수 있게 되었고, 이것을 이용하여 함수형 컴포넌트에서도 state와 lifeCycle을 관리할 수 있게 되었다.

##### useState()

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

#### Hello 컴포넌트가 3개라면, 버튼은 어떻게 동작할까?

![3개의 이름, 3개의 버튼이 있다.](/assets/img/tistory/2023-11-05-react-state-usestate/ezgif_1.gif)
<p class="img-caption">3개의 이름, 3개의 버튼이 있다.</p>

<strong>동일한 컴포넌트라도 State는 각각 관리된다.</strong> 다른 스테이트에 영향을 미치지 않는다.

---

### props (컴포넌트에 프로퍼티로 인자 전달하기) {#react-props}

#### 코드 작성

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

### 함수 직접 호출과 래핑 함수의 차이 {#react-function-call-vs-wrapper}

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

#### 그런데, 왜일까?

`onSave()`와 같이 함수명 뒤에 괄호를 붙이면 해당 함수가 즉시 실행된다.

`onSave`와 같이 함수명만 사용하면, 함수 자체를 참조한다.

그래서 문제가 됐던 코드에서는 렌더링 시 중괄호 안에 함수 호출문이 실행되어버렸던 거고,

래핑함수를 이용하면 함수 참조를 전달할 수 있으므로, 이벤트 발생 시 해당 함수가 실행되도록 만들 수 있다.

---

### 빌드 결과물 저장 경로 변경 {#react-build-output-path}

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

### 파일 분리하기 (파일 관리 전략) {#react-file-structure}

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

### 프론트와 백엔드 간의 상태 관리 전략 {#frontend-backend-state-strategy}

한 데이터 리스트는 프론트의 status에서도, 백의 DB에서도 관리된다.

만약 데이터가 새로 추가되는 경우에는 <strong>프론트의 status update가 먼저일까, 백의 DB Insert가 먼저일까?</strong>

1\. 프론트 단의 status 업데이트가 선행되는 경우

- 백 단에서 Insert시 오류가 발생하면 프론트와 백 간의 데이터 차이가 생길 수 있다.

2\. 백 단의 Insert가 선행되는 경우

- 백 단의 Insert가 성공해야만 프론트 단에서 추가한 데이터를 보여줄 수 있으므로, 딜레이가 생긴다.

#### 그럼 어떻게 하냐

우선, 프론트에서는 업데이트 이전 데이터를 보관해둔 채로 데이터를 업데이트하고, 백에 Insert 요청을 보낸 후 success면 그대로 두고, error발생 시 -> 이전 데이터로 덮어쓰면 된다.

단, 이것은 내가 찾아본 방법 중 하나이고, 더 나은 방법이 있을 수 있음에 유의하시오.

---

### 훅 정리 {#react-hooks}

훅은 함수 컴포넌트 안의 상태나 라이프 사이클을 다루기 위한 기능이다. 다루는 대상이나 기능에 따라 여러 종류가 있다. 훅의 도입에 따라 클래스 컴포넌트와 동등한 기능을 가진 함수 컴포넌트를 기술할 수 있게 됐다. 컴포넌트 안의 상태와 로직을 훅으로 추출한다. 이에 따라 컴포넌트 코드를 깔끔하게 유지할 수 있어 코드 재사용성을 높일 수 있다.

##### 상태 훅

---

##### `useState`

하나의 새로운 상태를 작성한다. 업데이트 함수를 호출하면 상태가 바뀌고, 훅이 있는 컴포넌트는 다시 그려진다.

```bash
const [상태, 업데이트_함수] = useState(초기 상태)
```

업데이트 함수를 호출할 때 인수로 값 뿐만 아니라 함수를 호출할 수 있다. 함수를 전달하면 함수의 반환값이 다음 상태가 된다. 또한 해당 함수에는 현재 상태가 들어간다.

함수를 이용하면 현재 상태에서 1을 증가시키는 코드를 짤 수 있다.

```jsx
업데이트_함수((현재_상태) => 현재_상태 + 1)
```

##### `useReducer`

복잡한 상태 전이를 간단하게 기술할 수 있다. useState보다 복잡한 용도에 적합하다.<br>useState에서는 업데이트 함수에 다음 상태를 직접 전달했지만, useReducer에서는 업데이트 함수(dispatch)에 action이라 불리는 데이터를 전달한다.

```jsx
reducer(현재_상태, action) {
    return 다음_상태
}
const [현재_상태, dispatch] = useReducer(reducer, reducer_초기_상태)
```

##### 간단한 예제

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

##### 메모이제이션 훅

---

##### `useMemo`

리액트의 컴포넌트는 다음 시점에 다시 그려지는데,

- props나 내부 상태가 업데이트 됐을 때
- 컴포넌트 안에서 참조하는 Context 값이 업데이트 됐을 때
- 부모 컴포넌트가 다시 그려졌을 때

화면 그리기가 자식에게 전파되는 것을 막기 위해 메모이제이션 컴포넌트를 사용한다. 이를 사용하면 props나 context값이 바뀌지 않은 경우에는 부모 컴포넌트에 의한 화면 다시 그리기가 발생하지 않는다.

메모이제이션 컴포넌트는 함수 컴포넌트를 memo 함수로 감싸서 작성한다.

##### 예제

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

##### `useCallback`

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

##### `useMemo`

`useMemo`는 값을 메모이제이션한다. 값이 필요할 때만 계산하여 성능을 최적화하는 데 도움을 준다. 예를 들어, 무거운 계산이 필요한 작업을 수행할 때 사용하면 좋다.

첫 번째 인수는 값을 생성하는 함수, 두 번째 인수에는 의존 배열을 전달한다. useCallback과 마찬가지로 컴포넌트를 그릴 때 의존 배열을 비교한다. 의존 배열의 값이 이전에 그릴 때와 다른 경우에는 함수를 실행하고, 그 결과를 새로운 값으로 메모에 저장한다.

```jsx
// num이 변경될 때만 factorial을 계산함
const factorial = useMemo(() => factorialCalc(num), [num]);
```

##### 부가 작용 훅(그리기와는 직접적인 관계가 없는 처리)

---

##### `useEffect`

`useEffect()`를 사용하면 props나 state가 업데이트되고, 다시 그리기가 완료된 후 처리가 실행된다. 의존 배열을 지정해서, 특정 데이터가 변화할 때만 처리하도록 설정할 수 있다. 주로 데이터 가져오기, DOM 조작의 용도로 쓰인다.

##### `useLayoutEffect`

`useLayoutEffect`는 DOM이 업데이트 된 후, 화면에 실제로 그려지기 전에 실행된다.

`useEffect`로 값을 읽어 화면에 표시해주는 경우, 리로드 할 때마다 잠깐동안 US표기로 표시되어 살짝 이상하게 보일 수 있는데, `useLayoutEffect`를 사용하면 초기화면 반영 이전에 데이터를 읽어 뿌려주므로 해결이 가능하다.

단, `useLayoutEffect`로 실행하는 처리는 동기적으로 실행되어, 무거운 처리 실행 시 화면 그리기가 지연되므로 주의해야한다.

##### Context를 위한 훅

---

##### `useContext`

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

##### ref 훅

---

##### `useRef`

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

##### `useImperativeHandle`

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

##### 그 외 훅

---

##### 커스텀훅

리액트에서 개발자가 자신의 로직을 재사용할 수 있도록 만든 훅이다. 리액트의 내장 훅을 조합하여 새로운 훅을 만들어 여러 컴포넌트에서 동일한 로직을 재사용할 수 있게 해준다.

##### `useDebugValue`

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

### useRef는 뭐고, 언제 쓸까 {#react-useref}

검색창에 검색어를 입력했을 때 자동완성을 띄워주는 다음과 같은 UI를 개발중이었다.

![](/assets/img/tistory/2025-04-16-react-useref/img.png)

검색창에서 포커스가 아웃되면 드롭다운된 자동완성 리스트를 안보이게 만들어줘야 했다.

하지만 검색창 컴포넌트와 자동완성 리스트 컴포넌트는 각기 다른 컴포넌트로 분리되어있다.

내가 스스로 구현 방안에 대한 생각해본 결과는 아래와 같다.

1. 부모 컴포넌트에 isFocused라는 상태값을 하나 만들어두고
2. 검색창 컴포넌트에서 onFocus시에 isFocused를 true로,
3. onBlur시에 isFocused를 false로 바꿔준다.

하지만 LLM에게 물어봤을 때, useRef를 사용하는 방법으로 안내를 해주었다. 공부를 위해 useRef가 뭔지 부터, 내가 떠올린 방법과 useRef를 사용하는 방법은 어떻게 다른지 탐구해보려고 한다.

#### useRef란

- useRef는 react의 훅 중 하나로, DOM 요소에 직접 접근할 수 있게 해준다.
- 값이 변경되어도 리렌더링을 하지 않는다. <strong>(useState와 다른 점)</strong>

#### 내가 생각한 방법과 어떻게 다른가?

##### 1. useRef + addEventListener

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

##### 2. onFocus, onBlur props 전달

```ts
<input onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} />
```

- 해당 Input 요소에 대해서만 focus와 blur로만 판단하기 때문에, <strong>자동완성 영역을 클릭해도 자동완성 리스트가 사라진다.</strong>

#### 추가로 useRef를 활용 가능한 사례

1. 버튼 클릭했을 때 input에 포커싱하기
2. 렌더링에 영향을 받지 않고 값을 저장하기 때문에, 렌더링 시점마다 state는 새로운 값으로 바뀌므로 이전 값을 비교하기 어려울 때 렌더링 이전 값을 저장해둘 수 있음
3. 드래그 도중 마우스 위치를 추적해야 할 때 (state로 하면 너무 자주 렌더링되기 때문에!)

---

## Next.js 노트 {#nextjs-notes}

### 렌더링 방식 (12버전 이하 기준) {#nextjs-rendering}

앞으로 기술할 개념은 버전에 상관없이 적용되지만, 예제의 경우에는 버전에 따른 차이가 있을 수 있다. 13버전 미만의 경우를 기준으로 작성되었고, 13버전 이상부터 사용되는 `fetch`를 활용한 렌더링 예제는 추후 별도의 글로 게시할 예정이다.

Next.js에서는 페이지별로 렌더링 방법을 전환할 수 있다. 4가지 방법을 사용할 수 있다.

- <strong>정적 사이트 생성(SSG: Static Site Generation)</strong>. 내가 읽는 책에서는 정적 사이트도 SSG에 포함
- <strong>클라이언트 사이드 렌더링(CSR: Client Side Rendering)</strong>
- <strong>서버 사이드 렌더링(SSR: Server Side Rendering)</strong>
- <strong>점진적 정적 재생성(ISR: Incremental Static Regeneration)</strong>

모든 페이지에서 사전 렌더링이 가능한 부분은 사전 렌더링을 수행한다.

---

#### 정적 사이트 생성(SSG)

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

##### 예제 1 (`getStaticProps`)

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

##### 예제 2 (`getStaticPaths`)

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

#### 클라이언트 사이드 렌더링(CSR)

- 빌드 시에 데이터를 얻지 않고 페이지를 화면에 그려 저장한다. 그리고 브라우저에서 **초기 화면 그리기를 한 뒤, 비동기로 데이터를 얻어서 추가 데이터를 표시**한다.
- 본래 리액트 애플리케이션 흐름에 가까운 화면 그리기 방법이다. 페이지를 그리기 위해 필요한 데이터는 나중에 얻어서 반영하기 때문에, SEO(Search Engine Optimization)에는 그다지 유효하지 않다.
- CSR은 단독으로 사용되기보다는 SSG, SSR, ISR과 조합해서 사용된다.
- 초기 화면을 그리는 것이 중요하지 않고, 실시간성이 중요한 페이지에 적합하다.

---

#### 서버 사이드 렌더링(SSR)

SSR에서는 페이지 접근이 발생할 때마다 서버에서 `getServerSideProps`를 호출하고, 그 결과 props를 **서버 측에서 그려서 클라이언트에 전달**한다.

- 접근 시마다 서버에서 데이터를 얻어 화면을 그리기 때문에, **항상 최신 데이터를 기반**으로 페이지 초기 화면을 그릴 수 있어, SEO에 대한 유효성을 기대할 수 있다.
- 서버에서 처리를 하다보니, 다른 방법에 비해 지연이 높아질 가능성이 있다.
- 최신 가격이 표시되는 제품 페이지 등, 항상 최신 데이터를 표시하고자 하는 경우에 적합하다.

##### 예제 (`getServerSideProps`)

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

#### 점진적 정적 재생성(ISR)

ISR은 SSG의 응용이라고 할 수 있다.

- 사전에 페이지를 생성해서 전송하면서, 동시에 접근이 발생함에 따라 페이지를 다시 생성해서 새로운 페이지를 전송한다.
- 페이지 접근이 발생하면 **사전에 렌더링해서 서버에 저장한 페이지의 데이터를 클라이언트에 전달**한다.
- 이 페이지 데이터에 **유효기간**을 설정할 수 있고, 유효기간이 지난 상태에서 접근하면 백그라운드에서 다시 `getStaticProps`를 실행해서 화면을 그리고, **서버에 저장된 페이지 데이터를 업데이트**한다.
- 서버 측에서 처리를 하지 않으므로, SSG와 마찬가지로 지연을 짧게 유지할 수 있다.
- 어느 정도 최신 데이터를 기반으로 하는 페이지를 초기에 그릴 수 있다.

##### 예제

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

#### 빌드할 때 렌더링 방식을 확인할 수 있다.

`npm run build`로 빌드하면 하단에 렌더링 방식을 볼 수 있는데, Server가 SSR, Static과 SSG가 SSG, ISR은 ISR을 나타낸다. CSR은 모든 페이지타입과 함께 사용할 수 있으며 기본적으로는 이 타입들에 포함돼있으므로 빌드 결과에서는 표시되지 않는다.

| 종류 | 데이터 취득에 사용하는 주요 함수 | 데이터 취득 시점 | 보충 설명 |
| --- | --- | --- | --- |
| SSG | `getStaticProps` | 빌드 시 | 데이터 취득을 전혀 수행하지 않는 경우도 SSG에 해당함. |
| SSR | `getServerSideProps` | 사용자 요청 시(서버 사이드) | `getInitialProps`를 사용해도 SSR |
| ISR | revalidate를 반환하는 `getStaticProps` | 빌드 시 | ISR은 배포 후에도 백그라운드 빌드가 실행됨 |
| CSR | 그 밖의 임의의 함수(`useSWR` 등) | 사용자 요청 시(브라우저) | CSR은 SSG/SSR/ISR과 동시에 사용 가능 |

---

### 13버전부터는 getStaticProps, getServerSideProps 대신 fetch() {#nextjs13-fetch}

#### `fetch()`를 사용하도록 변경됐다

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

#### `fetch('https://url', option)`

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

### 버전 12 ↔ 13 차이 {#nextjs-12-vs-13}

글을 수정하려다 실수로 삭제했다..ㅜㅜ 다시 올린다..

책을 따라하다보니 막히는 부분이 있었다. 바로 Next.js 버전 차이로 인해서 app디렉토리 구조로 변경되었기 때문에 `app` 폴더 사용 시 `getStaticProps`, `getInitialProps`, `getServerSideProps` 등의 이전 방법은 app 디렉토리 구조에선 지원이 안되는 문제였다.

서칭해보니, `async/await`을 사용한 `fetch()` API를 사용하는 방식으로 변경해야 했다. 이 참에 Next.js 13버전의 차이를 조금 기록해보고자 한다.

#### 주요 변화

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

#### 새로운 Fetching 방식

[https://nextjs.org/docs/app/building-your-application/data-fetching](https://nextjs.org/docs/app/building-your-application/data-fetching)

##### 기존 SSG 방식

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
