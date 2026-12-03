---
layout: home

hero:
  name: Just do dev!
  text: 공부한 개념은 핸드북으로, 겪은 일은 블로그로
  tagline: 면접 질문으로 정리한 CS·프론트엔드 지식과, 개발하면서 배운 것을 한곳에 모았습니다.
  image:
    src: /logo.svg
    alt: Just do dev! 로고
  actions:
    - theme: brand
      text: 핸드북 보기
      link: /javascript/
    - theme: alt
      text: 블로그 보기
      link: /posts/

# 홈 화면 구역 제목과 설명. 문구만 바꾸면 됩니다. (그리는 코드: .vitepress/theme/index.ts)
sections:
  handbook:
    title: 핸드북
    details: 면접에서 자주 나오는 질문을 주제별로 묶어 답변과 함께 정리했어요.
  recent:
    title: 최근 글
    details: 버그를 잡은 과정, 새로 써 본 도구, 회고처럼 개발하면서 배운 것을 남깁니다.
    link: /posts/
    linkText: 전체 글 보기 →
    limit: 5

features:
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
  - icon: 🙋
    title: 면접 질문 모음
    details: 주제 구분 없이 질문만 한눈에 훑어보기
    link: /questions/
---
