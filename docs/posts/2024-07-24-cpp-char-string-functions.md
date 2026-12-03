---
title: "[C++] char/string 관련 함수 정리"
date: 2024-07-24 12:33:05 +09:00
tags: [Algorithm]
migratedFrom: tistory
---

# [C++] char/string 관련 함수 정리

## char

- `isalpha(ch)` : ch가 알파벳 캐릭터인지 판단
- `isupper(ch)` : ch가 대문자인지 판단
- `islower(ch)` : ch가 소문자인지 판단
- `isalnum(ch)` : ch가 문자 혹은 숫자인지 판단
- `isspace(ch)` : ch가 공백문자인지 판단
- `ch = toupper(ch)` : ch를 대문자로 변환
- `ch = tolower(ch)` : ch를 소문자로 변환

## string

- `str.erase(시작, 개수)` : str에서 시작부터 개수만큼의 문자를 지움.

  - 이터레이터로 하면 시작~끝으로 지정 가능. 인자 하나만 주면 해당 문자만 지움.

- `str.insert(위치, 문자)` : str에서 특정 위치에 문자를 삽입

- `remove(str.begin(), str.end(), 문자)` : 범위에서 특정 문자를 제외한 문자들을 앞쪽으로 이동시켜 새로운 논리적 끝을 반환.

  - ex) "Hello World" -> "HelloWorld "
  - 그래서 `str.erase(remove(str.begin(), str.end(), 문자), str.end())`를 통해 문장 처음부터 끝까지 특정 문자를 제거할 수 있다.

- `str.replace(시작, 끝, 대체할 단어)` : 시작부터 끝까지의 문자를 대체할 단어로 대체.

- `reverse(str.begin(), str.end())` : 문자열을 반전시킴(algorithm 라이브러리 포함 필요)
