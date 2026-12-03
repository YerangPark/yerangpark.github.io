# CS

<NoteList topic="cs" />

## 면접 질문 {#questions}

::: info 앞으로 정리할 질문
- 운영체제 — 프로세스와 스레드, 동기·비동기
- 브라우저 — 렌더링 과정, 이벤트 루프
- 웹 성능 — 캐싱, 지연 로딩, Core Web Vitals
:::

### 네트워크 {#network}

::: info 예시 페이지
핸드북 페이지는 이렇게 씁니다. **질문은 제목(`###`)으로, 답변은 `::: details` 안에** 적으면 답을 가린 채 스스로 먼저 떠올려 볼 수 있어요.
:::

#### HTTP

##### 브라우저 주소창에 URL을 입력하면 어떤 일이 일어나나요? {#url-to-page}

::: details 답변 보기
1. **URL 해석**: 프로토콜·도메인·경로를 나눕니다.
2. **DNS 조회**: 브라우저·OS 캐시를 확인하고, 없으면 DNS 서버에 물어 IP 주소를 얻습니다.
3. **연결 수립**: TCP 3-way handshake 후, HTTPS라면 TLS handshake로 암호화 키를 맞춥니다.
4. **HTTP 요청·응답**: 서버가 HTML을 돌려줍니다.
5. **렌더링**: HTML → DOM, CSS → CSSOM을 만들고 합쳐 렌더 트리를 만든 뒤 레이아웃 → 페인트 → 합성 순서로 화면에 그립니다.
:::

::: tip 꼬리 질문
- DNS 캐시는 어디어디에 있나요?
- 렌더링을 막는(render-blocking) 리소스는 무엇이고 어떻게 줄이나요?
:::

##### GET과 POST의 차이는 무엇인가요? {#get-vs-post}

::: details 답변 보기
- **GET**은 리소스를 조회합니다. 데이터는 URL 쿼리에 실리고, 같은 요청을 여러 번 보내도 결과가 같은 **멱등성**을 가지며 캐시될 수 있습니다.
- **POST**는 리소스를 생성하거나 처리를 요청합니다. 데이터는 요청 본문에 실리고, 멱등하지 않습니다.
- 본문에 실었다고 안전한 것은 아니며, 민감한 데이터는 HTTPS로 보내야 합니다.
:::

#### 보안

##### CORS란 무엇이고 왜 필요한가요? {#cors}

::: details 답변 보기
브라우저는 **동일 출처 정책(SOP)** 때문에 다른 출처(프로토콜·호스트·포트 중 하나라도 다름)의 응답을 스크립트가 읽지 못하게 막습니다.
CORS는 서버가 응답 헤더(`Access-Control-Allow-Origin` 등)로 "이 출처는 읽어도 된다"고 허락해 주는 방식입니다.

- 단순 요청이 아니면 브라우저가 먼저 `OPTIONS` **프리플라이트** 요청을 보내 허용 여부를 확인합니다.
- 쿠키를 함께 보내려면 서버가 정확한 출처와 `Access-Control-Allow-Credentials: true`를 응답해야 합니다.
:::

---

## 공부 노트 {#notes}

### 임베디드 기초 강의 노트 {#embedded}

<p class="note-desc">OJ튜브 임베디드 강의를 보고 정리한 노트. 큰 그림부터 칩, 전기 상식, GPIO, 코드 분석까지 1~5강을 한 문서로 묶었습니다.</p>

