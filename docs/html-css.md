# HTML·CSS

## 목차

[[toc]]

## HTML {#html}

### 문서 구조와 마크업 {#html-markup}

#### HTML Doctype이 무엇인지 설명해주세요 {#fe-60 .q}

`<!DOCTYPE html>`은 이 문서를 어떤 규칙으로 해석해야 하는지 브라우저에 알려 주는 선언으로, 문서 맨 첫 줄에 둡니다.

- HTML 4.01, XHTML 시절에는 버전마다 긴 DTD 문자열을 적어야 했지만, **HTML5**부터는 `<!DOCTYPE html>` 한 줄이면 됩니다.
- 태그가 아니라 **선언문**이며 대소문자를 구분하지 않습니다.
- 선언이 없으면 브라우저가 옛날 페이지와의 호환을 위해 **쿼크 모드(quirks mode)** 로 렌더링할 수 있습니다. 이 모드에서는 박스 크기 계산 등이 표준과 다르게 동작해 레이아웃이 예상과 달라질 수 있습니다.
- 반대로 선언이 있으면 **표준 모드(standards mode)** 로 렌더링되어 브라우저 간 결과가 일관됩니다.

따라서 생략하지 말고 항상 문서 최상단에 넣어 주는 것이 좋습니다.

```html
<!DOCTYPE html>
<html lang="ko">
  <head><meta charset="UTF-8" /></head>
  <body></body>
</html>
```

##### 추가 학습 자료

