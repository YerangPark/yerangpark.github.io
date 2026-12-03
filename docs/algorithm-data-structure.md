# 알고리즘·자료구조

자주 쓰는 문제 풀이 패턴과 자료구조를 정리합니다.

## 목차

[[toc]]

## 알고리즘 {#algorithm}

### 문제 풀이 패턴 {#patterns}

| 패턴 | 언제 떠올리나 | 시간 복잡도 |
| --- | --- | --- |
| 투 포인터 | 정렬된 배열에서 두 수의 합, 구간 찾기 | O(n) |
| 슬라이딩 윈도우 | 연속된 부분 배열·문자열의 최대/최소 | O(n) |
| 이분 탐색 | 정렬된 데이터, "조건을 만족하는 최소값" | O(log n) |
| BFS | 최단 거리(가중치 없음), 레벨 순회 | O(V + E) |
| DFS / 백트래킹 | 모든 경우 탐색, 조합·순열 | 경우의 수에 비례 |
| 동적 계획법 | 겹치는 부분 문제 + 최적 부분 구조 | 상태 수 × 전이 비용 |

::: tip 문제 풀이 기록
푼 문제는 아래 "문제 풀이" 노트에 단락으로 남기고, 여기 표에서 `#boj-1149`처럼 링크를 걸어 두면 패턴별로 모아 볼 수 있어요.
:::

### ...

#### ...

## 자료구조 {#data-structure}

### 배열과 연결 리스트 {#array-linked-list}

#### 배열과 연결 리스트의 차이는 무엇인가요? {#array-vs-linked-list .q}

| | 배열 | 연결 리스트 |
| --- | --- | --- |
| 인덱스로 접근 | O(1) | O(n) |
| 맨 앞 삽입·삭제 | O(n) | O(1) |
| 메모리 | 연속된 공간 | 노드마다 다음 노드 참조를 추가로 저장 |

### 스택과 큐 {#stack-and-queue}

#### 스택과 큐는 어디에 쓰이나요? {#stack-queue .q}

- **스택 (LIFO)**: 함수 콜 스택, 되돌리기(Undo), 괄호 짝 검사, DFS
- **큐 (FIFO)**: 작업 대기열, 이벤트 루프의 태스크 큐, BFS

#### 스택을 활용하여 브라우저의 뒤로가기/앞으로가기 기능을 구현하는 방법을 설명해주세요 {#fe-146 .q}

스택 두 개를 사용하면 됩니다. 지나온 페이지를 담는 **뒤로가기 스택**과, 뒤로 가면서 빠져나온 페이지를 담는 **앞으로가기 스택**을 두고 현재 페이지는 별도 변수로 관리합니다.

- **새 페이지 이동**: 현재 페이지를 뒤로가기 스택에 push하고, 새 페이지를 현재 페이지로 바꿉니다. 이때 새로운 경로가 생겼으므로 **앞으로가기 스택은 비웁니다**.
- **뒤로가기**: 현재 페이지를 앞으로가기 스택에 push하고, 뒤로가기 스택에서 pop한 페이지를 현재 페이지로 만듭니다.
- **앞으로가기**: 반대로 현재 페이지를 뒤로가기 스택에 push하고, 앞으로가기 스택에서 pop한 페이지로 이동합니다.

가장 최근에 방문한 페이지부터 되돌아가는 동작이 스택의 **LIFO** 특성과 그대로 맞고, 모든 동작이 O(1)입니다.

```js
class BrowserHistory {
  constructor(home) {
    this.current = home;
    this.back = [];
    this.forward = [];
  }
  visit(url) {
    this.back.push(this.current);
    this.current = url;
    this.forward = [];
  }
  goBack() {
    if (!this.back.length) return this.current;
    this.forward.push(this.current);
    return (this.current = this.back.pop());
  }
  goForward() {
    if (!this.forward.length) return this.current;
    this.back.push(this.current);
    return (this.current = this.forward.pop());
  }
}
```

##### 추가 학습 자료

- [[노마드코더] 개발자라면 무조건 알아야하는 자료구조!](https://www.youtube.com/watch?v=Nk_dGScimz8)
