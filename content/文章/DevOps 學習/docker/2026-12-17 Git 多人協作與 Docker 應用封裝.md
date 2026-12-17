---
title: Git 多人協作與 Docker 應用封裝
date: 2026-12-17
tags:
  - DevOps
  - Git
  - CI-CD
description: 課堂白板整理：從本地初始化專案、推上遠端儲存庫，到同仁複製拉取、發 PR 審查、合併回 main，再交給 CI/CD 自動測試、封裝、儲存、發佈。
---

這堂課的三個主題：

1. 課程回顧
2. Git 多人協作
3. 應用封裝 Docker

整張白板的中心是**遠端儲存庫（Repo）**：所有人都從它拿程式碼、把改好的東西推回它，推上去之後再交給「自動化處理」接手。

```mermaid
flowchart LR
  A[本地專案] -- git push 推入 --> R[(遠端儲存庫 Repo)]
  R -- git fetch / pull 偵測拉回 --> A
  R -- git clone 複製拉取 --> B[同仁]
  B -- 開發、add、commit --> P[發 PR / Code Review]
  P -- 推回 --> R
  R --> C[自動化處理 CI/CD]
```

## 一、專案初始化與本地開發

| 步驟 | 指令 | 說明 |
| --- | --- | --- |
| 建立本地儲存庫 | `git init` | 在資料夾裡產生 `.git`，開始版本控制 |
| 設定忽略 | `.gitignore` | 列出不追蹤的檔案（密碼、暫存檔、建置結果） |
| 關聯遠端 | `git remote add origin <網址>` | 讓本地知道要推到哪個遠端儲存庫 |
| 新開分支 | `git branch <名稱>`（或 `git switch -c <名稱>`） | 每個功能在自己的分支上開發 |
| 相關檔案追加 | `git add` | 把改好的檔案放進暫存區（Stage） |
| 功能確定 | `git commit -m "說明"` | 把暫存區的內容存成一個版本 |

開發流程就是：**功能開發 → 相關檔案追加（add）→ 功能確定（commit）**，一個功能可以反覆跑這個循環很多次。

白板上在 `git add` 下面畫了一個 **Stage（暫存區）** 的框：`git add` 只是先把檔案放進 Stage，等 `git commit` 才真正存成一個版本。

```
工作目錄 --git add--> Stage（暫存區） --git commit--> 本地儲存庫（.git）
```

## 二、和遠端儲存庫往來

| 動作 | 指令 | 方向 |
| --- | --- | --- |
| 推入 | `git push` | 本地 → 遠端 |
| 偵測拉回 | `git fetch`／`git pull` | 遠端 → 本地 |
| 複製拉取 | `git clone` | 第一次把整個遠端儲存庫抓到新電腦 |

- `git fetch` 只下載遠端的新版本、**不會**動到自己的檔案，適合先看看別人改了什麼。
- `git pull` = `git fetch` + 合併，直接把遠端的更新併進目前的分支。

## 三、團隊同仁協作

同仁的流程：

1. 用 `git clone` 把遠端儲存庫複製下來。
2. **開分支**，在分支上**開發 → 追加（add）→ 確定（commit）**（白板上「開發」下面寫著「分支」）。
3. 推上自己的分支，**發 PR** 請大家**審查（Code Review）**。
4. 審查通過後，合併**推回**遠端儲存庫。

重點是：沒有人直接改 main，所有修改都要經過 PR 和審查才能進去。

## 四、Git 分支與 PR 審查模型

```mermaid
gitGraph
  commit
  commit
  branch feature
  checkout feature
  commit id: "git push"
  commit
  checkout main
  merge feature id: "發 PR / 審查後 Merge"
  commit
```

- **main（主分支）**：永遠保持可以上線的穩定版本。
- **開發分支（Feature Branch）**：從 main 分出來，新功能在這裡開發，做好後 `git push`。
- **發 PR／審查**：在 GitHub 上發 Pull Request，同仁看過、留意見、確認沒問題。
- **Merge（合併）**：審查通過後合併回 main，分支就可以刪掉。

白板右邊其實畫了**兩條 main**：上面是遠端儲存庫的 main，下面是自己電腦裡的 main。

1. 從本地 main 開分支、開發。
2. 把分支推上遠端，**發 PR**。
3. 同仁**審查**後**合併**進遠端的 main。
4. 大家再用 `git pull` 把遠端 main 的新版本拉回自己的本地 main，兩邊保持一致。

## 五、自動化處理（CI/CD）

白板上這一塊只寫了「自動化處理」，課堂上還沒展開。下面是常見的 CI/CD 流程，先當作補充：

| 步驟 | 做什麼 |
| --- | --- |
| 測試 | 自動跑測試，確認新程式沒有弄壞原本的功能 |
| 封裝 | 把程式和執行環境打包，例如做成 **Docker 映像檔（image）** |
| 儲存 | 把封裝好的映像檔存到倉庫（例如 Docker Hub、GitHub Container Registry） |
| 發佈 | 部署到伺服器或雲端，讓使用者用到新版本 |

這就是「應用封裝 Docker」的位置：Docker 負責 CI/CD 裡的**封裝**，讓程式不管搬到哪台機器都能用一樣的環境跑起來。

## 延伸閱讀

- [[2026-12-14 Git 使用指令與概念|Git 使用指令與概念]]
- [[2026-12-16 推上 GitHub 與雲端同步|推上 GitHub 與雲端同步]]
- [[2026-12-16 Branch 與 PR 學習歷程|Branch 與 PR 學習歷程]]
- [[2026-12-16 團隊協作與合併衝突|團隊協作與合併衝突]]
- [[2026-12-16 GitHub Actions 自動部署與看 Log 除錯|GitHub Actions 自動部署與看 Log 除錯]]