[오제이 튜브의 임베디드 강의 영상](https://www.youtube.com/watch?v=qiEqkPlMgt0&list=PLz--ENLG_8TNjRg1OtyFBvUyV4PHaKwmu)을 보고 정리한 내용입니다. 필요하신 분께서는 자유롭게 참고하세요🙂

1. [큰 그림 그리기](#lecture-1)
2. [칩에 대하여](#lecture-2)
3. [전기 기본 상식](#lecture-3)
4. [GPIO](#lecture-4)
5. [코드 분석하기](#lecture-5)

---

#### 1강. 큰 그림 그리기 {#lecture-1}

##### 1-1강. 임베디드의 큰그림 그리기

1. 전기 전자 양자역학
2. 반도체, 트렌지스터
3. 2진수 부울대수
4. AND OR NOT 등등
5. 컴퓨터 구조 완성

- 트렌지스터 : 전기로 2진수를 표현할 수 있는 소자. (CPU에 트렌지스터가 겁나 많이 들어있음.)
- CPU, 메모리, 하드디스크를 합쳐서 컴퓨터로 동작한다.

###### 용어 차이

- CPU : 트렌지스터가 집약되어 있고, 계산할 수 있는 장치. 빨리 계산하기 위해 임시로 저장하기 위한 **레지스터**까지 다 포함을 한 거임. (컴퓨터로 돌리려면 메모리랑 하드디스크가 추가로 필요.)
- MPU : 계산하고자 하는 장치와 레지스터(계산 속도를 위한 임시 저장 장치)가 하나의 칩 안에 있으면 MPU. 인텔 코어 프로세서, 암코어 이런건 다 MPU.
- MCU : 임베디드 공부할 때 쓰는 ARM 코어같은건 MCU라고 한다. (리모컨은 램이나 하드디스크를 넣을 수 없다. 그럴 때 ARM사에서 설계한 째꼬마난 메모리, 하드를 다 합해서 하나의 칩으로 만듦)
- 범용 컴퓨터 : 일반 PC, 랩탑. 특수한 목적이 아닌 경우.

정리하자면,<br>-> 계산 + 레지스터 = CPU<br>-> 그런 기능을 하나의 칩으로 만든게 MPU<br>-> 거기에 메모리랑 저장장치를 하나의 칩으로 모아서 만든게 MCU

ARM코어를 사용한다는 말은 ARM사에서 만든 칩을 사서 STM이라는 회사에서 사서 flash memory, gpio를 제어할 수 있도록 하나의 칩으로 만든걸 또 MCU라고 부른다.

##### 1-2강. 임베디드 개발자가 하는 일

임베디드 개발물 개발 과정

1. 회로도 그리기
2. 아트웍 작업 (PCB 모양을 만드는 프로그램, 산출물 : 거버파일)
3. 거버파일 생성

- 거버파일이란 PCB 기판 제작하는 기계가 알아먹는 파일을 말함.

5. 업체에 전달 -> PCB 기판 제작
6. PCB가 나옴
7. 부품 구입 진행
8. 부품 실장 (기판에 부품 붙임. 테스트보드는 사람이 일일이 붙여줌.)
9. 보드를 받는다. => 우리는 이게 있어야 코딩을 해서 넣을 수 있음. 유튜버분이 파는게 바로 이거 ㅋㅋ
10. 기본 테스트 -> 여기까지가 hw 개발자가 하는 필수 코스
11. 소프트웨어 올려서 테스트
12. 특정 부품들과 잘 동작하는지 확인. (꽤 오래 걸림)

그래서, 임베디드 SW 개발자는 <strong>하드웨어 디버깅도 할 줄 알아야하고, 하드웨어 이슈도 어느정도 볼 줄은 알아야 한다!</strong> (간단한건)<br>운영체제 자체도 내가 구현해서 올려야하는 그런 일들을 임베디드 개발자가 한다.

---

#### 2강. 칩에 대하여 {#lecture-2}

##### 2-1강 어떤 칩을 골라야 할까?

###### 칩은 어떻게 고를까

고려사항 1. 양산이냐 샘플이냐

- 양산일 경우

1. 단가
2. 수급이 원활한가
3. 안정성이 괜찮은가(사람들이 많이 사용하는 칩)
4. 조건이 맞는가(성능, 소비전력, 온도 조건)
5. 구현의 용이성(샘플 보드가 있는가, 만들어진 회로도가 있는가)

- 샘플, 과제용일 경우

1. 쉽게 구현할 수 있는가
2. 샘플 보드가 있는가
3. 모듈이 구하기 쉬운가

- 그 외

1. 내가 사용해본거
2. 시행착오 끝에 알아낸 제품

###### 칩에 대한 공부

**AVR**

아트멜이라는 회사에서 만든칩이다.<br>AVR칩은 달나라간 우주선에 달린 칩!!<br>MCU의 개념을 이 회사에서 처음으로 만들었다.<br>Register, ADC, UART, Timer, CPU를 한 번에 담고있는 칩.

**특징**은 아래와 같다

- PIC보다 처리 속도가 빠름

- 자원이 풍부함.

- ISP 지원 (In System Programming. 옛날에는 프로그래밍한걸 넣으려면 별도의 기구가 필요했는데, I2C나 SPI통신이나 UART통신을 이용해 프로그래밍한 걸 넣을 수 있게 해주는 기능. -> 임베디드에서 C언어를 쓰게 된 배경이기도 함.)

- PIC보다 4배 빠르고 8051보다 10배 빠르다.

  - 8051은 인텔에서 만든 MCU
  - PIC(Peripheral Interface Controller)은 미국에서 마이크로칩 사에서 만든 MCU

- ARM 은 1990년대 초에 발표했고, 무려 32비트를 지원했다. 32비트인데도 불구하고 가격이 싸고 소비전력도 적다!!!

  - ARM사는 CPU 설계만 하고, 반도체 회사(ex. STM)들이 이 CPU를 사서 MCU로 만들어 판다~
  - 성능 : ARM Cortex-M0 &lt; Coretex-M4 &lt; Coretex-M7
  - ARM은 8비트 마이크로 컨트롤러 시장에서부터 위로는 DSP시장까지 점령했다.
  - 이 강의에서는 M3모델을 쓸건데, 가장 먼저 발표된 모델이다.

**반도체 회사**에는 아래와 같은 애들이 있다.

- STM
- NSXP
- Atmel
- TI

근데, **ARM이 대세인 이유**가 뭐야?

1. 제조사가 아님. (엔비디아가 인수에 실패하기도 함.ㄷㄷ)

- 라이선스를 받아서 동일하게 사용
- 개발 비용이 적게 들어서 가격이 싸짐

3. 가격이 싸다.

- 구조가 간단하고 + 위의 이유로

5. 소비 전력이 적다.
6. 칩 면적이 작다.

- 적은 트랜지스터 사용
- 소형화에 유리, 발열 문제도 적음

8. 고성능 32bit!!

**모델명**을 볼 때는 이런 특징이 있다 참고.

- A : 고성능
- R : 고성능 실시간 처리 목표
- M/L : 저가형

**STM사 제품** 보는 방법<br>ex) STM32F103C8T6 -> STM32 F 103 C 8 T 6

- STM32 : 그냥 네이밍
- F는 플래쉬 / L1이면 저전력, F1이면 범용, F2면 고성능
- 1xx : Cortex-M3을 의미
- C는 핀 수 48/49pin을 가진다. / V가 오면 100pin을 의미.
- 8 : 내부 플레쉬 용량이 65kB
- T : LQfP 패키지 모양 종류
- 6 : 동작 온도가 -40도에서 85도까지 동작한단 의미.이러한 정보는 칩 데이터시트에 설명이 되어있는 것 같다.

###### 앞으로 배울 것들

1. 기본 전기 상식 : 내 보드를 태우는 방법!, 교류/직류의 개념 등
2. 데이터 시트 보는 방법
3. 회로도 보는 방법
4. 오실로 스코프 사용 방법
5. 테스터기 사용 방법

---

#### 3강. 전기 기본 상식 {#lecture-3}

##### 전기 기본 상식

**최소한의 전기를 알아야 하는 이유**

> 1\. 죽지 않기 위해서, 아프지 않기 위해서 <br>2. 내 보드를 태워먹지 않기 위해서, 돈을 절약하고, 선임한테 욕 안먹기 위해서 <br>3. 이거 몰라서 실무에서 고생하는 경우가 있음. <br>4. 일상 생활 할 때도 도움이 됨 <br>5. 자동차 튜닝에도 도움이 됨(?ㅋㅋ) <br>6. 테스터기, 오실로 스코프 등등을 잘 사용하기 위해서

##### 기초 상식

1. 부품이 견딜 수 없는 전압이 가해지면 부품은 타버린다.

- 110~220v를 가해줘야 된다고 하면 그거보다 높은 전압을 주면 안된다.
- 전압 차가 난다는 건 물기둥의 높이가 달라 한쪽으로 쏠리듯이, 결론적으로 <strong>힘의 차이!!</strong>가 나게된다.(물기둥 사이에 서있는 꼬마아이를 생각해보면, 물에 휩쓸려 죽는다~)
- 사실, 물은 아니고 발전소에서 터빈을 돌려서 전기를 만들고 → 자유전자가 많은 곳에서 적은 곳으로 흐르는 특성이 있다.
- 발전소 → 변전기 → RST 삼상(선 3개가 옴) + N상 → 가정 공급 220v → 아답터 5v

2. 전류가 뭘까?

- 알고보니 마이너스 전자가 흐르는 것의 반대 방향(+ → -)이 전류의 흐름이다.![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/image.png)

  ![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/img.png)

. 대부분의 기기들은 자기가 필요한 A(암페아)만큼 가져다 쓴다.즉, V를 맞추고, A는 넉넉하게 쓰는 경우가 대부분이다. (예외도 있긴 함)

- 예를 들어 청소기 아답터에 24V 3A, 청소기에 24V 2A라고 써져있으면 청소기는 아답터로부터 2A만큼 빨아들인다.근데, 아답터에 24V 1.5A, 청소기에 24V 2A 면 **고장난다**.

3. `W == A * V` : 힘 = 전류 \* 볼티지 → 볼트가 엄청높네! 근데 암페아가 엄청 낮어 그러면 그렇게 쎈놈은 아니다~ 이런걸 알 수 있음`Kwh == A * V * 3600 * 1000` : 키로와트시 = 전류 \* 볼티지 \* 3600(한시간) \* 1000(키로)
4. 아래 이미지를 보고 해석해보자.

![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/img_ext.png)

- 정격입력의 `100-240V~`표시는 100V~~240V의 교류를 입력받을 수 있다는 의미다. 구멍만 맞으면 110볼트 나라에서도 꽂을 수 있다~~ 이런 의미. 그리고 0.15암페어를 땡겨다 쓴다.
- 출력은 6V 직류로 출력하고, 최대로 공급할 수 있는 암페아는 0.8A라는 걸 의미한다.

5. 함 더 해석해보자.

   ![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/img_1.png)

   입력은 100~240볼트 교류, 아웃풋은 12볼트 직류에 5.0암페아만큼 최대로 공급 가능하다는걸 의미한다. → 엄청 강력한거임! 노트북이나모니터정도?

> <strong>🤔 아답터가 뭐냐면<br></strong>
>
> ![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/img_2.png)
>
> \- 직류(DC) ; 전류의 흐름과 전압이 일정함<br>- 교류(AC) : 전류의 흐름과 전압이 바뀜
>
> 대부분의 임베디드 전자제품은 직류를 사용한다. 아답터는 교류 전류를 직류로 바꿔주는 놈이다. (컨버터. 반대로 직류를 교류로 바꾸는건 인버터)<br>어떤 장치든 아답터가 필요하다. 눈에 안보이면 내부에 달려있는거다.

###### 그라운드

발전소 → 변전기 → **R**ST**N** → 콘센트 → 아답터 → + <strong>-</strong> → 보드 => 그럼 여기서 보드에서 되돌아가는 -는 어디로 돌아갈까?

바로, 변전기로 다시 돌아간다고 한다! 그럼 결국 발전소를 향해서 간다~

**그라운드**는 회로에서 마이너스를 의미한다.

근데 그라운드가 무조건 0V라는 보장은 없다.

+가 5볼트이고, -가 2볼트이면 통로에는 3볼트가 흐른다.

그래서 통로에 3볼트가 흐른다고 해서 -가 무조건 0볼트라고 볼 수 없다.

**접지**란 플러스와 마이너스 사이에 접지(그라운드, 땅에 연결됨)를 두어서 그쪽으로 흐르게 하는 것.

안두면 누전 등의 상황이 발생해서 잔여 전류가 남았을 때 사람 손이 닿으면 아프다~

###### 마이너스 전압

마이너스 전압은 하나의 기준점에서 그 아래 전압을 가질 때를 의미한다. 꼭 기준점이 0V는 아니다.

##### 중간 정리!

1. 높은 전압을 가하면 고장!
2. 모든 가전 기기는 직류에서 동작한다.
3. 직류에서 쁠 마 반대로 연결하면 고장난다.
4. 교류에서는 반대로 연결해도 된다.

###### 콘센트는 왜 거꾸로 꽂아도 될까?

교류 전원은 전류의 방향이 주기적으로 반복되는 전력 형태를 말한다.

교류 전원은 시간에 따라 전류의 방향이 바뀌는데, 이러한 특성 때문에 콘센트와 플러그는 특정한 전기적 극성을 가지지 않고 양쪽 모두에서 전류를 받거나 제공할 수 있도록 설계되어있다.

반면에 직류 전원의 경우에는 플러스와 마이너스의 극성을 지켜야 올바르게 작동하거나 손상을 방지할 수 있다.

###### 콘센트 양쪽에 젓가락을 꽂고 한 쪽만 잡으면 죽을까?

양쪽을 잡으면 난 죽는다. 우리 몸은 도체다. 전류가 흘러서 몸에 에너지가 발생하고, 에너지땜에 타서 죽음.

한쪽도? 죽을 수 있다! 발전소로 돌아가는 방향이 아니라, 발전소에서 오는 방향의 젓가락을 잡았는데(1/2 확률) 방바닥이 접지가 돼서 0V여서 전류가 통해버리면 죽는다.

근데? <strong>두 개를 잡아도 살 수도 있다.</strong>

→ 차단기가 50A이상 흐를 때 차단시켜버리는 경우에는 우리 몸에 50A이상 흐르지 않는다.

→ 혹은 퓨즈(일정 이상의 전류가 흐르면 퓨즈가 타버려서 내부 줄을 끊어서 전류 흐름을 막아버림)가 전류를 차단시킬 경우도 있다.

###### 쇼트란?

건전지를 보면 플러스극과 마이너스극이 있다.

마이너스극과 플러스극을 전선 하나로 이어버리면 → 점점 전선이 말도안되게 뜨거워진다 → 이걸 쇼트가 났다고 한다.

회로 중간에 저항이 있으면 쇼트가 나지 않는데, 중간에 물에 의해서 저항 없이 전류가 흐르던.. 오실로스코프로 찍어서 흐르던... 해서 **저항 없이 전류가 흐를 경우에는 전류가 무지막지하게 흐르면서 전선이 버티지 못하고 타버리고 → 불이 나고 → 부품이 타고 → 보드가 사망**한다.

쇼트를 발생시키려면?

1. 물을 붓는다.
2. 테스터기나 프로브로 마구 쑤셔댄다.

보드를 망가트리려면?

1. 겨울에 털옷입고 정전기풀충한 뒤 맨손으로 보드 만지기
2. 도체 물체 위에 보드 올려놓기

의외로 많이 하는 실수

1. 전류(신호)는 전선이 연결되어야만 한다.
2. 피복이 벗겨지면 저항이 강해진다.

##### 전기 테스터기(멀티미터)

플루크사 멀티미터를 많이 쓰곤 한다. (근데 고가임 싼건 15 비싼건 100 ㅎㄷㄷ;)

---

#### 4강. GPIO {#lecture-4}

##### 환경 구축

- 환경 구축 완료되는 시점 : 컴파일 + HelloWorld가 출력되는 상황 + 디버깅이 되는 상황

**STM32 Cube IDE**를 쓰는 이유?

1. 무료.
2. ST제품은 세팅만으로 기본 코드가 완성됨

---

##### STM32CubeIDE 프로젝트 생성

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img.png)

###### STM32F103C8T6 칩 선택하기

![칩 선택](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_1.png)
<p class="img-caption">칩 선택</p>

![모델 선택](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_2.png)
<p class="img-caption">모델 선택</p>

PRODUCT INFO에서 칩에 대한 선택을 하고, 리스트에서 **동일한 모델명**을 갖는 애를 찾으면 된다.

![데이터 시트 다운받기](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_3.png)
<p class="img-caption">데이터 시트 다운받기</p>

추가로, 칩 선택 후 우측 상단에서 데이터 시트도 다운 받을 수 있음.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image4.png)

##### STM32F103C8T6 데이터 시트 까보기

![데이터 시트에 있는 점이 칩에도 있다.](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_15.png)
<p class="img-caption">데이터 시트에 있는 점이 칩에도 있다.</p>

![데이터 시트에 있는 점이 칩에도 있다.](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_16.png)
<p class="img-caption">데이터 시트에 있는 점이 칩에도 있다.</p>

칩은 암묵적으로 검정색 점이 있는 곳이 1번 핀이다.

칩에도 자세히 보면 점이 있다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image6.png)

자, 이제 다시 IDE로 넘어와서 Next를 누르면 아래와 같은 창이 뜨는데, 이름을 기입하고 Finish를 누른다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_4.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image7.png)

perspective now? 라는 다이얼로그가 뜨면 Yes를 누르고 기다린다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_5.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image8.png)

