# HTML·CSS

## 목차

[[toc]]

## HTML {#html}

### 문서 구조와 마크업 {#html-markup}

#### 시맨틱 마크업을쓰는 이유는 무엇인가요? {#semantic .q}

`<header>`, `<nav>`, `<main>`, `<article>`, `<button>`처럼 의미가 있는 태그를 쓰면

- 스크린 리더 같은 보조 기술이 구조를 이해할 수 있어 **접근성**이 좋아지고,
- 검색 엔진이 내용을 더 잘 파악하며,
- 코드를 읽는 사람도 구조를 바로 알 수 있습니다.

## CSS {#css}

### CSS 기초 {#css-basics}

#### `box-sizing: border-box`는 무엇을 바꾸나요? {#border-box .q}

기본값 `content-box`에서는 `width`가 콘텐츠 영역만의 너비라, padding과 border가 더해져 실제 크기가 커집니다.
`border-box`에서는 `width`에 padding과 border가 **포함**되어, 지정한 크기 그대로 보입니다.


