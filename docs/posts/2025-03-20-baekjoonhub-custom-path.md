---
title: "[백준허브 커스텀] 커밋되는 디렉토리/파일명 변경하기"
date: 2025-03-20 20:03:02 +09:00
tags: [Frontend]
migratedFrom: tistory
---

# [백준허브 커스텀] 커밋되는 디렉토리/파일명 변경하기

코테 준비할 때 유용하기로 유명한 백준허브...

백준허브를 내가 기존에 사용하던 Repository에 연결하려니까 **폴더 명이 달라 백준 폴더가 2개**가 되는 것이 아닌가!!!

눈뜨고 볼 수 없어서 릴리즈 파일을 가지고 크롬 확장프로그램인 백준허브를 **커스터마이징**했다.

## 1. 백준허브 깃허브에서 릴리즈 파일을 다운받는다.

![깃허브 레포 정보 우측에서 최신 릴리즈 버전을 클릭하면 이런 화면이 나온다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img.png)
<p class="img-caption">깃허브 레포 정보 우측에서 최신 릴리즈 버전을 클릭하면 이런 화면이 나온다.</p>

## 2. Source code를 다운받고, 압축 해제한다.

## 3. IDE로 열어서 원하는 부분을 수정한다.

### 예시 1. 프로그래머스에 커밋되는 파일 명 수정

`script/programmers/parse.js`의 `fileName`을 수정하면 된다.

```js
  const fileName = `${problemId}_${convertSingleCharToDoubleChar(title)}.${language_extension}`;
```

![그럼 이렇게 커밋된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_1.png)
<p class="img-caption">그럼 이렇게 커밋된다.</p>

### 예시 2. 백준에 커밋되는 디렉토리 위치 수정

`script/baekjoon/parse.js`를 수정하자. 패턴을 보면 알겠지만 script하위에 플랫폼별 디렉토리가 있고, 그 안에서 설정을 건드릴 수 있다.

```js
const directory = await getDirNameByOrgOption(
  `BOJ`,
  langVersionRemove(language, null)
);
```

![BOJ 바로 밑에 생성된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_2.png)
<p class="img-caption">BOJ 바로 밑에 생성된다.</p>

### 예시3. 리드미 파일 커밋 안되게 하기

`script/{플랫폼}/uploadfunctions.js`의 아래 부분을 다음과 같이 주석처리 하면 된다.

```js
// const readme = await git.createBlob(readmeText, `${directory}/README.md`); // readme 파일
const treeSHA = await git.createTree(refSHA, [source/*, readme*/]);
```

이외에도 `manifest.json` 파일을 수정해서 **크롬 확장 프로그램 아이콘 변경**과 **확장 프로그램 이름 변경** 등이 가능하다.

## 4. 우측 상단 퍼즐 버튼을 눌러 확장 프로그램 관리에 들어간다.

![](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_3.png)

## 5. 우측 상단에 개발자 모드를 enable 한다.

![그럼 파란 버튼들이 뜬다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_4.png)
<p class="img-caption">그럼 파란 버튼들이 뜬다.</p>

## 6. '압축해제된 확장 프로그램을 로드합니다' 버튼을 눌러 수정한 디렉토리를 선택한다.

![그럼 이렇게 등록이 완료된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_5.png)
<p class="img-caption">그럼 이렇게 등록이 완료된다.</p>

이후 사용법은 기존 백준 허브 설정법과 동일하다. 깃허브의 레포지토리에 연동하고, 플랫폼에서 정답을 맞추면 자동으로 push된다.

저작권은 [https://github.com/BaekjoonHub](https://github.com/BaekjoonHub)에 있습니다.
