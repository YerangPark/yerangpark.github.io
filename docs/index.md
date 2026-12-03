---
layout: home

hero:
  name: 프론트엔드와의 랑데부
  text: 배운 것을 내 말로 정리해요
  tagline: JavaScript · React · CS부터 알고리즘까지
  image:
    src: /logo.svg
    alt: Rang Dev 로고
  actions:
    - theme: brand
      text: 주제별로 보기
      link: /javascript
    - theme: alt
      text: 블로그 보기
      link: /blog

# 홈 화면 구역 제목과 설명. 문구만 바꾸면 됩니다. (그리는 코드: .vitepress/theme/index.ts)
sections:
  handbook:
    title: 주제별로 보기
    details: 주제마다 면접 질문과 공부 노트를 나눠 두었어요.
    link: /questions
    linkText: 면접 질문만 모아 보기 →

features:
  - icon: { src: /icons/javascript.svg, width: 28, height: 28, wrap: true }
    title: JavaScript
    details: 실행 컨텍스트, 클로저, this, 이벤트 루프, 프로토타입
    link: /javascript
  - icon: { src: /icons/react.svg, width: 28, height: 28, wrap: true }
    title: React
    details: 렌더링, 상태 관리, 훅, 성능 최적화, SSR
    link: /react
  - icon: { src: /icons/cs.svg, width: 28, height: 28, wrap: true }
    title: CS
    details: 네트워크, HTTP, 운영체제, 브라우저 동작 원리
    link: /cs
  - icon: { src: /icons/html5.svg, width: 28, height: 28, wrap: true }
    title: HTML/CSS
    details: 시맨틱 마크업, 접근성, 박스 모델, 레이아웃
    link: /html-css
  - icon: { src: /icons/algorithm.svg, width: 28, height: 28, wrap: true }
    title: 알고리즘
    details: 문제 풀이 패턴, 알고리즘 정리, 코테용 C++, 문제 풀이 기록
    link: /algorithm
  - icon: { src: /icons/data-structure.svg, width: 28, height: 28, wrap: true }
    title: 자료구조
    details: 배열과 연결 리스트, 스택과 큐
    link: /data-structure
---
