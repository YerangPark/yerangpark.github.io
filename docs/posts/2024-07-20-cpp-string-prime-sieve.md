---
title: "[C++] string, 소수찾기, 에라토스테네스의 체"
date: 2024-07-20 11:06:02 +09:00
tags: [Algorithm]
migratedFrom: tistory
---

# [C++] string, 소수찾기, 에라토스테네스의 체

<strong>1. n의 약수를 구할 때 n까지의 전체 순회가 아니라, 상한값을 &lt;math.h>의 sqrt(n)까지로 사용해서 돌리면 된다.</strong>

<strong>2. DP를 사용하는 경우는 다음과 같다.</strong>

- 문제를 작은 부분 문제로 나누었을 때, 각 부분 문제의 최적해를 이용해 전체 문제의 최적해를 구할 수 있는 경우
- 동일한 작은 문제들이 반복해서 계산되는 경우
- 이전에 계산된 결과를 저장해 두고 필요할 때 재사용함으로써 계산을 줄일 수 있는 경우.

<strong>3. 약수 구하는 문제에서 상한값을 sqrt(n) 으로 검사해도 효율성 검사에서 100점을 맞지는 못했다.</strong>

![](/assets/img/tistory/2024-07-20-cpp-string-prime-sieve/img.png)

- 1~n까지 돌면 n\*n으로 O(n^2)이 된다.
- sqrt를 쓰더라도 O(n)이 된다.
- 더 줄일 수 있는 방법..? -> 에라토스테네스의 체

![](/assets/img/tistory/2024-07-20-cpp-string-prime-sieve/img.gif)

- 소수 발견! -> 해당 소수의 배수 제거! 를 120까지 반복하면 된다. 그러면 색칠이 안된 나머지가 소수가 된다는 방법론이다.

```cpp
#include <string>
#include <vector>
#include <math.h>

using namespace std;

bool isSosoo(int x) {
    for (int i=2; i<=sqrt(x); i++) {
        if (x % i == 0) return false;
    }
    return true;
}

int solution(int n) {
    int answer = 0;
    vector<bool> v(n+1, true);
    for (int i=2; i<=n; i++) {
        if (!v[i]) continue;
        if (isSosoo(i)) {
            for (int j=1; j*i <=n; j++) {
                v[i*j] = false;
            }
            answer++;
        }
    return answer;
}
```

<strong>4. 벡터는 동적으로도 선언이 가능하다.</strong>

**5. string에서 원하는 문자 싹 다 제거**

```cpp
str.erase(remove(str.begin(), str.end(), ' '), str.end());
```

**6. string에서 특정 단어의 인덱스 찾기**

```cpp
if (str.find(find_str) != string::npos) {
	int index = str.find(find_str);
}
```

**7. string에서 특정 단어 지우기**

```cpp
str.erase(index, str_find.length());
str.insert(index, ".");
```
