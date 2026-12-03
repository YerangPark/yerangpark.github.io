---
title: "[Next.js] 렌더링 방식 (12버전 이하 기준)"
date: 2024-08-06 21:58:37 +09:00
tags: [Next.js]
migratedFrom: tistory
---

# [Next.js] 렌더링 방식 (12버전 이하 기준)

앞으로 기술할 개념은 버전에 상관없이 적용되지만, 예제의 경우에는 버전에 따른 차이가 있을 수 있다. 13버전 미만의 경우를 기준으로 작성되었고, 13버전 이상부터 사용되는 `fetch`를 활용한 렌더링 예제는 추후 별도의 글로 게시할 예정이다.

Next.js에서는 페이지별로 렌더링 방법을 전환할 수 있다. 4가지 방법을 사용할 수 있다.

- <strong>정적 사이트 생성(SSG: Static Site Generation)</strong>. 내가 읽는 책에서는 정적 사이트도 SSG에 포함
- <strong>클라이언트 사이드 렌더링(CSR: Client Side Rendering)</strong>
- <strong>서버 사이드 렌더링(SSR: Server Side Rendering)</strong>
- <strong>점진적 정적 재생성(ISR: Incremental Static Regeneration)</strong>

모든 페이지에서 사전 렌더링이 가능한 부분은 사전 렌더링을 수행한다.

---

## 정적 사이트 생성(SSG)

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

### 예제 1 (`getStaticProps`)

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

### 예제 2 (`getStaticPaths`)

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

## 클라이언트 사이드 렌더링(CSR)

- 빌드 시에 데이터를 얻지 않고 페이지를 화면에 그려 저장한다. 그리고 브라우저에서 **초기 화면 그리기를 한 뒤, 비동기로 데이터를 얻어서 추가 데이터를 표시**한다.
- 본래 리액트 애플리케이션 흐름에 가까운 화면 그리기 방법이다. 페이지를 그리기 위해 필요한 데이터는 나중에 얻어서 반영하기 때문에, SEO(Search Engine Optimization)에는 그다지 유효하지 않다.
- CSR은 단독으로 사용되기보다는 SSG, SSR, ISR과 조합해서 사용된다.
- 초기 화면을 그리는 것이 중요하지 않고, 실시간성이 중요한 페이지에 적합하다.

---

## 서버 사이드 렌더링(SSR)

SSR에서는 페이지 접근이 발생할 때마다 서버에서 `getServerSideProps`를 호출하고, 그 결과 props를 **서버 측에서 그려서 클라이언트에 전달**한다.

- 접근 시마다 서버에서 데이터를 얻어 화면을 그리기 때문에, **항상 최신 데이터를 기반**으로 페이지 초기 화면을 그릴 수 있어, SEO에 대한 유효성을 기대할 수 있다.
- 서버에서 처리를 하다보니, 다른 방법에 비해 지연이 높아질 가능성이 있다.
- 최신 가격이 표시되는 제품 페이지 등, 항상 최신 데이터를 표시하고자 하는 경우에 적합하다.

### 예제 (`getServerSideProps`)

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

## 점진적 정적 재생성(ISR)

ISR은 SSG의 응용이라고 할 수 있다.

- 사전에 페이지를 생성해서 전송하면서, 동시에 접근이 발생함에 따라 페이지를 다시 생성해서 새로운 페이지를 전송한다.
- 페이지 접근이 발생하면 **사전에 렌더링해서 서버에 저장한 페이지의 데이터를 클라이언트에 전달**한다.
- 이 페이지 데이터에 **유효기간**을 설정할 수 있고, 유효기간이 지난 상태에서 접근하면 백그라운드에서 다시 `getStaticProps`를 실행해서 화면을 그리고, **서버에 저장된 페이지 데이터를 업데이트**한다.
- 서버 측에서 처리를 하지 않으므로, SSG와 마찬가지로 지연을 짧게 유지할 수 있다.
- 어느 정도 최신 데이터를 기반으로 하는 페이지를 초기에 그릴 수 있다.

### 예제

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

## 빌드할 때 렌더링 방식을 확인할 수 있다.

`npm run build`로 빌드하면 하단에 렌더링 방식을 볼 수 있는데, Server가 SSR, Static과 SSG가 SSG, ISR은 ISR을 나타낸다. CSR은 모든 페이지타입과 함께 사용할 수 있으며 기본적으로는 이 타입들에 포함돼있으므로 빌드 결과에서는 표시되지 않는다.

| 종류 | 데이터 취득에 사용하는 주요 함수 | 데이터 취득 시점 | 보충 설명 |
| --- | --- | --- | --- |
| SSG | `getStaticProps` | 빌드 시 | 데이터 취득을 전혀 수행하지 않는 경우도 SSG에 해당함. |
| SSR | `getServerSideProps` | 사용자 요청 시(서버 사이드) | `getInitialProps`를 사용해도 SSR |
| ISR | revalidate를 반환하는 `getStaticProps` | 빌드 시 | ISR은 배포 후에도 백그라운드 빌드가 실행됨 |
| CSR | 그 밖의 임의의 함수(`useSWR` 등) | 사용자 요청 시(브라우저) | CSR은 SSG/SSR/ISR과 동시에 사용 가능 |
