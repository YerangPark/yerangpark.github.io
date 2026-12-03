---
layout: home
markdownStyles: false

# 홈 화면 문구. 그리는 코드는 .vitepress/theme/components/HomeLanding.vue
landing:
  title: 프론트엔드와의 랑데부
  lead: 배운 것을 내 말로 정리해요.
  tagline: JavaScript · React · CS부터 알고리즘까지
  intro:
    - 면접 질문에 답하듯 개념을 정리하고, 개발하며 부딪힌 문제를 기록하는 개인 노트입니다.
  actions:
    - text: 면접 질문 보기
      link: /questions
    - text: 블로그 보기
      link: /blog

# 오른쪽 목차 (위에서부터 01, 02 … 번호가 붙습니다)
topics:
  - name: JavaScript
    desc: 실행 컨텍스트, 클로저, this, 이벤트 루프, 프로토타입
    link: /javascript
  - name: React
    desc: 렌더링, 상태 관리, 훅, 성능 최적화, SSR
    link: /react
  - name: HTML/CSS
    desc: 시맨틱 마크업, 접근성, 박스 모델, 레이아웃
    link: /html-css
  - name: CS
    desc: 네트워크, HTTP, 운영체제, 브라우저 동작 원리
    link: /cs
  - name: 알고리즘
    desc: 문제 풀이 패턴, 알고리즘 정리, 코테용 C++, 문제 풀이 기록
    link: /algorithm
  - name: 자료구조
    desc: 배열과 연결 리스트, 스택과 큐
    link: /data-structure
---

<HomeLanding />