그럼 이렇게 생긴 유아이가 뜨고, 각 핀별로 기능을 쉽게 할당할 수 있다!

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image9.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_6.png)

---

##### 이제 보드를 연결해보자

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img.jpg)

ST Link로 연결하면 전원도 함께 들어간다. 이렇게 연결하면 된다.

##### 코드를 보자

ST 로그인을 안하면 아래와 같이 메세지가 뜨면서 코드가 생성이 안된다.

ST 계정 생성을 하고 로그인 한 뒤 Project > Generate Code를 선택한다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_17.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_18.png)

###### main.c 열어보기

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_7.png)

코드를 짤 때 주의할 점이 있는데, USER Code Begin Includes와 End Includes 사이에 내 코드를 넣어야 한다. 💥<strong>다른데에 넣으면 안된다!</strong>💥

ioc에서 GPIO설정 등을 바꾸고 `Ctrl`+`S`로 저장을 하고 제너레이트 코드하게되면 코드를 자동으로 만들어주는데, 저 위치에 넣은 코드가 아니면 다 날아간다. 그리고 주석을 한글로 달면 깨진다.

##### 맨 처음 타는 코드인 HAL_Init()에서부터 디버깅 해보기

main() 함수에 있는 HAL_Init() 함수 위치에 중단점을 찍고 디버그 버튼을 눌러서 디버깅을 해보자.

