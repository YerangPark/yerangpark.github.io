---
title: Blog
---

# Blog

개발 환경·도구 설정과 회고처럼 기술 주제에 묶이지 않는 기록을 남깁니다. 공부한 개념은 상단 메뉴의 각 주제 탭 "공부 노트"에 있어요.

## 목차

[[toc]]

## 개발 환경·도구 {#tools}

### Git과 개발 도구 {#dev-tools}

#### PC의 git 저장소를 GitHub에 연결하기 {#git-connect-local-repo-to-github}

만약, git의 기본 브랜치가 master인 경우 github상은 main일 때 푸쉬해도 번거로운 과정을 거쳐야 할 때가 있다.<br>그러므로 git log를 통해 현재 브랜치가 master이면 main으로 브랜치 명을 변경하도록 아래 과정을 추가로 해준다.

```bash
git branch -m master main
git push origin -u main
git push origin --delete master
```

##### github를 로컬 git과 연동하기

- 원격 저장소 주소 추가 : `git remote add origin [GitHub 저장소 URL]`
- 만약 이미 remote가 있다고 하면 : `git remote rm origin`
- main 브랜치에 푸시 : `git push -u origin main`

---

#### GitHub Actions 워크플로우 파일 작성법 (코드 분해해서 보기) {#github-actions-workflow}

##### 1. 태그

워크플로우는 여러 개의 작업(Job)으로 구성될 수 있으며, 각 작업은 여러 단계(Steps)로 이루어진다. 이 때 해당 부분이 어느 항목에 해당하는지 보여주기 위해서 **태그**를 사용한다.

**태그 설명**

| name | 워크플로우의 이름. 명시하지 않으면 파일의 이름을 사용 |
| --- | --- |
| on | 워크플로우를 트리거하는 이벤트를 정의하는 부분. |
| jobs | 워크플로우에서 실행될 작업을 정의. 각 작업 안에는 여러 단계(steps)가 포함됨. 병렬로 실행하거나, 순차적으로 실행할 수 있음. |
| build | 개별 작업(job)의 이름을 정의함. jobs 섹션 안에서만 유효함. |
| runs-on | 작업(job)을 실행할 가상 환경을 지정 |
| steps | 작업(job) 안에서 실행되는 개별 단계를 정의. 명령어 실행 혹은 특정 액션 호출. 단계는 **순차적**으로 실행됨 |
| uses, run | 외부 액션을 사용하여 특정 작업을 수행 |

##### 2. 작성한 내용 부분별로 뜯어보기

###### 1. name과 on

```bash
name: CI/CD Pipeline with Docker
on:
  push:
    branches:
      - main
```

- 워크플로우의 이름을 정의
- main 브랜치에 푸시될 때만 워크플로우가 동작

###### 2. build

```bash
jobs:
  build:
    runs-on: ubuntu-latest
```

- 빌드 작업을 수행할 때 가상 환경은 ubuntu-latest

###### 3. steps

###### 3-1. checkout

```bash
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
```

- Github 저장소의 코드를 가져옴.
- 빌드와 테스트를 위해서 가장 먼저 필요한 단계.
- 코드를 체크아웃하여 작업이 최신 상태에서 수행되게 함.

###### 3-2. setup-node

```bash
    - name: Set up Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '20'
```

- Node.js 환경을 설정함.
- 버전을 설정하여 빌드 및 의존성 설치가 가능하도록 함.

###### 3-3. npm install/build

```sql
    - name: Install dependencies
      run: npm install

    - name: Build project
      run: npm run build
```

- 프로젝트에 필요한 Node.js 의존성 설치.
- 프로젝트를 빌드하여 최종 실행 파일을 생성

###### 3-4. Docker Buildx

```bash
    # Docker Buildx 설정: 멀티 플랫폼 빌드를 위해서 사용.
    - name: Set up Docker Buildx
      uses: docker/setup-buildx-action@v2
```

- 나의 배포 환경이 라즈베리파이 데비안 aarch64 기반이어서, 멀티 플랫폼 빌드가 요구되었다.
- 멀티 플랫폼 도커 이미지 빌드를 위해서 buildx라는 도구를 사용.

###### 3-5. DockerHub 로그인

