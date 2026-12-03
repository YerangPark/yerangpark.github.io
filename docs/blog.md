---
title: Blog
---

# Blog

개발 환경·도구 설정과 회고처럼 기술 주제에 묶이지 않는 기록을 남깁니다. 공부한 개념은 상단 메뉴의 각 주제 탭 "공부 노트"에 있어요.

## 개발 환경·도구 {#tools}

### PC의 git 저장소를 GitHub에 연결하기 {#git-connect-local-repo-to-github}

<!-- <p class="section-date">2023-11-03</p> -->

만약, git의 기본 브랜치가 master인 경우 github상은 main일 때 푸쉬해도 번거로운 과정을 거쳐야 할 때가 있다.<br>그러므로 git log를 통해 현재 브랜치가 master이면 main으로 브랜치 명을 변경하도록 아래 과정을 추가로 해준다.

```bash
git branch -m master main
git push origin -u main
git push origin --delete master
```

#### github를 로컬 git과 연동하기

- 원격 저장소 주소 추가 : `git remote add origin [GitHub 저장소 URL]`
- 만약 이미 remote가 있다고 하면 : `git remote rm origin`
- main 브랜치에 푸시 : `git push -u origin main`

---

### GitHub Actions 워크플로우 파일 작성법 (코드 분해해서 보기) {#github-actions-workflow}

<!-- <p class="section-date">2024-08-27</p> -->

#### 1. 태그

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

#### 2. 작성한 내용 부분별로 뜯어보기

##### 1. name과 on

```bash
name: CI/CD Pipeline with Docker
on:
  push:
    branches:
      - main
```

- 워크플로우의 이름을 정의
- main 브랜치에 푸시될 때만 워크플로우가 동작

##### 2. build

```bash
jobs:
  build:
    runs-on: ubuntu-latest
```

- 빌드 작업을 수행할 때 가상 환경은 ubuntu-latest

##### 3. steps

##### 3-1. checkout

```bash
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
```

- Github 저장소의 코드를 가져옴.
- 빌드와 테스트를 위해서 가장 먼저 필요한 단계.
- 코드를 체크아웃하여 작업이 최신 상태에서 수행되게 함.

##### 3-2. setup-node

```bash
    - name: Set up Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '20'
```

- Node.js 환경을 설정함.
- 버전을 설정하여 빌드 및 의존성 설치가 가능하도록 함.

##### 3-3. npm install/build

```sql
    - name: Install dependencies
      run: npm install

    - name: Build project
      run: npm run build
```

- 프로젝트에 필요한 Node.js 의존성 설치.
- 프로젝트를 빌드하여 최종 실행 파일을 생성

##### 3-4. Docker Buildx

```bash
    # Docker Buildx 설정: 멀티 플랫폼 빌드를 위해서 사용.
    - name: Set up Docker Buildx
      uses: docker/setup-buildx-action@v2
```

- 나의 배포 환경이 라즈베리파이 데비안 aarch64 기반이어서, 멀티 플랫폼 빌드가 요구되었다.
- 멀티 플랫폼 도커 이미지 빌드를 위해서 buildx라는 도구를 사용.

##### 3-5. DockerHub 로그인

```bash
    - name: Log in to DockerHub
      uses: docker/login-action@v2
      with:
        username: ${{ secrets.DOCKERHUB_USERNAME }}
        password: ${{ secrets.DOCKERHUB_ACCESS_TOKEN }}
```

- 도커 허브에 로그인하 빌드한 이미지를 푸시하기 위한 준비를 한다.

##### 3-6. Build and Push Docker Image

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

##### 4. deploy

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

### 백준허브: 커밋되는 디렉토리·파일명 바꾸기 {#baekjoonhub-custom-path}

<!-- <p class="section-date">2025-03-20</p> -->

코테 준비할 때 유용하기로 유명한 백준허브...

백준허브를 내가 기존에 사용하던 Repository에 연결하려니까 **폴더 명이 달라 백준 폴더가 2개**가 되는 것이 아닌가!!!

눈뜨고 볼 수 없어서 릴리즈 파일을 가지고 크롬 확장프로그램인 백준허브를 **커스터마이징**했다.

#### 1. 백준허브 깃허브에서 릴리즈 파일을 다운받는다.

![깃허브 레포 정보 우측에서 최신 릴리즈 버전을 클릭하면 이런 화면이 나온다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img.png)
<p class="img-caption">깃허브 레포 정보 우측에서 최신 릴리즈 버전을 클릭하면 이런 화면이 나온다.</p>