다이얼로그가 뜨면 OK를 누르고, 새로운 버전이 있는 것 같다~ 하면 NO, 그 다음에 파일 포함 여부에서는 OK를 누른다.

![만약 ST Link가 연결이 안되어있으면 이런 에러가 뜬다.](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_8.png)
<p class="img-caption">만약 ST Link가 연결이 안되어있으면 이런 에러가 뜬다.</p>

![OK를 누르면 업데이트하도록 다이얼로그가 뜨고, 그 창에서 ST Link 업데이트를 진행하면 이 에러는 사라진다.](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_9.png)
<p class="img-caption">OK를 누르면 업데이트하도록 다이얼로그가 뜨고, 그 창에서 ST Link 업데이트를 진행하면 이 에러는 사라진다.</p>

(만약 나중에 STLink Utility를 이용해 업데이트 하는 방법이 필요하다면 4강의 STDLink 커넥션하기를 다시 보자.)

이러한 에러를 다 해결하고 나면 디버깅 뷰로 바뀐다.

##### 핀 세팅하기

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_19.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_20.png)

ioc를 더블클릭해서 핀세팅 뷰로 바꾸고, System Core > SYS를 선택한다.

그리고 보통 **시리얼 와이어**를 선호한다. → **핀 2개만 이용해서(핀을 아껴서) 컨트롤 가능**해서.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image15.png)![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/99a40e2f-047c-4956-ae74-4e4a534e8049.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_10.png)