```bash
    - name: Log in to DockerHub
      uses: docker/login-action@v2
      with:
        username: ${{ secrets.DOCKERHUB_USERNAME }}
        password: ${{ secrets.DOCKERHUB_ACCESS_TOKEN }}
```

- 도커 허브에 로그인하 빌드한 이미지를 푸시하기 위한 준비를 한다.

###### 3-6. Build and Push Docker Image

```yaml
    - name: Build and Push Docker image
      uses: docker/build-push-action@v3
      with:
        context: .
        push: true
        tags: ${{ secrets.DOCKERHUB_USERNAME }}/folio-backend:latest
        platforms: linux/amd64,linux/arm64
```

- 도커 이미지를 빌드 및 푸시함.
- 단, 플랫폼에 linux/amd64와 linux/arm64을 명기하여 멀티 플랫폼용 이미지를 빌드하도록 함.

###### 4. deploy

```bash
- name: SSH to Deploy Server
  uses: appleboy/ssh-action@v0.1.7
  with:
    host: ${{ secrets.SSH_HOST }}
    username: ${{ secrets.SSH_USERNAME }}
    key: ${{ secrets.SSH_PRIVATE_KEY }}
    port: ${{ secrets.SSH_PORT }}
    script: |
      echo "SSH 연결 테스트 완료."
      docker --version
      echo "${{ secrets.DOCKERHUB_ACCESS_TOKEN }}" | docker login -u ${{ secrets.DOCKERHUB_USERNAME }} --password-stdin
      docker pull ${{ secrets.DOCKERHUB_USERNAME }}/folio-backend:latest
      docker stop folio-backend || true
      docker rm folio-backend || true
      docker run -d --name folio-backend -p 8080:3000 ${{ secrets.DOCKERHUB_USERNAME }}/folio-backend:latest
      pm2 restart all || pm2 start folio-backend:latest
```

- 배포 서버에 SSH를 통해 접속
- docker pull 명령어를 실행하여 DockerHub에서 최신 이미지를 가져옴
- 기존 컨테이터 중지 및 제거 후 새로운 컨테이너를 실행함
- pm2를 사용하여 프로세스 관리를 함.
- 8080:3000은 외부 접속은 8080으로 하되, 컨테이너 내부에서는 3000번 포트를 이용하겠다는 말.

---

#### 백준허브: 커밋되는 디렉토리·파일명 바꾸기 {#baekjoonhub-custom-path}

코테 준비할 때 유용하기로 유명한 백준허브...

백준허브를 내가 기존에 사용하던 Repository에 연결하려니까 **폴더 명이 달라 백준 폴더가 2개**가 되는 것이 아닌가!!!

눈뜨고 볼 수 없어서 릴리즈 파일을 가지고 크롬 확장프로그램인 백준허브를 **커스터마이징**했다.

##### 1. 백준허브 깃허브에서 릴리즈 파일을 다운받는다.

![깃허브 레포 정보 우측에서 최신 릴리즈 버전을 클릭하면 이런 화면이 나온다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img.png)
<p class="img-caption">깃허브 레포 정보 우측에서 최신 릴리즈 버전을 클릭하면 이런 화면이 나온다.</p>

##### 2. Source code를 다운받고, 압축 해제한다.

##### 3. IDE로 열어서 원하는 부분을 수정한다.

###### 예시 1. 프로그래머스에 커밋되는 파일 명 수정

`script/programmers/parse.js`의 `fileName`을 수정하면 된다.

```js
  const fileName = `${problemId}_${convertSingleCharToDoubleChar(title)}.${language_extension}`;
```

![그럼 이렇게 커밋된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_1.png)
<p class="img-caption">그럼 이렇게 커밋된다.</p>

###### 예시 2. 백준에 커밋되는 디렉토리 위치 수정

`script/baekjoon/parse.js`를 수정하자. 패턴을 보면 알겠지만 script하위에 플랫폼별 디렉토리가 있고, 그 안에서 설정을 건드릴 수 있다.

```js
const directory = await getDirNameByOrgOption(
  `BOJ`,
  langVersionRemove(language, null)
);
```

![BOJ 바로 밑에 생성된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_2.png)
<p class="img-caption">BOJ 바로 밑에 생성된다.</p>

###### 예시3. 리드미 파일 커밋 안되게 하기