#### 2. Source code를 다운받고, 압축 해제한다.

#### 3. IDE로 열어서 원하는 부분을 수정한다.

##### 예시 1. 프로그래머스에 커밋되는 파일 명 수정

`script/programmers/parse.js`의 `fileName`을 수정하면 된다.

```js
  const fileName = `${problemId}_${convertSingleCharToDoubleChar(title)}.${language_extension}`;
```

![그럼 이렇게 커밋된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_1.png)
<p class="img-caption">그럼 이렇게 커밋된다.</p>

##### 예시 2. 백준에 커밋되는 디렉토리 위치 수정

`script/baekjoon/parse.js`를 수정하자. 패턴을 보면 알겠지만 script하위에 플랫폼별 디렉토리가 있고, 그 안에서 설정을 건드릴 수 있다.

```js
const directory = await getDirNameByOrgOption(
  `BOJ`,
  langVersionRemove(language, null)
);
```

![BOJ 바로 밑에 생성된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_2.png)
<p class="img-caption">BOJ 바로 밑에 생성된다.</p>

##### 예시3. 리드미 파일 커밋 안되게 하기

`script/{플랫폼}/uploadfunctions.js`의 아래 부분을 다음과 같이 주석처리 하면 된다.

```js
// const readme = await git.createBlob(readmeText, `${directory}/README.md`); // readme 파일
const treeSHA = await git.createTree(refSHA, [source/*, readme*/]);
```

이외에도 `manifest.json` 파일을 수정해서 **크롬 확장 프로그램 아이콘 변경**과 **확장 프로그램 이름 변경** 등이 가능하다.

#### 4. 우측 상단 퍼즐 버튼을 눌러 확장 프로그램 관리에 들어간다.

![](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_3.png)

#### 5. 우측 상단에 개발자 모드를 enable 한다.

![그럼 파란 버튼들이 뜬다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_4.png)
<p class="img-caption">그럼 파란 버튼들이 뜬다.</p>

#### 6. '압축해제된 확장 프로그램을 로드합니다' 버튼을 눌러 수정한 디렉토리를 선택한다.

![그럼 이렇게 등록이 완료된다.](/assets/img/tistory/2025-03-20-baekjoonhub-custom-path/img_5.png)
<p class="img-caption">그럼 이렇게 등록이 완료된다.</p>

이후 사용법은 기존 백준 허브 설정법과 동일하다. 깃허브의 레포지토리에 연동하고, 플랫폼에서 정답을 맞추면 자동으로 push된다.

