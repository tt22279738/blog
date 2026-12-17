---
title: 用 Obsidian + Quartz + GitHub Pages 架部落格
date: 2026-12-14
tags:
  - DevOps
  - CI-CD
  - 工具
description: 這個部落格的寫作與發布流程：Obsidian 寫作、Claude 整理成知識庫、Quartz 轉成網頁、GitHub Actions 自動部署到 GitHub Pages。
---

這個部落格本身就是一個小型的 DevOps 實作：文章寫在本地，推送到 [[部落格架設觀念整理#Git|Git]] 儲存庫後，由 [[部落格架設觀念整理#GitHub Actions|GitHub Actions]] 自動建置並部署。我只需要專心寫文章。

## 課程主題

這篇是 DevOps 課程的第一個主題，整個系列分成三部分：

1. **主題一：框架**：整個部落格的架構（本篇）
2. **主題二：Git 使用指令與概念**
3. **主題三：多人協作**

## 架構圖

課堂白板上的架構，分成「本地端」和「GitHub」兩邊：

```mermaid
flowchart TB
    subgraph local["💻 本地端"]
        direction LR
        P(["🧑 人"]) -->|寫文章| O["📝 Obsidian<br/>Markdown 筆記"]
        O --> W(("🤖 LLM Wiki<br/>AI 處理"))
        W --> T["整理文章<br/>標籤・分類・引用"]
    end
    subgraph gh["☁️ GitHub"]
        direction LR
        R[("儲存區 Repository<br/>版控")]
        Q["⚙️ Quartz 引擎<br/>Markdown 轉成 HTML"]
        G["🌐 GitHub Pages<br/>網頁"]
    end
    T -->|git push| R
    R -->|GitHub Actions| Q
    Q --> G
```

- **人**：只負責寫文章。
- **Obsidian（本地端）**：寫作工具，文章存成 Markdown 檔。
- **LLM Wiki（AI 處理）**：AI 幫文章加上標籤、分類，並建立文章與概念之間的引用（雙向連結）。
- **儲存區 Repository（版控）**：用 Git 把本地檔案推送到 GitHub，每次修改都有版本紀錄。
- **Quartz（轉換引擎）**：把 Markdown 轉成 HTML 網頁。
- **GitHub Pages（網頁）**：把轉好的網頁公開在網路上。

## 實際操作流程

```mermaid
flowchart TD
    A["✍️ 在 Obsidian 寫文章"] --> B["🤖 AI 整理<br/>標籤、分類、引用"]
    B --> C["👀 本地預覽審查<br/>localhost:8080"]
    C -->|需要修改| A
    C -->|沒問題| D["🚀 git push 到 Repository"]
    D --> E["⚙️ GitHub Actions 用 Quartz 轉成 HTML"]
    E --> F["🌐 GitHub Pages 上線"]
```

## 每個步驟在做什麼

### 1. 在 Obsidian 寫作

Obsidian 開啟 `content` 資料夾作為 vault。新文章放在 `文章` 資料夾，按 `Ctrl+P` →「範本：插入範本」→「文章模板」，會自動帶入標題、日期、標籤欄位，並預設 `draft: true`（草稿不發布）。

### 2. 整理成 LLM Wiki

寫完後跟 Claude 說「整理文章」。Claude 依照專案裡的 `CLAUDE.md` 規則：

- 補上 frontmatter：`description`、`tags`，並沿用既有標籤避免重複
- 為文章中的重要技術名詞建立或更新「概念」頁
- 把概念第一次出現的地方加上 `[[雙向連結]]`
- 在整理紀錄裡記下改了什麼

**文章正文不會被改寫**，只會加連結。這樣文章和概念頁就會互相引用，形成一張知識網（網站右側的關係圖和反向連結就是這樣來的）。

### 3. 本地預覽審查

```powershell
npx quartz build --serve
```

打開 http://localhost:8080 看成品。不滿意就回 Obsidian 改，再預覽，直到滿意為止。

### 4. 發布

把 `draft: true` 拿掉，跟 Claude 說「發布」。Claude 會 `git commit` 並 `git push` 到 GitHub 的 `v5` 分支。

### 5. 自動建置與部署（CI/CD）

推送會觸發 `.github/workflows/deploy.yml`：

1. 安裝 Node.js 與相依套件（`npm ci`）
2. 安裝 Quartz 外掛
3. `npx quartz build` 把 Markdown 轉成靜態 HTML
4. 上傳並部署到 GitHub Pages

約 1 到 2 分鐘後網站就更新了。

## 一次性設定

這些只需要做一次：

- 安裝 Node.js、Git、Obsidian
- 在 GitHub 建立 repo（`blog`），Settings → Pages → Source 選「GitHub Actions」
- 第一次推送時登入 GitHub（之後 Git Credential Manager 會記住）

## 學到的事

- 第一次推送一大包歷史時，GitHub 沒有馬上辨識 workflow；確認 Pages 和 Actions 設定後，再推一個 commit 就觸發了。
- 把「寫作」和「發布」分開，草稿用 `draft: true` 擋住，就不怕半成品上線。

延伸閱讀：[[部落格架設觀念整理]]
