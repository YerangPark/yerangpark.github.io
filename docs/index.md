---
layout: home

hero:
  name: Just do dev!
  text: 공부한 개념은 핸드북으로, 겪은 일은 블로그로
  tagline: 면접 질문으로 정리한 CS·프론트엔드 지식과, 개발하면서 배운 것을 한곳에 모았습니다.
  image:
    src: /logo.svg
    alt: 로고
  actions:
    - theme: brand
      text: 핸드북 보기
      link: /javascript/
    - theme: alt
      text: 블로그 보기
      link: /posts/
    - theme: alt
      text: 사용법
      link: /guide/getting-started

features:
  - icon: 📒
    title: 블로그
    details: 버그를 잡은 과정, 새로 써 본 도구, 회고처럼 개발하면서 배운 것을 날짜와 태그로 쌓습니다.
    link: /posts/
    linkText: 글 목록
  - icon: 🟨
    title: JavaScript
    details: 실행 컨텍스트, 클로저, this, 이벤트 루프, 프로토타입
    link: /javascript/
  - icon: ⚛️
    title: React
    details: 렌더링, 상태 관리, 훅, 성능 최적화, SSR
    link: /react/
  - icon: 💻
    title: CS 기초
    details: 네트워크, HTTP, 운영체제, 브라우저 동작 원리
    link: /cs/
  - icon: 🎨
    title: HTML/CSS
    details: 시맨틱 마크업, 접근성, 박스 모델, 레이아웃
    link: /html-css/
  - icon: 🧮
    title: 자료구조 · 알고리즘
    details: 자주 쓰는 자료구조와 문제 풀이 패턴
    link: /algorithm/data-structure
---

<div class="home-recent">

## 최근 글

<PostList :limit="5" :show-tags="false" />

[전체 글 보기 →](/posts/)

</div>

<style>
.home-recent {
  max-width: 1152px;
  margin: 48px auto 0;
  padding: 0 24px;
}
@media (min-width: 640px) {
  .home-recent { padding: 0 48px; }
}
@media (min-width: 960px) {
  .home-recent { padding: 0 64px; }
}
.home-recent h2 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 4px;
}
.home-recent > p a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
</style>
