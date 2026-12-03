---
title: "Next.js 13버전 이상에서는 getStaticProps, getServerSideProps 대신에 fetch() 써야..."
date: 2024-08-06 22:02:51 +09:00
tags: [Next.js]
migratedFrom: tistory
---

# Next.js 13버전 이상에서는 getStaticProps, getServerSideProps 대신에 fetch() 써야...

## `fetch()`를 사용하도록 변경됐다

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

## `fetch('https://url', option)`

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
