---
title: "PC 로컬의 git repo를 github에 연결하기"
date: 2023-11-03 19:38:27 +09:00
tags: [Git]
migratedFrom: tistory
---

# PC 로컬의 git repo를 github에 연결하기

만약, git의 기본 브랜치가 master인 경우 github상은 main일 때 푸쉬해도 번거로운 과정을 거쳐야 할 때가 있다.<br>그러므로 git log를 통해 현재 브랜치가 master이면 main으로 브랜치 명을 변경하도록 아래 과정을 추가로 해준다.

```bash
git branch -m master main
git push origin -u main
git push origin --delete master
```

## github를 로컬 git과 연동하기

- 원격 저장소 주소 추가 : `git remote add origin [GitHub 저장소 URL]`
- 만약 이미 remote가 있다고 하면 : `git remote rm origin`
- main 브랜치에 푸시 : `git push -u origin main`
