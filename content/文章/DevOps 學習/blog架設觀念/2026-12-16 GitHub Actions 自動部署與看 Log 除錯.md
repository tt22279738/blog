---
title: GitHub Actions 自動部署與看 Log 除錯
date: 2026-12-16
tags:
  - DevOps
  - CI-CD
description: 用 GitHub Actions 讓每次 push 自動建置並發布到 GitHub Pages，認識 build 和 deploy 兩站的分工，並練習建置失敗時從 Actions 的紅叉一路追到 Log 找原因。
---

設定好之後，只要 `git push`，網站就會自動建置、自動上線，不用每次手動編譯上傳。這就是 CI/CD 的入門。

延伸閱讀：[[2026-12-16 推上 GitHub 與雲端同步|推上 GitHub 與雲端同步]]（上一步）、[[2026-12-14 用 Obsidian + Quartz + GitHub Pages 架部落格|用 Obsidian + Quartz + GitHub Pages 架部落格]]（這個部落格的整體架構）

## 概念：push 之後發生什麼事

```mermaid
flowchart LR
  P[git push] --> B[build<br>把 md 建置成網頁]
  B -- 成功 --> D[deploy<br>發布到 GitHub Pages]
  B -- 失敗 --> X[停下來<br>線上網站維持舊版]
  D --> W[網址自動更新]
```

## 1. 建立自動部署的流程檔

1. 從 Quartz 官網複製 GitHub Pages 的範例設定，存成 `.github/workflows/deploy.yml`。
2. 把觸發的分支改成自己的主線（例如 `main`）。
3. 建置指令改成 `node quartz/bootstrap-cli.mjs ...`。

```bash
git add .github/workflows/deploy.yml
git commit -m "加上自動部署"
```

- 把建置步驟寫成設定檔，機器每次照著跑，不會漏步驟。
- 部署設定獨立一筆 commit，之後要調整或撤回比較方便。
- 用 `node quartz/bootstrap-cli.mjs` 而不是直接執行腳本：Windows 存檔後可能會遺失執行權限，造成 `Permission denied`。

## 2. 開啟 GitHub Pages 並驗收

1. 儲存庫的 **Settings → Pages → Source** 選 **GitHub Actions**。
2. `git push`。
3. 到儲存庫的 **Actions** 分頁，等 build 和 deploy 兩站都變成綠色勾勾。
4. 打開 `https://帳號.github.io/study-blog`。

- Source 選 GitHub Actions，等於授權 Pages 接收 Actions 產出的網站檔案。
- 從此「只要 push，公開網址就會自動更新」。

## 3. 故障演練：從紅叉追到 Log

故意寫一篇 `title` 少了結尾引號的文章（例如 `title: "測試`）並推上去：

1. Actions 分頁出現**紅叉**。
2. 點進那次 run → 點 **build** → 展開 **Build Quartz** 這一步。
3. 在 Log 裡找到錯誤訊息，看是哪個檔案、哪一行出錯。
4. 把引號補上再 push，變回綠勾。
5. 最後用 `git rm` 刪掉練習用的文章。

```bash
git rm "content/練習文.md"
git commit -m "刪除練習文"
git push
```

- Git 只負責存檔，**不會檢查文章內容的語法**，所以壞掉的文章也推得上去。
- 但只要 build 失敗，deploy 就不會執行，線上網站會維持上一個正常的版本，不會被壞掉的版本覆蓋。
- 看 Log 的順序：紅叉的 run → 失敗的 job → 失敗的 step → 錯誤訊息。

## 重點整理

| 名詞 | 意思 |
|---|---|
| CI/CD | 持續整合／持續部署，推上去就自動建置、自動上線 |
| workflow | 寫在 `.github/workflows/` 裡的自動化流程檔 |
| job | 流程裡的一站，例如 build、deploy |
| run | 每次觸發跑一次的紀錄，在 Actions 分頁看 |
| Log | 每一步的執行輸出，出錯時看這裡 |

## 延伸閱讀

- 下一步：[[2026-12-16 加上 test 關卡防止漏寫的文章上線|加上 test 關卡防止漏寫的文章上線]]
- [[部落格架設觀念整理#GitHub Actions|部落格架設觀念整理：GitHub Actions]]