그럼 이렇게 우측 뷰에서 핀에 **하이라이트**가 된다. (이것이 바로 이 IDE의 장점!!!)

그리고 저장을 하고 Code generate를 하자.

디버깅을 해보기 위해서, 아까 말했던 HAL_Init(), SystemClock_Config() 에 중단점을 찍고,

while(1) 반복문 안에는 헬로월드를 찍을 수 없으니, HAL_Delay를 통해 딜레이를 줘보자. 그 결과는 아래와 같다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_11.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image17.png)

임베디는 운영체제가 없는 코드를 짜게 되고, 우리가 직접 운영체제를 짜게 되는데

임베디드는 while문 하나, 루프 하나에서 다 돈다고 보면 된다.

우리는 직접 운영체제를 짜기 때문에 컴파일러가 다르다.

##### GPIO를 제어해보자.

우선 회로도를 한 번 보자. (회로도는 키트 구매자에게 제공되는 pdf라서 첨부하지 않았습니다.)

가운데 나와있는 CPU 회로도를 보면 1~24번 핀까지 그려져 있는데, 저 핀이 우측 데이터 시트에서 봤던 핀 번호랑 동일한거다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image18.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_12.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image5.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_13.png)

LED를 한 번 연결해볼건데, LED는 핀 중 PC13이라는 GPIO를 제어하면 되고, LED는 보드상에서 D2라는 표시가 되어있는 곳에 있다. D2는 아래 그림에 표시해두었다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_21.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_22.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image20.png)