`script/{플랫폼}/uploadfunctions.js`의 아래 부분을 다음과 같이 주석처리 하면 된다.

```js
// const readme = await git.createBlob(readmeText, `${directory}/README.md`); // readme 파일
const treeSHA = await git.createTree(refSHA, [source/*, readme*/]);
```

이외에도 `manifest.json` 파일을 수정해서 **크롬 확장 프로그램 아이콘 변경**과 **확장 프로그램 이름 변경** 등이 가능하다.

##### 4. 우측 상단 퍼즐 버튼을 눌러 확장 프로그램 관리에 들어간다.

![](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_3.png)

##### 5. 우측 상단에 개발자 모드를 enable 한다.

![그럼 파란 버튼들이 뜬다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_4.png)
<p class="img-caption">그럼 파란 버튼들이 뜬다.</p>

##### 6. '압축해제된 확장 프로그램을 로드합니다' 버튼을 눌러 수정한 디렉토리를 선택한다.

![그럼 이렇게 등록이 완료된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_5.png)
<p class="img-caption">그럼 이렇게 등록이 완료된다.</p>

이후 사용법은 기존 백준 허브 설정법과 동일하다. 깃허브의 레포지토리에 연동하고, 플랫폼에서 정답을 맞추면 자동으로 push된다.

저작권은 [https://github.com/BaekjoonHub](https://github.com/BaekjoonHub)에 있습니다.

### JIRA 전체 설명 자동 열기

#### 1. 템퍼몽키 크롬 확장 설치

[템퍼몽키 크롬마켓 링크↗](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo?hl=ko)

#### 2. 새 스크립트 만들기
템퍼몽키 확장 클릭 후 새 스크립트 만들기 클릭

![템퍼몽키 새 스크립트 만들기](assets/blog/jira-auto-expand/new-script.png)

아래 코드 복사 붙여넣기 후 저장.

```js
// ==UserScript==
// @name         Jira: auto-expand full description
// @version      1.2
// @description  Expands the description and child work items automatically
// @match        https://*.atlassian.net/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict'

  // 설명 "전체 설명 표시" 버튼: 언어와 상관없는 testid로 찾음
  const TESTID_SELECTORS = [
    '[data-testid="description-field.description-truncation.toggle"][aria-expanded="false"]',
  ]
  // 하위 업무 항목 버튼: 뒤에 "5/7개" 같은 숫자가 붙어서 앞부분만 비교
  const TEXT_PREFIXES = ['하위 업무 항목 자세히 표시', 'Show more child work items']

  const COOLDOWN_MS = 1500
  const lastClicked = new WeakMap()

  function canClick(el) {
    if (el.disabled || el.getAttribute('aria-expanded') === 'true') return false
    const t = lastClicked.get(el)
    return !t || Date.now() - t > COOLDOWN_MS
  }

  function press(el, why) {
    if (!canClick(el)) return
    lastClicked.set(el, Date.now())
    console.log('[jira-auto-expand] click:', why)
    el.click()
  }

  function scan() {
    for (const sel of TESTID_SELECTORS) {
      document.querySelectorAll(sel).forEach(el => press(el, sel))
    }
    for (const el of document.querySelectorAll('button, [role="button"]')) {
      const text = el.textContent.replace(/\s+/g, ' ').trim()
      if (TEXT_PREFIXES.some(p => text.startsWith(p))) press(el, text)
    }
  }

  let timer = null
  new MutationObserver(() => {
    clearTimeout(timer)
    timer = setTimeout(scan, 200) // 화면이 잠잠해진 뒤 한 번만 확인
  }).observe(document.body, { childList: true, subtree: true })

  // 준비 전에 눌러서 무시된 경우에 대비해 몇 번 더 확인
  setInterval(scan, 2000)
  scan()
  console.log('[jira-auto-expand] loaded')
})()
```
#### 3. 확장프로그램 관리 클릭

![확장 프로그램 관리](assets/blog/jira-auto-expand/manage-extension.png)

템퍼몽키 우클릭 후 확장프로그램 관리 클릭

아래 두 옵션 설정

![확장 프로그램 옵션 설정](assets/blog/jira-auto-expand/extension-options.png)

#### 4. 고정 해제
보기 싫으니까 숨기고 사용하세요~

![툴바 고정 해제](assets/blog/jira-auto-expand/unpin.png)