---
title: "[TypeScript] instanceof와 in 타입 가드"
date: 2025-04-28 17:16:09 +09:00
tags: [TypeScript]
migratedFrom: tistory
---

# [TypeScript] instanceof와 in 타입 가드

```ts
type Person = {
  name: string;
  age: number;
};

function func(value: number | string | Date | null | Person) {
  if (typeof value === "number") {
    console.log(value.toFixed());
  } else if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else if (value instanceof Date) {
    console.log(value.getTime());
  } else if (value && "age" in value) {
    console.log(`${value.name}은 ${value.age}살 입니다`)
  }
}
```

## instanceof 타입가드

instanceof를 이용하면 <strong>내장 클래스 타입을 보장할 수 있는 타입가드를 만들 수 있다.</strong>

그러나 `Instanceof`는 **내장 클래스 또는 직접 만든 클래스에만 사용이 가능**한 연산이다. 따라서 직접 만든 타입(예시에서는 `Person`)과 함께 사용할 수 없다.

## in 타입 가드

우리가 직접 만든 타입과 함께 사용하려면 다음과 같이 in 연산자를 이용해야 한다.

특정 프로퍼티가 포함되어있는지 확인할 수 있지만 해당 객체 자체의 존재 여부는 확인하지 않기 때문에 `value &&` 를 붙여서 확인해주어야 한다.
