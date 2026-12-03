---
layout: home

hero:
  name: Just do dev!
  text: 주제별 면접 질문과 공부 노트, 그리고 블로그
  tagline: 면접 질문으로 정리한 CS·프론트엔드 지식과, 공부하며 남긴 노트를 주제별로 모았습니다.
  image:
    src: /logo.svg
    alt: Just do dev! 로고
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
    details: 주제마다 면접 질문(답변 포함)과 공부 노트를 나눠 두었어요.
    link: /questions
    linkText: 면접 질문만 모아 보기 →
  recent:
    title: 최근 추가된 글
    details: 각 탭의 공부 노트와 블로그에 최근 추가한 단락이에요.
    link: /blog
    linkText: 블로그 보기 →
    limit: 5

features:
  - icon: 🟨
    title: JavaScript
    details: 실행 컨텍스트, 클로저, this, 이벤트 루프, 프로토타입
    link: /javascript
  - icon: ⚛️
    title: React
    details: 렌더링, 상태 관리, 훅, 성능 최적화, SSR
    link: /react
  - icon: 💻
    title: CS
    details: 네트워크, HTTP, 운영체제, 브라우저 동작 원리
    link: /cs
  - icon: 🎨
    title: HTML/CSS
    details: 시맨틱 마크업, 접근성, 박스 모델, 레이아웃
    link: /html-css
  - icon: 🧮
    title: 알고리즘
    details: 문제 풀이 패턴, 알고리즘 정리, 코테용 C++, 문제 풀이 기록
    link: /algorithm
  - icon: 🗂️
    title: 자료구조
    details: 배열과 연결 리스트, 스택과 큐
    link: /data-structure
---
