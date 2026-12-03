# Computer Science

프론트엔드 면접에서 자주 나오는 컴퓨터 과학 기초를 정리합니다.

## 목차

[[toc]]

## 기술 질문 {#questions}

::: info 앞으로 정리할 질문
- 운영체제 — 프로세스와 스레드, 동기·비동기
- 브라우저 — 렌더링 과정, 이벤트 루프
- 웹 성능 — 캐싱, 지연 로딩, Core Web Vitals
:::

::: info 예시 페이지
핸드북 페이지는 이렇게 씁니다. **질문은 제목(`####`)으로, 답변은 그 바로 아래 본문에** 적습니다.
:::

### HTTP {#http}

#### 브라우저 주소창에 URL을 입력하면 어떤 일이 일어나나요? {#url-to-page .q}

1. **URL 해석**: 프로토콜·도메인·경로를 나눕니다.
2. **DNS 조회**: 브라우저·OS 캐시를 확인하고, 없으면 DNS 서버에 물어 IP 주소를 얻습니다.
3. **연결 수립**: TCP 3-way handshake 후, HTTPS라면 TLS handshake로 암호화 키를 맞춥니다.
4. **HTTP 요청·응답**: 서버가 HTML을 돌려줍니다.
5. **렌더링**: HTML → DOM, CSS → CSSOM을 만들고 합쳐 렌더 트리를 만든 뒤 레이아웃 → 페인트 → 합성 순서로 화면에 그립니다.

::: tip 꼬리 질문
- DNS 캐시는 어디어디에 있나요?
- 렌더링을 막는(render-blocking) 리소스는 무엇이고 어떻게 줄이나요?
:::

#### GET과 POST의 차이는 무엇인가요? {#get-vs-post .q}

- **GET**은 리소스를 조회합니다. 데이터는 URL 쿼리에 실리고, 같은 요청을 여러 번 보내도 결과가 같은 **멱등성**을 가지며 캐시될 수 있습니다.
- **POST**는 리소스를 생성하거나 처리를 요청합니다. 데이터는 요청 본문에 실리고, 멱등하지 않습니다.
- 본문에 실었다고 안전한 것은 아니며, 민감한 데이터는 HTTPS로 보내야 합니다.

### 보안 {#security}

#### CORS란 무엇이고 왜 필요한가요? {#cors .q}

브라우저는 **동일 출처 정책(SOP)** 때문에 다른 출처(프로토콜·호스트·포트 중 하나라도 다름)의 응답을 스크립트가 읽지 못하게 막습니다.
CORS는 서버가 응답 헤더(`Access-Control-Allow-Origin` 등)로 "이 출처는 읽어도 된다"고 허락해 주는 방식입니다.

- 단순 요청이 아니면 브라우저가 먼저 `OPTIONS` **프리플라이트** 요청을 보내 허용 여부를 확인합니다.
- 쿠키를 함께 보내려면 서버가 정확한 출처와 `Access-Control-Allow-Credentials: true`를 응답해야 합니다.

## CS 노트 {#cs-notes}

### MIME과 MIME 타입, 뭐가 다를까? {#mime-type}

![](/assets/img/tistory/2025-04-15-mime-type/img.png)

웹 개발을 하다 보면 `Content-Type: application/json` 같은 헤더를 자주 보게 되는데, 여기서 말하는 **MIME 타입**은 뭘 의미하고, **MIME**와는 어떤 관계일까 궁금해졌다. **MIME와 MIME 타입의 개념 차이와 역할**을 정리할 것이다.

---

#### MIME란?

> MIME (Multipurpose Internet Mail Extensions)<br>원래는 이메일에서 텍스트 외에 이미지, 오디오, 파일 등을 첨부할 수 있게 만든 표준 규약이다.

- 초기 이메일 시스템은 <strong>텍스트(ASCII 문자)</strong>만 전송 가능했음
- MIME을 통해 이메일 본문에 **파일, 이미지, 비디오 등을 첨부**할 수 있게 됨
- 이후 이 구조가 유용해서, **HTTP 같은 웹 프로토콜에서도 널리 사용**됨

---

#### MIME 타입이란?

> MIME의 표준 형식을 따라 콘텐츠의 종류를 표현하는 문자열

MIME 타입은 **서버가 클라이언트에게 “이건 어떤 종류의 데이터야~”라고 알려주는 역할**을 한다.

##### MIME 타입 형식

```js
<type>/<subtype>
```

##### 예시

| MIME 타입 | 설명 |
| --- | --- |
| `text/plain` | 일반 텍스트 |
| `text/html` | HTML 문서 |
| `application/json` | JSON 데이터 |
| `image/png` | PNG 이미지 |
| `video/mp4` | MP4 동영상 |

---

#### MIME과 MIME 타입의 관계

| 항목 | 설명 |
| --- | --- |
| **MIME** | 텍스트 외 다양한 콘텐츠 전송을 위한 **전체 프로토콜/표준** |
| **MIME 타입** | MIME 표준 내에서 정의된 **개별 콘텐츠의 형식** |
| **관계** | MIME 타입은 MIME의 **핵심 요소 중 하나**로, 콘텐츠의 종류를 명시 |

---

#### 실제 사용 예 (HTTP)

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
