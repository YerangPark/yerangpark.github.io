---
title: "[C++] 코테에서 자주 쓰는 문법 정리"
date: 2025-03-26 18:09:40 +09:00
tags: [C++]
migratedFrom: tistory
---

# [C++] 코테에서 자주 쓰는 문법 정리

웹개발로 지원하다보면.. JavaScript 언어로 강제하는데가 있는가 하면 어디는 Python/C++/Java 인 곳도 있고..결국 다 할 줄 알아야된다.. ㅜㅜ 또륵

![](/assets/img/tistory/2025-03-26-cpp-coding-test-syntax/img.png)

자.. 어쨌든 시작해보자면 크게 **STL** 관련된 거랑, **문자열** 관련된 걸로 분리했습니다.

## STL 관련

### 1. `find()` – 특정 키 존재 여부 확인

```cpp
if (mp.find(x) != mp.end()) {
    // 키 x가 존재함
}
```

- 적용 가능한 STL : `map`, `set`, `unordered_map`, `unordered_set`

---

### 2. `pair`, `make_pair`

```cpp
pair<int, int> p = make_pair(3, 4);
int x = p.first;
int y = p.second;
```

---

### 3. `sort()`

```cpp
vector<int> v = {3, 1, 4};
sort(v.begin(), v.end());    // 오름차순
sort(v.rbegin(), v.rend());  // 내림차순
```

---

### 4. `priority_queue` - 우선순위 큐, Max-Heap

```cpp
priority_queue<int> pq;  // Max-Heap
pq.push(3);
pq.push(1);
int top = pq.top();  // 3
pq.pop();
```

- 최댓값이나 최솟값에 접근하는 경우
- 값의 추가나 제거가 찾은 경우
- 반대로 정렬된 데이터에서 특정 값을 찾는 경우에는 **이분 탐색**을 이용!

#### Min-Heap 으로 만들기

```cpp
priority_queue<int, vector<int>, greater<int>> minPq;
```

---

### 5. `lower_bound`, `upper_bound`

```cpp
vector<int> v = {1, 2, 2, 3, 5};
int idx = lower_bound(v.begin(), v.end(), 2) - v.begin();  // 2의 첫 위치
```

- `lower_bound` : value **이상**이 처음 나오는 위치
- `upper_bound` : value **초과**가 처음 나오는 위치

> 정렬된 컨테이너에서 이분탐색 활용할 때 사용

---

### 6. `memset` – 배열 초기화

```cpp
int arr[100] = {0};
memset(arr, -1, sizeof(arr));  // 모든 요소를 -1로 초기화
```

> 주의: memset은 0, -1 등 단일 바이트 값만 안전하게 초기화할 수 있음

---

### 7. 벡터 초기화

```cpp
// 1차원 벡터
int N = 10;
std::vector<int> v(N, 0); // 길이 N, 모든 원소 0으로 초기화

// 2차원 벡터
int row = 5, col = 4;
std::vector<std::vector<int>> grid(row, std::vector<int>(col, 0));

std::vector<std::vector<int>> grid2; // 초기값 없는 버전
```

---

### 8. `unordered_map`, `unordered_set`

- `map`, `set`보다 **빠른 해시 기반 컨테이너**
- 단, **정렬이 필요**하다면 `map`/`set` 사용

```cpp
unordered_map<int, string> um;
um[1] = "hi";
```

---

### 9. `tie()` - 구조 분해 할당

```cpp
std::pair<int, int> p = {1, 2};
int a, b;
std::tie(a, b) = p; // 구조 분해
```

- js에만 있는 줄 알았는데 C++에도 있네

---

### 10. 벡터 뒤집기

```cpp
std::reverse(v.begin(), v.end());
```

---

### 11. `bitset` - 비트마스킹

```cpp
#include <bitset>
std::bitset<4> bs("1010"); // 4비트
bs.set(1); // 1번 비트 ON
bs.reset(1); // 1번 비트 OFF
bs.test(2); // 2번 비트가 켜졌는지
```

## String 관련

### 1. 문자열 순회

```cpp
for (char c : s) {
    std::cout << c;
}

for (int i = 0; i < s.size(); i++) {
    std::cout << s[i];
}
```

- `for (a:b)`는 range-based for loop로, C++ 11에 도입된 문법임

#### 범위 기반 for문 - 참조 순회로 성능이득 보기

```cpp
for (auto x : vec) {
    // x는 vec의 요소를 '복사'한 값
}

for (auto& elem : vec) {
    // x는 vec의 요소에 대한 '참조'
}
```

- `&` 키워드를 붙여 참조해서 접근하면 메모리 절약 및 속도를 줄일 수 있음
- 읽기 전용이면 `const auto&`
- 수정할 거면 `auto&`
- 작은 타입(`int`, `char` 등)은 그냥 auto도 괜찮음

---

### 2. 문자열 찾기

```cpp
s.find("bc");     // 처음 등장하는 위치
s.rfind("bc");    // 마지막 등장 위치
s.find("xyz") == std::string::npos // 없는 경우
```

---

### 3. `<cctype>` - 문자 관련 함수들

```cpp
#include <cctype>

isalpha(c); // 알파벳인지
isdigit(c); // 숫자인지
islower(c); // 소문자인지

toupper(c); // 대문자로
tolower(c); // 소문자로
```

---

### 4. 문자 반복해서 초기화하기

```cpp
std::string s(n, 'x'); // x를 n번 반복한 문자열
```

---

### 5. `substr()` - 문자열 자르기

```cpp
std::string s = "abcdef";
s.substr(1, 3); // "bcd" (1번 인덱스부터 3개)
```

---

### 6. `find()` - 문자열 찾기

```cpp
s.find("bc");     // 처음 등장하는 위치
s.rfind("bc");    // 마지막 등장 위치
s.find("xyz") == std::string::npos // 없는 경우
```

---

### 7. `reverse()` - 문자열 반전

```cpp
std::reverse(s.begin(), s.end());
```

---

### 8. `set`이용해서 문자열에서 문자 중복 제거

```cpp
std::string s = "banana";
std::set<char> unique(s.begin(), s.end());
```

---

### 9. `getline()` + `stringstream()` - 토큰으로 문자열 쪼개기

```cpp
#include <sstream>
std::string s = "a,b,c";
std::stringstream ss(s);
std::string token;
while (std::getline(ss, token, ',')) {
    std::cout << token << "\n";
}
```