- [[생활코딩] HTML - DOCTYPE](https://www.youtube.com/watch?v=EgT5520Ztek)
- [[MDN] Doctype](https://developer.mozilla.org/ko/docs/Glossary/Doctype)
- [[위키백과] Document type declaration](https://ko.wikipedia.org/wiki/%EB%AC%B8%EC%84%9C_%ED%98%95%EC%8B%9D_%EC%84%A0%EC%96%B8)

#### 시맨틱 마크업을쓰는 이유는 무엇인가요? {#semantic .q}

`<header>`, `<nav>`, `<main>`, `<article>`, `<button>`처럼 의미가 있는 태그를 쓰면

- 스크린 리더 같은 보조 기술이 구조를 이해할 수 있어 **접근성**이 좋아지고,
- 검색 엔진이 내용을 더 잘 파악하며,
- 코드를 읽는 사람도 구조를 바로 알 수 있습니다.

##### 추가 학습 자료

- [[요즘 IT] 알아두면 쓸모 있는 '시맨틱 마크업' 개념 정리](https://yozm.wishket.com/magazine/detail/2495/)

#### HTML 데이터 속성(data-)은 무엇인가요? {#fe-57 .q}

데이터 속성은 `data-` 접두사를 붙여 HTML 요소에 원하는 값을 직접 붙여 두는 사용자 정의 속성입니다.

- **선언**: `data-` 뒤에 소문자와 하이픈으로 이름을 짓습니다. 표준 속성과 이름이 겹치지 않아 안전합니다.
- **JS 접근**: `element.dataset`으로 읽고 쓰며, 하이픈 이름은 **camelCase**로 바뀝니다(`data-item-id` → `dataset.itemId`). 값은 항상 **문자열**입니다.
- **CSS 활용**: 속성 선택자로 상태별 스타일을 주거나 `attr()`로 값을 화면에 출력할 수 있습니다.
- **용도**: 목록 항목의 id처럼 이벤트 처리에 필요한 값을 요소에 묶어 둘 때 유용합니다. 특히 이벤트 위임에서 어떤 항목이 눌렸는지 구분할 때 자주 씁니다.

```html
<li data-item-id="42" data-status="done">장보기</li>
```

```js
list.addEventListener('click', (e) => {
  const { itemId, status } = e.target.dataset; // "42", "done"
});
```

```css
li[data-status='done'] { text-decoration: line-through; }
```

민감한 정보는 그대로 노출되므로 넣지 않아야 합니다.

##### 추가 학습 자료

- [[MDN] 데이터 속성 사용하기](https://developer.mozilla.org/ko/docs/Learn/HTML/Howto/Use_data_attributes)

### 접근성과 웹 표준 {#html-accessibility}

#### image 요소의 alt 속성은 어떤 목적으로 사용하나요? {#fe-80 .q}

`alt`는 이미지를 볼 수 없는 상황에서 이미지가 전달하려던 정보를 텍스트로 대신 전해 주는 속성이라 단순한 설명 이상의 역할을 합니다.

- **접근성**: 스크린 리더가 `alt` 값을 읽어 주기 때문에, 시각 장애가 있는 사용자도 이미지의 의미를 알 수 있습니다.
- **대체 표시**: 경로가 잘못됐거나 네트워크가 느려 이미지가 뜨지 않으면 그 자리에 텍스트가 보입니다.
- **SEO**: 검색 엔진은 `alt`를 참고해 이미지 내용을 파악하므로 이미지 검색 노출에도 영향을 줍니다.

다만 모든 이미지에 설명을 적어야 하는 것은 아닙니다. 꾸밈용 아이콘이나 구분선처럼 의미가 없는 이미지는 **`alt=""`** 로 비워 두어 스크린 리더가 건너뛰게 하는 것이 좋습니다. `alt` 속성 자체를 빼면 파일명을 읽어 버릴 수 있으니, 비우더라도 속성은 남겨 둡니다.

```html
<img src="chart.png" alt="2024년 월별 매출이 꾸준히 증가하는 막대 그래프" />
<img src="divider.svg" alt="" />
```

##### 추가 학습 자료

- [[MDN] image alt 속성](https://developer.mozilla.org/ko/docs/Web/HTML/Element/img#alt)
- [[SNC lab] 대체 텍스트 올바르게 제공하기](https://brunch.co.kr/@snclab/2)

#### 웹 접근성의 개념과 개선 방법에 대해 설명해주세요 {#fe-24 .q}

웹 접근성은 장애 유무, 나이, 사용 환경과 관계없이 누구나 웹 서비스의 정보와 기능을 동등하게 이용할 수 있도록 만드는 것입니다. 장애인뿐 아니라 느린 네트워크, 한 손 사용, 강한 햇빛 아래 화면처럼 일시적인 제약을 겪는 사용자 모두에게 도움이 됩니다.

개선 방법은 다음과 같습니다.

- **시맨틱 마크업**: `<button>`, `<nav>`, `<main>`처럼 의미 있는 태그를 써서 보조 기술이 구조를 이해하게 합니다.
- **대체 텍스트**: 이미지에 `alt`, 폼 요소에 `<label>`을 연결합니다.
- **ARIA**: 네이티브 태그로 표현하기 어려운 모달, 탭 같은 동적 UI에 `role`, `aria-*` 속성으로 상태와 역할을 알려 줍니다.
- **키보드 접근**: Tab으로 모든 기능에 닿을 수 있게 하고, 포커스 표시를 지우지 않습니다.
- **색 대비**: 텍스트와 배경의 대비를 충분히 확보하고, 색만으로 정보를 전달하지 않습니다.

현실적으로 모든 장애 유형을 한 번에 완벽히 대응하기는 어렵습니다. 체크리스트를 채우는 데 집중하기보다 스크린 리더나 키보드로 직접 서비스를 써 보며 사용자가 실제로 막히는 지점을 찾고, 우선순위를 정해 점진적으로 개선하는 것이 중요합니다.

##### 추가 학습 자료

- [[10분 테코톡] 블링의 웹 접근성](https://www.youtube.com/watch?v=yLZZi5E7NTU)

#### 웹표준이 무엇인가요? {#fe-140 .q}

웹 표준은 W3C, WHATWG, Ecma(TC39), IETF 같은 기구가 정한 HTML, CSS, JavaScript, HTTP 등의 공통 규격으로, 웹 페이지가 어떤 브라우저와 기기에서든 같은 방식으로 동작하도록 하기 위한 약속입니다.

- **호환성**: 특정 브라우저 전용 코드 대신 표준을 따르면 한 번 작성한 코드가 여러 환경에서 동작해, 브라우저별 분기와 유지보수 비용이 줄어듭니다.
- **사용자 경험**: 사용자는 어떤 브라우저, OS, 기기를 쓰더라도 같은 콘텐츠와 기능을 이용할 수 있습니다.
- **접근성, SEO**: 표준에 맞는 시맨틱 마크업은 스크린 리더와 검색 엔진이 문서를 정확히 해석하는 데 도움이 됩니다.
- **미래 대응**: 브라우저는 표준을 기준으로 발전하므로, 표준 코드일수록 업데이트 후에도 깨질 위험이 적습니다.

반대로 표준을 무시하면 일부 브라우저에서 레이아웃이 깨지거나 기능이 동작하지 않고, 다양한 모바일 기기에서 경험이 크게 나빠질 수 있으며 보안 문제로 이어지기도 합니다.

##### 추가 학습 자료

- [[MDN] Web standards](https://developer.mozilla.org/ko/docs/Glossary/Web_standards)
- [[HPP] 정보통신접근성(웹 접근성) 및 웹 표준 준수 가이드 안내](https://www.hrstpolicy.re.kr/kistep/kr/introduce/WebAcsGuide.html?menuId=2007104&rootId=2007000)

## CSS {#css}

### CSS 기초 {#css-basics}

#### `box-sizing: border-box`는 무엇을 바꾸나요? {#border-box .q}

기본값 `content-box`에서는 `width`가 콘텐츠 영역만의 너비라, padding과 border가 더해져 실제 크기가 커집니다.
`border-box`에서는 `width`에 padding과 border가 **포함**되어, 지정한 크기 그대로 보입니다.

##### 추가 학습 자료

- [[MDN] box-sizing](https://developer.mozilla.org/ko/docs/Web/CSS/box-sizing)
- [[생활코딩] CSS 수업 - box-sizing](https://www.youtube.com/watch?v=9BXZq8TzqH8)

#### 길이 단위 px, em, rem에 대해 각각 설명해주세요 {#fe-56 .q}

세 단위의 차이는 크기를 계산할 때 **무엇을 기준으로 삼느냐**입니다.

- **px**: 고정된 CSS 픽셀 단위입니다. 값이 예측 가능하지만, 사용자가 브라우저 기본 글자 크기를 키워도 따라 커지지 않아 접근성 면에서 불리할 수 있습니다.
- **em**: **현재 요소의 font-size**를 기준으로 합니다(`font-size`에 쓰면 부모의 font-size가 기준). 중첩될수록 배율이 곱해져 크기가 의도치 않게 커지거나 작아질 수 있습니다.
- **rem**: **루트(`<html>`) 요소의 font-size**를 기준으로 합니다. 중첩과 상관없이 일정하고, 사용자의 기본 글자 크기 설정도 반영되어 전역 크기 체계에 적합합니다.

```css
html { font-size: 16px; }
.parent { font-size: 20px; }
.parent .child { font-size: 1.5em; } /* 30px */
.parent .other { font-size: 1.5rem; } /* 24px */
```

**em이 더 나은 경우**: 컴포넌트 내부를 자신의 글자 크기에 비례시키고 싶을 때입니다. 버튼의 `padding`을 em으로 주면 버튼 글자 크기만 바꿔도 여백이 함께 비례해 조정됩니다. 보통 전체 크기 체계는 rem, 컴포넌트 내부 비율은 em으로 나눠 사용합니다.

##### 추가 학습 자료

- [[DaleSeo] CSS 상대 단위 - em과 rem](https://www.daleseo.com/css-em-rem/)
- [[드림코딩] 프론트엔드 필수 반응형 CSS 단위 총정리 (EM과 REM) | Responsive CSS Units](https://www.youtube.com/watch?v=7Z3t1OWOpHo)

#### CSS 명시도(Specificity)에 대해서 설명해주세요 {#fe-114 .q}

명시도(specificity)는 같은 요소의 같은 속성에 여러 규칙이 겹칠 때 어떤 규칙을 적용할지 정하는 **선택자의 가중치**입니다.

- 가중치는 **(ID, 클래스, 요소)** 세 자리로 계산하고 왼쪽 자리부터 비교합니다.
  - ID 선택자 `#a` → (1, 0, 0)
  - 클래스, 속성 선택자, 의사 클래스 `.a`, `[type]`, `:hover` → (0, 1, 0)
  - 요소 선택자, 의사 요소 `div`, `::before` → (0, 0, 1)
- 왼쪽 자리가 하나라도 크면 이기므로, 클래스를 아무리 많이 붙여도 ID 하나를 넘지 못합니다.
- **인라인 스타일**은 선택자보다 우선하고, 명시도가 같으면 **나중에 선언된 규칙**이 적용됩니다.
- `*`, `:where()`는 명시도가 0이고, `:is()`, `:not()`은 괄호 안에서 가장 높은 선택자의 명시도를 따릅니다.

```css
.card .title { color: gray; } /* (0, 2, 0) */
#main h2     { color: navy; } /* (1, 0, 1) → 적용 */
```

명시도와 상관없이 강제로 덮어쓰려면 `!important`를 붙이면 됩니다. 하지만 이를 다시 이기려면 또 `!important`가 필요해져 스타일 관리가 꼬이므로, 외부 라이브러리 스타일을 덮어써야 하는 경우처럼 꼭 필요할 때만 사용하는 것이 좋습니다.

##### 추가 학습 자료

- [[specifishity] 물고기 그림으로 알아보는 css 명시도](https://specifishity.com/)
- [[MDN] 명시도](https://developer.mozilla.org/ko/docs/Web/CSS/CSS_cascade/Specificity)

#### CSS 의사 요소(Pseudo-elements)란 무엇인가요? {#fe-86 .q}

의사 요소(pseudo-element)는 `::`로 시작하는 선택자로, HTML에 실제로 없는 **요소의 특정 부분**을 가리키거나 가상의 요소를 만들어 스타일을 입힐 때 사용합니다.

- `::before`, `::after`: 요소 내용의 앞/뒤에 가상 요소를 만듭니다. `content` 속성이 있어야 렌더링됩니다.
- `::first-letter`, `::first-line`: 첫 글자, 첫 줄에만 스타일을 적용합니다.
- `::placeholder`, `::selection`: 입력창의 안내 문구, 드래그로 선택된 텍스트를 꾸밉니다.

마크업을 늘리지 않고 장식을 추가할 수 있다는 것이 장점입니다.

```css
.required::after {
  content: '*';
  color: crimson;
  margin-left: 2px;
}
```

**의사 클래스와의 차이**: 의사 클래스(`:hover`, `:focus`, `:nth-child()`)는 콜론 하나를 쓰고, 요소가 **어떤 상태나 조건에 있을 때** 그 요소 전체를 선택합니다. 반면 의사 요소는 **요소의 어느 부분인지**를 선택합니다. 그래서 `a:hover::after`처럼 둘을 함께 쓸 수도 있습니다.

##### 추가 학습 자료

- [[TCP School] 의사 요소](https://www.tcpschool.com/css/css_selector_pseudoElement)
- [[TCP School] 의사 클래스](https://www.tcpschool.com/css/css_selector_pseudoClass)

#### Reset CSS와 Normalize CSS가 무엇인가요? {#fe-79 .q}

둘 다 브라우저마다 다른 기본 스타일(user agent stylesheet) 때문에 생기는 차이를 없애려는 CSS지만, 접근 방식이 다릅니다.

- **Reset CSS**: `margin`, `padding`, 제목 크기, 목록 기호 등 기본 스타일을 **전부 지우고** 0에서 시작합니다. 브라우저 영향을 거의 받지 않지만, 제목이나 목록 같은 스타일도 모두 직접 다시 정의해야 합니다.
- **Normalize CSS**: 쓸모 있는 기본 스타일은 **살려 두고**, 브라우저마다 다르게 보이는 부분과 알려진 버그만 맞춰 줍니다. 기본 모양이 남아 있어 바로 쓰기 편하지만, 완전히 통제된 출발점은 아닙니다.

```css
/* Reset 방식 */
ul, ol { margin: 0; padding: 0; list-style: none; }

/* Normalize 방식: 차이 나는 부분만 통일 */
button, input { font: inherit; }
```

**선택 기준**: 디자인 시스템처럼 모든 요소의 모양을 직접 정의하는 프로젝트라면 Reset이, 빠르게 만들어야 하거나 기본 스타일을 활용하고 싶다면 Normalize가 적합합니다. 실무에서는 둘을 섞은 형태의 모던 리셋을 쓰거나 Tailwind의 Preflight처럼 프레임워크가 제공하는 것을 사용하기도 합니다.

##### 추가 학습 자료

- [[DaleSeo] CSS Normalize와 CSS Reset](https://www.daleseo.com/css-normalize-reset/)
- [[디자인 베이스 Youtube] 스타일 초기화를 위한 Reset.css & Normalize.css](https://www.youtube.com/watch?v=DpES7X-xgUc)

### 레이아웃 {#css-layout}

#### CSS Flexbox와 Grid의 차이점에 대해서 설명해주세요 {#fe-26 .q}

가장 큰 차이는 **배치하는 방향의 수**입니다. Flexbox는 한 축을 따라 요소를 늘어놓는 **1차원** 레이아웃이고, Grid는 행과 열을 동시에 다루는 **2차원** 레이아웃입니다.

- **Flexbox**
  - 주축(`flex-direction`) 하나를 기준으로 정렬하고, `justify-content`, `align-items`, `gap`으로 간격과 정렬을 조절합니다.
  - **콘텐츠 크기에 따라** 아이템이 늘고 줄어드는 방식이라 개수가 바뀌는 UI에 유연합니다.
  - 내비게이션 바, 버튼 그룹, 아이콘과 텍스트 정렬처럼 한 줄짜리 배치에 적합합니다.
- **Grid**
  - `grid-template-columns`, `grid-template-rows`로 **격자를 먼저 정의**하고 그 칸에 아이템을 배치합니다.
  - 아이템이 여러 칸에 걸치게 하거나 `grid-template-areas`로 영역을 지정할 수 있습니다.
  - 페이지 전체 뼈대, 카드 목록, 갤러리처럼 행과 열이 모두 맞아야 하는 배치에 적합합니다.

```css
.toolbar { display: flex; justify-content: space-between; align-items: center; }
.gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
```

둘 중 하나만 골라야 하는 것은 아니며, 큰 틀은 Grid로 잡고 각 영역 내부 정렬은 Flexbox로 처리하는 식으로 함께 쓰는 경우가 많습니다.

##### 추가 학습 자료

- [[1분코딩] CSS Flexbox와 Grid의 차이점 간략하게 정리해보기](https://www.youtube.com/watch?v=B1zuZDA4LOM)
- [[1분코딩] CSS Flexbox와 CSS Grid, 한번에 정리!](https://www.youtube.com/watch?v=eprXmC_j9A4)

#### 쌓임 맥락에 대해 설명해주세요 {#fe-75 .q}

쌓임 맥락(stacking context)은 요소들이 화면의 z축 방향으로 쌓이는 순서를 계산하는 **독립된 그룹**입니다. `z-index`는 전역에서 비교되는 값이 아니라, **같은 쌓임 맥락 안의 형제끼리만** 비교됩니다.

- 기본적으로 요소는 문서 순서대로 그려져, 뒤에 나온 요소가 위에 보입니다. 위치 지정 요소는 `z-index`로 순서를 바꿀 수 있습니다.
- 다음과 같은 조건에서 **새로운 쌓임 맥락**이 만들어집니다.
  - `position`이 `relative`/`absolute`이면서 `z-index`가 `auto`가 아닌 경우
  - `position: fixed` 또는 `sticky`
  - flex/grid 아이템에 `z-index`가 지정된 경우
  - `opacity`가 1 미만, `transform`, `filter`, `will-change`, `isolation: isolate` 등
- 한 쌓임 맥락 안의 자식은 부모 맥락 바깥으로 나갈 수 없습니다. 부모가 아래에 있으면 자식의 `z-index`가 아무리 커도 부모와 함께 아래에 깔립니다.

```html
<div class="header" style="position: relative; z-index: 2">헤더</div>
<div class="content" style="position: relative; z-index: 1">
  <div class="modal" style="position: absolute; z-index: 9999">모달</div>
</div>
```

위 예시에서 `.modal`은 `z-index: 9999`이지만 `.content`(1)의 맥락 안에 갇혀 있어 `.header`(2)보다 아래에 보입니다. 이런 문제를 피하려고 모달을 포털로 `body` 바로 아래에 렌더링하곤 합니다.

##### 추가 학습 자료

- [[10분 테코톡] 쑤쑤의 z-index의 동작 방식](https://www.youtube.com/watch?v=ln9vfw-JAr8)
- [[MDN] 쌓임 맥락](https://developer.mozilla.org/ko/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index/Stacking_context)

#### css 속성 dvh, svh, lvh 란 무엇인가요? {#fe-104 .q}

모바일 브라우저는 스크롤에 따라 주소창과 툴바가 숨었다 나타나기 때문에 보이는 영역의 높이가 계속 바뀝니다. 기존 `100vh`는 이 변화를 제대로 반영하지 못해 화면 하단이 가려지는 문제가 있었고, 이를 해결하려고 세 가지 단위가 추가되었습니다.

- **svh (small)**: 브라우저 UI가 **모두 펼쳐져 있을 때**, 즉 보이는 영역이 가장 작을 때의 높이입니다. 어떤 상태에서도 콘텐츠가 잘리지 않습니다.
- **lvh (large)**: 브라우저 UI가 **모두 숨었을 때**, 즉 가장 클 때의 높이입니다. 대부분의 모바일 브라우저에서 기존 `vh`가 이 값과 같습니다.
- **dvh (dynamic)**: 현재 UI 상태에 따라 **실시간으로** svh와 lvh 사이를 오가는 높이입니다.

```css
.hero {
  height: 100vh;  /* 미지원 브라우저용 대체값 */
  height: 100dvh;
}
```

**svh가 더 나은 경우**: dvh는 주소창이 움직일 때마다 값이 바뀌어 레이아웃이 다시 계산됩니다. 스크롤 중 요소 크기가 들썩이는 게 거슬리거나, 리플로우 비용이 신경 쓰이는 화면이라면 값이 고정된 svh가 더 안정적입니다. 특히 하단 고정 버튼처럼 **항상 보여야 하는 요소**의 기준으로 적합합니다.

##### 추가 학습 자료

- [[dev.to] CSS vh (dvh, lvh, svh) and vw units](https://dev.to/frehner/css-vh-dvh-lvh-svh-and-vw-units-27k4)
- [[teamelysium] CSS Viewport 사이즈 상대 길이 단위](https://blog.teamelysium.kr/css-viewport-units)

#### 위치를 동적으로 변경할 때 css 속성 중 transform과 position 중 어떤 것을 선호하시나요? {#fe-71 .q}

요소를 움직이는 애니메이션에서는 `transform`을 선호합니다. 이유는 **렌더링 파이프라인에서 어느 단계를 다시 실행하느냐**의 차이 때문입니다.

- `top`, `left` 같은 `position` 관련 값을 바꾸면 **레이아웃(reflow) → 페인트 → 합성**을 모두 다시 거칩니다. 매 프레임마다 위치를 다시 계산하므로 비용이 크고 프레임이 끊기기 쉽습니다.
- `transform`(그리고 `opacity`)은 대부분 **합성(composite) 단계만** 다시 수행합니다. 요소를 별도 레이어로 올려 GPU가 이동시키므로 메인 스레드 부담이 적고 부드럽습니다.
- `translate`는 소수점 단위로 움직일 수 있어 픽셀 단위로 끊기는 느낌도 덜합니다.

```css
.toast { transition: transform 0.3s ease; }
.toast.show { transform: translateY(-20px); } /* left/top 대신 */
```

그렇다고 `position`이 필요 없는 것은 아닙니다. `transform`은 **보이는 위치만** 옮길 뿐 문서 흐름 상의 자리는 그대로이기 때문에, 레이아웃 자체를 잡거나 부모 기준으로 요소를 고정 배치할 때는 `position`을 사용합니다. 정리하면 **배치는 position, 움직임은 transform**으로 역할을 나누는 것이 좋습니다.

##### 추가 학습 자료

- [[10분 테코톡] 체프의 브라우저 렌더링](https://www.youtube.com/watch?v=sJ14cWjrNis&t=8s)
- [[위니북스] translate vs position](https://www.books.weniv.co.kr/essentials-html-css/chapter15/15-1#1.6%20translate%20vs%20position)
- [[마이구미의 HelloWorld] translate() vs positioning 비교](https://mygumi.tistory.com/238)

### 스타일링 도구 {#css-tools}

#### CSS 전처리기(CSS preprocessor)란 무엇인가요? {#fe-83 .q}

CSS 전처리기는 CSS에 없던 프로그래밍 문법을 확장 언어로 제공하고, 빌드할 때 일반 CSS로 **컴파일**해 주는 도구입니다. 대표적으로 **Sass(SCSS)**, **Less**, **Stylus**가 있습니다.

- **변수**: 색상, 간격 같은 값을 한 곳에서 관리합니다.
- **중첩(nesting)**: HTML 구조처럼 선택자를 안쪽으로 작성해 가독성을 높입니다.
- **믹스인, 함수**: 반복되는 스타일 묶음을 재사용하고 인자로 값을 바꿉니다.
- **조건문, 반복문, 파일 분할(import)** 등으로 큰 스타일 코드를 체계적으로 관리할 수 있습니다.

```scss
$radius: 8px;

@mixin center { display: flex; align-items: center; justify-content: center; }

.dialog {
  @include center;
  border-radius: $radius;
  .close { margin-left: auto; }
}
```

요즘은 CSS 자체에도 커스텀 프로퍼티(`--var`)와 네이티브 중첩이 생겨 전처리기의 필요성이 일부 줄었습니다.

**Zero Runtime CSS와의 차이**: 둘 다 빌드 시점에 정적 CSS를 만든다는 점은 같습니다. 하지만 전처리기는 **CSS 문법을 확장해 작성 편의성을 높이려고** 나왔고, Zero Runtime CSS는 **CSS-in-JS의 런타임 비용을 없애려고** 나왔습니다. 그래서 전처리기는 별도 `.scss` 파일에 CSS와 비슷한 문법으로 쓰고, Zero Runtime CSS는 TS/JS 파일 안에서 컴포넌트와 함께 객체 형태로 스타일을 작성합니다.

##### 추가 학습 자료

- [[F-lab] 현대 웹 개발에서의 CSS 전처리기의 역할과 중요성](https://f-lab.kr/insight/role-of-css-preprocessors-in-modern-web-development)
- [[드림코딩] CSS 핫🔥 트렌드](https://www.youtube.com/watch?v=Eim11QYLfEY)

#### 제로 런타임 css란 무엇인가요? {#fe-54 .q}

제로 런타임 CSS는 JS/TS로 스타일을 작성하되, **빌드 시점에 정적 `.css` 파일로 추출**해서 브라우저 실행 중에는 스타일 생성 비용이 들지 않도록 하는 방식입니다. vanilla-extract, Linaria, Panda CSS 등이 있습니다.

styled-components 같은 런타임 CSS-in-JS의 한계를 보완하려고 등장했습니다.

- 런타임 방식은 컴포넌트가 렌더링될 때 JS가 스타일을 **직렬화하고 `<style>` 태그에 삽입**하므로, 컴포넌트가 많아질수록 렌더링 비용이 커집니다.
- 스타일 처리 코드가 JS 번들에 포함되고, 스타일이 JS 실행 후에야 적용됩니다.
- SSR에서도 스타일을 따로 수집해야 하는 등 설정이 번거롭습니다.

제로 런타임 방식은 이를 빌드 단계로 옮겨 해결합니다.

- 결과물이 일반 CSS 파일이라 브라우저가 **병렬로 다운로드하고 캐싱**할 수 있습니다.
- 런타임 라이브러리가 없어 **번들 크기가 줄고** 렌더링이 가벼워집니다.
- 타입 안정성, 컴포넌트 단위 작성 같은 CSS-in-JS의 장점은 유지합니다.

```ts
// button.css.ts (빌드 시 CSS로 추출)
import { style } from '@vanilla-extract/css';
export const button = style({ padding: '8px 16px', borderRadius: 6 });
```

**단점**: 스타일이 빌드 때 확정되므로 props나 사용자 입력에 따라 **런타임에 값이 바뀌는 스타일**을 만들기 까다롭습니다. 이런 경우 CSS 변수를 함께 쓰거나 미리 variant를 정의해 두어야 합니다. 또한 빌드 도구 설정이 필요하고 빌드 시간이 늘어날 수 있습니다.

##### 추가 학습 자료

- [제로 런타임 css중 하나인 vanilla-extract의 공식 홈페이지](https://vanilla-extract.style/)