###### 이제 PC13이라는 핀을 제어해보자.

PC13핀을 누르고 GPIO_Output을 할당한다.

카테고리에서 GPIO를 선택하고, 해당 핀을 선택하면 하단에 Configuration을 설정할 수 있게 된다.

그럼 아래 그림과 같이 항목을 선택해준다. 각 항목이 선택된 이유는 다음 강의에서 설명해주신다고 함.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image21.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_23.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_24.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_25.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image23.png)

그 다음 세이브하고 제너레이트 코드한다.

(시청자 질문) DMA도 예외로 볼 수 있지 않냐?

DMA로 와도 내부 인터럽트로 확인이 가능하다.

startup_stm32f103c8tx.s를 보면 어셈블리 코드가 있고

stm32f1xx_It.c를 보면 인터럽트 함수가 있다. 이 코드에 핸들러가 있다고 치면, 어셈블리 코드에 매핑이 되어있다.

이건 나중에~ 설명해준다고 하심

###### 핀 제어 코드

HAL_GPIO_WritePin() 함수를 이용해 핀을 제어할 것이다.

```c
HAL_GPIO_WritePin(GPIOx, GPIO_Pin, PinState);
```

- `GPIOx` : 핀 그룹
- `GPIO_Pin` : 핀 넘버
- `PinState` : 할당할 핀의 상태

어떤 값을 적어줘야 하는지는 헤더파일을 보면 되는데, 헤더쪽에는 아래와 같이 정의가 되어있다. (아까 내가 추가하고 빌드해서 생긴 코드!)

```cpp
/* Private defines -----------------------------------------------------------*/
#define GPIO_LED_Pin GPIO_PIN_13
#define GPIO_LED_GPIO_Port GPIOC
```

저기 적혀있는 GPIO_PIN_13도 어딘가에 디파인되어있는 애다.

그리고 모두 비트연산을 하고있는 것이다.

```c
#define GPIO_PIN_13 ((uint16_t)0x2000) /* Pin 13 selected */
```

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_14.png)

→ 0x2000을 헥사로 까보면 13번째 비트에 1이 들어가있는걸 볼 수 있다.

그래서 결과적으로 추가할 코드는 아래와 같다

```c
while (1)
{
    HAL_GPIO_WritePin(GPIO_LED_GPIO_Port, GPIO_LED_Pin, 1/* HIGH */);
    HAL_Delay(100);
    HAL_GPIO_WritePin(GPIO_LED_GPIO_Port, GPIO_LED_Pin, 0/* LOW */);
    HAL_Delay(100);
}
```

---

##### 결과물!

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img.gif)

##### GPIO Input을 이용해 스위치로 LED 컨트롤하기

우선 회로도를 보면, PA0이라는 핀을 Input으로 사용하겠다고 표시해두었다.

ioc로 가서 PA0에 GPIO_Input을 할당한다.

그리고 아래와 같이 Configuration을 설정하고 저장한다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_26.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_27.png)

<strong>![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image25.png)루프 내 코드</strong>

```c
if (!HAL_GPIO_ReadPin(GPIO_SW_GPIO_Port, GPIO_SW_Pin)) {
    HAL_GPIO_WritePin(GPIO_LED_GPIO_Port, GPIO_LED_Pin, 0/* LOW */);
}
else {
    HAL_GPIO_WritePin(GPIO_LED_GPIO_Port, GPIO_LED_Pin, 1/* HIGH */);
}
HAL_Delay(100);
```

###### 결과!

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_1.gif)

다음 시간에는 코드 분석을 해보고, 라이브러리 안쓰고 직접도 해보고~ 할 것이다.

---

#### 5강. 코드 분석하기 {#lecture-5}

##### HAL 드라이버 분석하는 법

지난 시간에 HAL을 이용해서 뭘 했었냐면,

- main()함수 내부에 HAL_Init() 함수를 호출하는 부분에 중단점을 찍었었다.
- 딜레이를 줄 때 HAL_Delay()함수로 딜레이를 주기도 했다.
- 핀을 제어할 때에는 HAL_GPIO_WritePin()을 이용해서 제어했었다.

이번 시간에는 HAL 드라이버에 의존하지 않고, **순수하게 내 코딩만으로 Write 기능을 구현**해보는 것이 목적이다.