저작권은 [https://github.com/BaekjoonHub](https://github.com/BaekjoonHub)에 있습니다.

## 회고 {#retro}

### 블로그를 만들며 {#blog-history}

<p class="note-desc">Jekyll로 첫 블로그를 만들고 정적 사이트 도구를 알아본 기록.</p>

#### 첫 글 {#first-post}

<!-- <p class="section-date">2023-09-15</p> -->

###### This is my first post.

[이 포스팅](https://jjikin.com/posts/Jekyll-Chirpy-%ED%85%8C%EB%A7%88%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-Github-%EB%B8%94%EB%A1%9C%EA%B7%B8-%EB%A7%8C%EB%93%A4%EA%B8%B0(2023-6%EC%9B%94-%EA%B8%B0%EC%A4%80)/) 게시자분께 참 많은 도움을 받았다.

블로그를 생성하기까지 우여곡절이 많았지만,
yml 파일이 뭔지, github 상에서 배포가 어떻게 이루어지는지
공부할 수 있던 시간이었다.

이제 자야겠다 :)

---

#### Jekyll로 블로그를 만들긴 했는데, Jekyll이 뭐야? {#what-is-jekyll}

<!-- <p class="section-date">2023-09-19</p> -->

최근에 깃허브 블로그를 무작정 🤛**구글링 파워**🤜로 만들었고, 가장 쉽게 접할 수 있었던 Jekyll이란 테마를 이용했다. 이걸 한 선배에게 얘기하게 되었고, **"jekyll로 만들었어? gatsby로 같이 만들어볼래?"** 라는 제안을 받게 되었다.

gatsby는 뭐고.. 내가 여태 빌드하면서 사용했던 명령어(ruby).. 하며, 빌드한 결과물로 만들어졌던 gem파일 하며.. 이러한 모든 것을 이해하면서 사용한 것이 아니라 단순히 따라하기에 급급했기에 만들며 사용했던 jekyll에 대해 속속이 공부해보려고 한다.


|    |    |
|-------|-------|
| ![](/assets/img/zzal/chiikawa.jpg) | ＿人人人人人人人＿<br>＞ 공부 같이하자！＜<br>￣^Y^Y^Y^Y^Y^￣<br> |

##### 개념 익히기
###### Jekyll이란?
- **정적 사이트 생성기** : 동적인 웹 애플리케이션과는 달리 정적인 웹 사이트를 생성하는 도구. 웹 사이트의 콘텐츠를 사전에 생성하여 HTML파일로 만든다. 
  내가 만든 블로그는 이 정적 파일을 웹 서버에(github를 통해) 호스팅하기만 한 것!
- Jekyll의 특징 : **Ruby로** 작성됨. Markdown으로 콘텐츠를 작성하고, **Liquid 템플릿 엔진**을 사용해 빠르게 웹 사이트를 생성한다.

###### Ruby란?
- **동적 프로그래밍 언어** : 프로그램이 실행될 때 데이터 타입을 미리 지정하지 않고, 런타임에 변수의 타입이 동적으로 결정되는 프로그래밍 언어. (동적 타이핑이라고도 함.)
- 객체지향 프로그래밍 언어의 일종.
- 가비지 컬렉션을 통해 메모리 관리를 자동으로 처리함.
- 인터프리터 언어(스크립트 언어)로, 코드를 수정 후 즉시 실행이 가능

###### Gem이란?
- Ruby 프로그래밍 언어에서 사용되는 패키지 관리 도구.
- Ruby 프로젝트에서 사용되는 라이브러리와 의존성 패키지를 설치할 수 있다.

###### Liquid 템플릿 엔진이란?
- 웹 애플리케이션과 웹 사이트에서 동적인 콘텐츠를 생성하는 데 사용되는 템플릿 엔진 중 하나이다.
- 간단하고 직관적인 문법으로 이루어져있다.
- 변수의 값을 HTML 문서에 출력이 가능.
- 모듈화된 디자인을 구현하기에 용이하다.

##### Jekyll 블로그 만들며 사용한 명령어/파일 분석하기
1. `npm install`
   - npm(Node Package Manager)을 이용해 Node.js 프로젝트에서 사용하는 패키지(라이브러리)를 설치하는 명령어. 모듈을 설치하는 것.
   - 다음과 같은 과정을 거친다. **의존성 확인**(`package.json` 파일에서 정의된 종속성(dependencies) 목록을 확인), **패키지 다운로드**, **로컬 설치**(다운로드 한 패키지를 프로젝트의 `node_modules`디렉토리에 설치함.)
2. `npm run build`
   - 프로젝트를 빌드하고, 하나의 파일로 번들링하거나 압축하여 성능을 최적화 하고, 빌드 환경에 맞게 설정을 다르게 조정하고, 에러를 확인하고 테스트하기도 한다.
   - package.json 파일에 정의된 스크립트 중 하나를 실행하는 것이다.
3. `jekyll serve`
   - 로컬 개발 서버가 시작되어 Jekyll 프로젝트를 로컬에서 실행할 수 있다.
   - 소스 코드 수정 시 변경 사항을 감지하여 자동으로 리로딩한다.
   - 만약 Jekyll이 설치되어있지 않다면 `gem insatll jekyll` 명령어를 통해 설치할 수 있다.
4. 💾 `jekyll.yml`
   - Jekyll의 설정 파일.
   - 프로젝트의 루트 디렉토리에 위치해있다.
   - YAML(YAML Aint Markup Language)형식으로 이루어짐.
   - 사이트, 테마, 플러그인, 데이터 디렉토리, 포스트 기본 경로 등에 대해 설정할 수 있다.


다음 포스팅에서는 선배가 제안했던 **gatsby에** 대해 알아보고자 한다.


---
<!--
###### 서버에 대하여 간단히 이해하기
우리가 프로그램을 만들 때 인터넷을 이용해서 다른 곳의 데이터를 가져와 보여주거나, 다른 곳에서 보내온 데이터를 우리 컴퓨터에 저장하는 경우가 많이들 있다. 이렇게 다른 곳에 있는 단말에 데이터를 달라고 요청하는 프로그램을 **클라이언트**, 다른 고셍서 요청받은 명령을 처리해주는 프로그램을 **서버**라고 한다.

우리가 만든 프로그램을 인터넷에 연결하기 위해서는 단말기에 네트워크 카드가 달려있어야 한다. 두 개의 서로 다른 단말기에 모두 네트워크 카드가 들어 있다면 한쪽은 클라이언트, 다른 한 쪽은 서버 역할을 할 수 있다. 이 때 서버는 포트를 지정하여 그 포트로 요청을 받을 수 있다. 하나의 단말에서 사용할 수 있는 포트는 보통 0~65535중 하나를 지정해서 사용하고, 보통 아래와 같이 포트의 범위가 구분된다.
| 포트 번호   | 설명   |
|-------|-------|
| 0~1023 | 잘 알려진 포트 |
| 1024~49151 | 등록된 포트 |
| 49152~65535 | 동적 포트 |

윈도우나 안드로이드 같은 OS가 시작될 때는 이미 잘 알려진 포트에서 대부분을 사용한다. 따라서 우리가 직접 만드는 서버 프로그램은 보통 1024번 이상의 포트 번호를 사용한다.

서버를 만들어 실행하면 클라이언트로부터 요청을 받아 처리하게된다. 또한 많은 경우에, 서버는 데이터베이스에 연결할 수 있도록 구성되기 때문에 클라이언트에서 보내온 데이터를 저장하거나 저장된 데이터를 조회한 후 클라이언트에 보내준다. 서버 중에서 우리가 많이 사용하는 웹 브라우저에서 접속하는 서버를 **웹 서버**라고 하고, HTTP 프로토콜을 사용한다.

<details>
<summary>프로토콜이란</summary>
    데이터를 서로 어떤 형태로 주고받을 지 정한 것. 간단하게 말하면 데이터의 형태.
</details>
-->

---

#### Gatsby란 뭘까? (작성 중) {#what-is-gatsby}

<!-- <p class="section-date">2023-09-20</p> -->

##### Gatsby란?
Gatsby도 앞선 포스팅에서 설명한 Jekyll과 같이 정적 웹 사이트 및 애플리케이션 빌드를 위한 프레임워크 중 하나다.

다른 점은 Jekyll은 Ruby 언어를 사용하였지만, Gatsby는 React를 사용하였다.
React를 이용하였기에 컴포넌트의 재사용성을 활용할 수 있다는 장점이 있다.

###### 특징
- React 기반
- 정적 사이트 생성
- 데이터 소스 플러그인 사용 가능
- GraphQL 쿼리 사용 가능
- 등등!


###### 여담..
사실 나는 직접 만들어보며.. 부딪히며 깨닫는게 많다.

일단 해보자!!
[참고 링크](https://devfoxstar.github.io/web/github-pages-gatsby/)

###### node, npm 재설치
gatsby 설치 시 node버전을 18이상 요구하여 아래 커맨드로 node, npm을 재설치함.
```bash
sudo rm -rf /usr/local/bin/npm /usr/local/share/man/man1/node* /usr/local/lib/dtrace/node.d ~/.npm ~/.node-gyp /opt/local/bin/node /opt/local/include/node /opt/local/lib/node_modules
sudo rm -rf /usr/local/lib/node* ; sudo rm -rf /usr/local/include/node* ; sudo rm -rf /usr/local/bin/node*
sudo apt-get purge nodejs npm

sudo apt install -y nodejs npm
sudo npm cache clean -f

sudo npm install npm
sudo npm install -g n
sudo n stable

node --version
npm --version
```

###### node, npm 재설치 in Mac
```bash
brew uninstall --ignore-dependencies node
brew cleanup
brew install node
```

###### Gatsby 설치
```bash
npm install -g gatsby-cli
```

###### Gatsby 프로젝트 생성
하단 링크에서 원하는 테마를 선택한다.

https://www.gatsbyjs.com/starters/

원하는 테마를 골랐다면 아래 커맨드를 이용해 설치해준다.
```bash
gatsby new {프로젝트명} {테마 경로}
```
나의 경우에는 `gatsby-starter-datocms-homepage` 테마를 이용했다.
```bash
gatsby new gatsby-starter-datocms-homepage https://github.com/gatsbyjs/gatsby-starter-datocms-homepage
```

###### 로컬 서버에서 구동
```bash
gatsby develop
```
