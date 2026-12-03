---
title: "[C++] 프로그래머스 소수찾기"
date: 2025-03-26 18:31:30 +09:00
tags: [Algorithm, PS]
migratedFrom: tistory
---

# [C++] 프로그래머스 소수찾기

## 풀이 (비효율적 주의)

```cpp
#include <string>
#include <vector>
#include <cmath>
#include <map>
#include <set>
#include <iostream>

using namespace std;

int solution(string numbers) {
    map<int, int> m;
    set<int> s;

    const int limit = pow(10, numbers.length()) - 1;

    // 넘버 미리 맵에 넣어두기
    for (int i=0; i<numbers.length(); i++) {
        int number = numbers[i] - '0';
        if (m.find(number) == m.end()) {
            m.insert({number, 1});
        }
        else {
            m[number]++;
        }
    }

    // 에라토스테네스의 체 구현
    vector<int> v(limit+1);
    for (int i=2; i<=limit; i++) {
        for (int j=2; i*j<=limit; j++) {
            v[i*j] = -1;
        }
    }

    // 본격 만들 수 있는지 체크
    for (int i=2; i<=limit; i++) {
        map<int, int> copyM;
        copyM.insert(m.begin(), m.end());

        if (v[i] != -1) { // 소수면서
            int num = i;
            bool isValid = true;
            while (num > 0) { // 한자리씩 체크
                int digit = num%10;
                if (copyM.find(digit) == copyM.end() || copyM[digit] == 0) {
                    // 맵에 해당 숫자 없거나 개수가 0개면 만들 수 없는 숫자
                    isValid = false;
                    break;
                }
                copyM[digit]--;
                num /= 10;
            }
            if (isValid) {
                s.insert(i);
            }
        }
    }

    return s.size();
}
```

- 가능한 숫자 조합을 숫자가 3개면 3중 for문, 4개면 4중 for문... 이렇게 돌려야 한다고 생각해서 이걸 구현 못하겠다고 생각함
- 그래서 숫자가 3개면 1~999, 4개면 1~9999로 범위를 잡아서 에라토스테네스 체로 그 안에 소수만 남기고
- 남은 소수에 대해서 주어진 숫자의 조합으로 만들 수 있는지 map을 막 카피하고.. 별 짓을 다했다.

## 더 나은 해결책

```cpp
#include <string>
#include <vector>
#include <set>
#include <cmath>
#include <algorithm>

using namespace std;

set<int> candidates;

// 숫자 조합 생성
void generate(string current, string rest) {
    if (!current.empty()) {
        candidates.insert(stoi(current));
    }
    for (int i = 0; i < rest.size(); i++) {
        string next = rest;
        next.erase(i, 1);
        generate(current + rest[i], next);
    }
}

// 소수 판별 함수
bool isPrime(int num) {
    if (num <= 1) return false;
    if (num == 2) return true;
    if (num % 2 == 0) return false;
    for (int i = 3; i <= sqrt(num); i += 2) {
        if (num % i == 0) return false;
    }
    return true;
}

int solution(string numbers) {
    generate("", numbers);

    int count = 0;
    for (int num : candidates) {
        if (isPrime(num)) {
            count++;
        }
    }
    return count;
}
```

- 후보자 파악은 재귀함수로 할 수 있다. 인자로 (선택된 넘버, 남은 넘버들) 이렇게 해서 재귀로 돌면서 set에 담아주면 더 효율적으로 돌릴 수 있다.