임베디드는 코드는 몇 줄 안되지만, 내가 그 과정을 이해하고 코드로 표현하기까지는 수많은 시간이 필요하다. (알아야 될 지식이 참 많다...)

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/1.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img.png)

(알아만 두기) 우리 프로젝트는 Startup 디렉토리 하위에 있는 어셈블리 코드인 startup_stm32~.s 파일에서 시작한다.

##### 코드 분석 시작!

###### `HAL_Init()`의 `__HAL_FLASH_PREFETCH_BUFFER_ENABLE()`

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_1.png)

- `PREFETCH_ENABLE`이 뭔진 모르겠지만, 값이 True이면서, `STM32F103xB`칩에 해당하므로 안쪽 defined 문에도 걸려서 `__HAL_FLASH_PREFETCH_BUFFER_ENABLE()` 함수를 실행하게 된다.
- `__HAL_FLASH_PREFETCH_BUFFER_ENABLE()` 함수 정의부는 아래와 같다.

<strong>😫 아~ 뭐라는거야~~</strong>

- ` #define __HAL_FLASH_PREFETCH_BUFFER_ENABLE() (FLASH->ACR |= FLASH_ACR_PRFTBE)`
- 잘 모르지만, 이대로 둘 순 없다. 우리는 IDE가 제공해주는 죠~은 기능을 활용하기 위해 (Ctrl+클릭)과 grep 대신 사용하는 (Ctrl+H)를 이용해서 쫓아갈 수 있다! 결과는 아래와 같다.이걸 통해 알 수 있는 것은, 결과적으로 `FLASH`는 `0x40022000` 번지를 조작한다는 것이다.
- ` #define __HAL_FLASH_PREFETCH_BUFFER_ENABLE() (FLASH->ACR |= FLASH_ACR_PRFTBE) #define FLASH ((FLASH_TypeDef *)FLASH_R_BASE) #define FLASH_R_BASE (AHBPERIPH_BASE + 0x00002000UL) /*!< Flash registers base address */ #define AHBPERIPH_BASE (PERIPH_BASE + 0x00020000UL) #define PERIPH_BASE 0x40000000UL /*!< Peripheral base address in the alias region */`

근데, 이렇게 하나하나 트래킹하지 않더라도 값을 알 수 있는 방법이 있다!

디버깅 모드일 때 탭에서 Expressions탭에서 식을 입력하면 값을 알 수 있다!!

![디버깅 모드일 때 Expressions 탭 이용하기](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_2.png)
<p class="img-caption">디버깅 모드일 때 Expressions 탭 이용하기</p>

- 그렇다면, `FLASH->ACR`이란?

  ![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_3.png)

  주소값을 찍어보니 위에 FLASH와 동일하다.

- 그럼, `FLASH_ACR_PRFTBE`이란? 16!

  ![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_4.png)

- 찾은 값을 대입 하면 아래와 같다.

- `*(40022000) |= 16; *(40022000) = *(40022000) | 16;`

- `#define FLASH ((FLASH_TypeDef *)FLASH_R_BASE)` 문장에서 쓰인 FLASH_TypeDef 정의부를 보면 구조체 내용이 아래와 같다.FLASH의 주소가 `0x40022000`이지만 `0`이라고 가정했을 때, (10진수 기준)

  - **0번지 : ACR 세팅 번지**
  - 4번지 : KEYR 세팅 번지
  - 8번지 : OPTKEYR 세팅 번지
  - 12번지 : SR
  - 16번지 : CR
  - 20번지 : AR
  - 24번지 : RESERVED
  - 28번지 : OBR
  - 32번지 : WRPR<br>그러므로, FLASH->ACR을 하면 0번지에 접근이 된다.

- ` typedef struct { __IO uint32_t ACR; __IO uint32_t KEYR; __IO uint32_t OPTKEYR; __IO uint32_t SR; __IO uint32_t CR; __IO uint32_t AR; __IO uint32_t RESERVED; __IO uint32_t OBR; __IO uint32_t WRPR; } FLASH_TypeDef;`

- 추후, FLASH의 OBR에 4값의 세팅이 필요하다 하면, `FLASH->OBR|=4`를 이용하면 된다.

- FLASH의 실 주소인 `0x40022000` 기준으로 번지수를 다시 정리해보면

  - 4002200**0**번지 : `FLASH->ACR`
  - 4002200**4**번지 : `FLASH->KEYR`
  - 4002200**8**번지 : `FLASH->OPTKEYR`
  - 400220**0c**번지 : `FLASH->SR`
  - 400220**10**번지 : `FLASH->CR`
  - 400220**14**번지 : `FLASH->AR`
  - 400220**18**번지 : `FLASH->RESERVED`
  - 400220**1C**번지 : `FLASH->OBR`
  - 400220**20**번지 : `FLASH->WRPR`

