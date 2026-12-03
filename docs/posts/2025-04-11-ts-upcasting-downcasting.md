---
title: "[TypeScript] 타입 호환성 : 업캐스팅과 다운캐스팅"
date: 2025-04-11 14:44:29 +09:00
tags: [TypeScript]
migratedFrom: tistory
---

# [TypeScript] 타입 호환성 : 업캐스팅과 다운캐스팅

타입스크립트의 타입은 집합이다.

예를 들어 number 타입의 경우 10, 1.5, -1, Infinity와 같은 숫자를 모두 포함한다.

그런데 만약 타입에 10이라고 적는다면? 10이라는 값만 가질 수 있는 타입이 된다. 이를 **number literal type**이라고 부른다.

number literal 타입은 number타입에 포함되는 구조라서 number타입은 **슈퍼타입**, number literal타입은 **서브타입**이라고 부를 수 있다.

## 타입 호환성

![](/assets/img/tistory/2025-04-11-ts-upcasting-downcasting/img.png)

타입 호환 시에 주의할 점은 슈퍼타입에 서브타입을 대입할 순 있지만, 서브타입에 슈퍼타입을 대입할 수 없다는 점이다. 마치 정사각형은 사각형이지만, 사각형 모두가 정사각형은 아닌 것처럼 말이다.
