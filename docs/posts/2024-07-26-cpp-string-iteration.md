---
title: "[C++] string 순회 관련 반복문"
date: 2024-07-26 11:18:45 +09:00
tags: [Algorithm]
migratedFrom: tistory
---

# [C++] string 순회 관련 반복문

string 조작할 때 일반적인 for문으로 전체 순회를 했었다.

추가로 알게된 범위 기반 반복문에서 js에서 for in 과 같은 반복문을 사용하는데, 정리하고 되새기려고 기록한다.

```cpp
#include <iostream>
#include <string>

using namespace std;

int main() {
    string s = "example";

    // 1. 일반 for 루프
    for (int i = 0; i < s.length(); i++) {
        cout << s[i] << " ";
    }
    cout << endl;

    // 2. 범위 기반 for 루프
    for (char c : s) {
        cout << c << " ";
    }
    cout << endl;

    // 3. Iterator 사용
    for (string::iterator it = s.begin(); it != s.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl;

    // 4. 참조를 사용한 범위 기반 for 루프 (각 문자를 수정해야 할 때 용이)
    for (char& c : s) {
        c = toupper(c);
    }
    cout << s << endl; // EXAMPLE

    return 0;
}
```
