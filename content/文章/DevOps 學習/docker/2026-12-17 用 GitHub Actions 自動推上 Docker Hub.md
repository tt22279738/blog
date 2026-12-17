---
title: 用 GitHub Actions 自動推上 Docker Hub
date: 2026-12-17
tags:
  - DevOps
  - Docker
  - CI-CD
description: 把手動的 docker build、push 交給 GitHub Actions：設定 Docker Hub token 和 Secrets、寫 docker.yml，push 之後自動測試、建置、推上 Docker Hub，再到主機 pull 下來跑。
---

![[docker-cicd.png|GitHub Actions 自動推上 Docker Hub 的流程]]

上一篇 [[2026-12-17 Docker 容器指令實作|Docker 容器指令實作]] 裡，`docker build`、`docker tag`、`docker push` 都是我自己在終端機一個一個打。這次把這段交給 GitHub Actions：只要 `git push`，雲端機器就會自動測試、建置映像檔、推上 Docker Hub，我只要在主機 `pull` 下來跑就好。

## 手動和自動差在哪

| | 手動（上一篇） | 自動（GitHub Actions） |
| --- | --- | --- |
| 誰下指令 | 我自己一個一個打 | 照 `docker.yml` 寫好的步驟自動跑 |
| 在哪裡跑 | 我的 Codespace | GitHub 提供的雲端機器 |
| 什麼時候跑 | 我想到才做 | 每次 push 到 `main` 就跑 |
| 有沒有測試 | 容易忘記先測 | 先跑 `npx quartz build`，失敗就不會推 |
| 帳密放哪 | 在終端機 `docker login` | 放在 GitHub 的 Secrets，不會出現在程式碼裡 |

## 步驟一：建立 Docker Hub token

1. Docker Hub → Account settings → Personal access tokens → 新增 token。
2. 權限選 **Read & Write**（只有 Read 的話，之後 push 會出現 `insufficient scopes`，上一篇踩過）。
3. token 只會顯示一次，先複製起來。

## 步驟二：把帳密放進 GitHub Secrets

到 GitHub 儲存庫 → Settings → Secrets and variables → Actions → New repository secret，新增兩個：

| 名稱 | 內容 |
| --- | --- |
| `DOCKERHUB_USERNAME` | `<帳號>`（Docker Hub 帳號） |
| `DOCKERHUB_TOKEN` | 步驟一複製的 token |

Secrets 存進去之後就看不到內容，workflow 裡用 `${{ secrets.名稱 }}` 取用。

## 步驟三：寫 workflow（docker.yml）

在 GitHub 網頁上 Actions → **set up a workflow yourself**，建立 `.github/workflows/docker.yml`：

```yaml
name: Docker                               # workflow 的名字，會顯示在 Actions 分頁

on:                                        # 什麼時候要跑
  push:                                    # 有人 push 的時候
    branches: [main]                       # 只看 main 分支

jobs:                                      # 要做的工作
  build-and-push:                          # 這個工作的名字（自己取）
    runs-on: ubuntu-latest                 # 在 GitHub 提供的 Ubuntu 雲端機器上跑
    steps:                                 # 以下照順序一步一步做
      - uses: actions/checkout@v4          # 1. 把儲存庫的程式碼拿到雲端機器上

      - uses: actions/setup-node@v4        # 裝 Node.js，才能跑 npm 和 quartz
        with:
          node-version: 22                 # 用 Node 22 版

      - run: npm install                   # 2. 裝 package.json 裡列的套件
      - run: npx quartz build              # 3. 建置網站，建得起來＝測試過；失敗就停在這

      - uses: docker/login-action@v3       # 4. 登入 Docker Hub
        with:
          username: ${{ secrets.DOCKERHUB_USERNAME }}   # 帳號從 Secrets 拿
          password: ${{ secrets.DOCKERHUB_TOKEN }}      # 密碼用 token，也從 Secrets 拿

      - uses: docker/build-push-action@v6  # 5. 建置映像檔並推上 Docker Hub
        with:
          context: .                       # 建置的資料夾：儲存庫根目錄
          file: Dockerfile.site            # 用哪個 Dockerfile
          push: true                       # 建好就推上去
          # 要貼的標籤（tags: | 底下每一行都是標籤，不能在行尾寫註解）
          #   latest：永遠指向最新版
          #   github.sha：這次 commit 的編號，之後想退回某一版可以用
          tags: |
            ${{ secrets.DOCKERHUB_USERNAME }}/study-blog:latest
            ${{ secrets.DOCKERHUB_USERNAME }}/study-blog:${{ github.sha }}
```

- `on: push: branches: [main]`：push 到 `main` 才會觸發。
- `npx quartz build` 當作測試：建不起來，後面的步驟就不會跑，壞掉的版本不會被推上去。
- 推兩個標籤：`latest` 永遠指向最新版；`github.sha` 是那次 commit 的編號，之後想退回某一版可以用它。

## 踩到的坑：git push 被拒

workflow 是在 GitHub 網頁上建立的，等於遠端多了一個 commit，但我的 Codespace 裡沒有。這時在 Codespace 直接 `git push`：

```
! [rejected]        main -> main (fetch first)   # 被拒：遠端有我本機沒有的 commit
```

意思是遠端有我本機沒有的東西，要先拉下來：

```bash
git pull        # 把網頁上建立的 docker.yml 拉下來
git push        # 再推一次就成功
```

## 步驟四：確認結果

1. GitHub 的 **Actions** 分頁，那次執行是綠勾。
2. 到主機把 Actions 推上去的映像檔拉下來跑：

```bash
docker pull <帳號>/study-blog:latest                 # 把 Actions 推上去的最新版拉下來
docker run -d -p 8080:80 <帳號>/study-blog:latest  # -d 背景執行，-p 主機 8080 對到容器 80
```

3. 從連接埠分頁打開 8080，看得到部落格。

我之前從來沒有手動推過 `:latest` 這個標籤，所以這次拉得下來，就證明是 GitHub Actions 自動建好並推上去的。

## 整條流程

`git push` → GitHub 觸發 Actions → 測試、建置 → 推上 Docker Hub → 主機 `docker pull`、`docker run` → 瀏覽器看到部落格

## 延伸閱讀

- [[2026-12-17 Docker 容器指令實作|Docker 容器指令實作]]：手動 build、tag、push 的版本
- [[2026-12-17 Git 多人協作與 Docker 應用封裝|Git 多人協作與 Docker 應用封裝]]：白板上的「自動化處理 CI/CD」
- [[2026-12-16 GitHub Actions 自動部署與看 Log 除錯|GitHub Actions 自動部署與看 Log 除錯]]：部落格本身也是用 Actions 自動部署