- `#define __IO volatile`란? 최적화를 방지하는 용도의 키워드.최적화는 컴파일러가 한다. `int a = 3; a = 7; a = 3; a = 12;` 이런 코드가 있다고 해보자. `printf("%d\n",a);`로 출력했을 때, 우리 똑똑이 컴파일러는 `int a = 12;` 로 줄여서 생각해버린다.`*a=0x03; a|=1; a|=0; a|=1; a|=0;` 이런 식으로 제어를 했다고 치자.<br>우리 헛똑똑이(?) 컴파일러는 `*a=0x03; *a=0;`만 놔두고 나머지 수행을 빼버린다.

- 또 이런 경우도 있다.<br>`a=3; while() {if (a) { ... }}`이런 코드에서 a는 3일 수 밖에 었으니, `if (3) { ... }`이렇게 바꿔버리는 것이다!<br>임베디드에서는 최적화 방지가 필요하다.

- 그런데, GPIO를 제어한다고 생각해보자.

- <strong>최적화를 왜 방지해??</strong> 🙄

###### 분석한 코드 정리

`(FLASH->ACR|=FLASH_ACR_PRFTBE)`는 아래와 같다.

```c
volatile unsigned int *reg = 40022000;
*reg |= 16;
```

- 여기서 16은 왜 16이야?

  - `FLASH_ACR_PRFTBE`를 따라가보면 `(0x1UL << 4U)`를 의미한다.
  - U는 unsigned를 의미한다. 그러니까 `1<<4`와 같다. 1을 옆으로 4칸 밀면 0001 0000이므로, 10진수로 16이라는 값을 가지게 된다.

##### 데이터 시트와 연동해서 보자.

데이터 시트에서 ACR을 한 번 검색해보자.

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_5.png)

- 구조체가 왜 그렇게 짜여져있는지, 데이터 시트에 적힌 구성과 함께 보면 이해된다!

좀 더 넘기다 보면...

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_6.png)

- ACR의 역할에 대해서도 설명해주고 있다.
- 프리페치를 on/off하고, 메모리 액세스 시간 제어할 때 사용하나보다~ 정도 이해하고 넘어가자.

또 넘기다 보면

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_7.png)

- ACR의 약자도 알게된다! Access Control Register였구나!
- 아까 우리가 `1<<4`연산을 했었는데, 그 연산을 똑같이 해보면, 하늘색 표시한 `PRFTBE`가 그에 해당한다.
- 그리고 그 `PRFTBE`는 프리패치 버퍼를 활/비활성화하는 역할을 한다.

##### 결론적으로 이 코드가 의미하는 것은

플래시 메모리의 프리패치 기능을 활성화 했다. 각 부품마다 속도가 다른데, CPU가 가장 빠르고 그 외에 레지스터, 램, 하드디스크, 이런 애들도 있다.

CPU &lt;-> Register &lt;-> RAM &lt;-> HardDiskDrive &lt;-> FlashMemory(SSD)

윈도우는 하드디스크에 저장되고, 전원을 누르는 순간 하드디스크에 있는 메모리가 램으로 올라온다. 그리고, 자주 사용되는 것은 CPU 내부의 레지스터에 등록해서 사용한다. cpu와 램에 접근하는 것이 선이 몇가닥이냐에 따라서 32bit..이런 비트가 결정된다.

램과 하드디스크 간에는 굉장히 속도가 느리다. 우리는 추가로 플래쉬 메모리를 사용하는데, 이건 속도를 보완하기 위해서 사용한다. 플래쉬 메모리에 있는 무언가를 가져와서 빨리 돌리게 하기 위한 기능이 프리패치구나~라고 이해할 수 있다.

##### 컴퓨터 배경지식이 중요하다.

위에 설명한 구조에 대해서 텍스트 파일을 열고, 편집하는 과정을 정리해 둘테니 참고하자.

> **텍스트 파일 편집 과정**<br><br>1. 사용자가 텍스트 편집 프로그램을 실행하면, 운영 체제는 하드디스크에서 해당 프로그램의 실행 파일을 찾아와 RAM으로 복사함. <br>2. CPU는 RAM에 있는 텍스트 편집 프로그램의 명령어를 실행하여 프로그램을 시작하고, 필요한 계산을 수행함. <br>3. 사용자가 편집하려는 텍스트 파일을 열면, 하드디스크에서 파일을 읽어와 RAM으로 로드(파일 내용 임시로 저장)함. <br>4. 사용자가 텍스트를 편집하면, RAM에 있는 데이터가 레지스터로 이동하여 계산 및 편집 작업이 수행됨. <br>5. 사용자가 저장 버튼을 클릭하면, 수정된 텍스트 데이터가 다시 RAM으로 이동하고, 이후 하드디스크 또는 플래시 메모리에 저장됨. <br>6. 텍스트 편집 작업이 완료되면, CPU는 프로그램을 종료하고 RAM에 저장된 데이터를 정리(사용한 메모리 공간 해제)함.<br><br>정리하자면, CPU는 중앙에서 모든 명령을 제어하고 데이터를 처리하는 핵심 역할을 하며, 하드디스크와 RAM은 데이터의 저장과 임시 보관을 담당하고, 레지스터는 중간 결과를 저장하는 데 사용된다.
