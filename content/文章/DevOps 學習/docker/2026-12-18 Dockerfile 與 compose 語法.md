---
title: Dockerfile 與 compose 語法
date: 2026-12-18
tags:
  - DevOps
  - Docker
description: 單元五：從零寫出 nginx 版 Dockerfile、用兩個 FROM 做出 105MB 的 cxcxc-web:v2、讀懂 Quartz 附的 Dockerfile，再用 compose 讓 cxcxc-web 和 cxcxc-checker 用服務名字找到對方。
---

講義《單元五附件：Dockerfile 與 compose 語法講義》，接著 [[2026-12-17 Docker 容器指令實作|Docker 容器指令實作]] 做 5-1 到 5-3（動作 42～50）。

```mermaid
flowchart LR
  A[寫 default.conf] --> B[Dockerfile v1<br>nginx + 一篇 md]
  B --> C[兩個 FROM<br>v2 整個部落格]
  C --> D[讀 Quartz 的 Dockerfile]
  D --> E[compose 兩個服務]
  E --> F[用服務名字互找]
  F --> G[down 一行收工]
```

## 白板：三個層次

```mermaid
flowchart LR
  A[Dockerfile] --> B[Docker Compose] --> C[監控與告警]
  C -. 發現問題，回頭改 .-> A
```

- **Dockerfile**：一個映像檔怎麼做。
- **Docker Compose**：好幾個服務怎麼一起跑、怎麼互相找到。
- **監控與告警**：跑起來之後還活著嗎（今天的 checker 就是最陽春的監控），出事再回頭改 Dockerfile。

### Dockerfile 做了什麼

```mermaid
flowchart LR
  P[人] --> S[程式 + Dockerfile] --> B[build] --> I[Docker Image]
```

### 之前 vs 今天

**之前**：建好的資料夾丟到 Pages。

```mermaid
flowchart LR
  P[人寫 md] --> B[build<br>md → html] --> D[public 資料夾] --> G[GitHub Pages] --> R[讀者]
```

build 把 md 轉成 html，就像 Java 把程式碼編譯成 bytecode：寫的是一種格式，拿去跑的是另一種。

**今天**：打包成映像檔，任何 server 都能跑。

```mermaid
flowchart LR
  P[人寫 md + Dockerfile<br>FROM nginx、COPY] --> I[Image] --> H[Docker Hub] --> S[Server 拉下來跑] --> R[讀者連到 server]
```

| | 之前 | 今天 |
| --- | --- | --- |
| 交出去的東西 | 建好的網頁資料夾 | 映像檔（網頁＋nginx 伺服器） |
| 放在哪 | GitHub Pages | Docker Hub |
| 誰能跑 | 只有 Pages | 任何裝了 Docker 的 server |

## 5-1 從零寫出映像檔的打造規範

### 先寫 nginx 設定：web/default.conf

```bash
mkdir web    # 放網站伺服器相關檔案的資料夾
```

```nginx
server {
    listen 80;                                # nginx 在容器裡聽 80
    root /usr/share/nginx/html;               # 網頁檔放在這裡

    location / {
        try_files $uri $uri.html $uri/ =404;  # 依序找：原檔名 → 加 .html → 資料夾 → 都沒有就 404
    }

    location = /healthz {                     # 健康檢查用的網址
        return 200 "ok\n";                    # 不讀檔，直接回 200 和 ok
    }
}
```

- `$uri.html` 讓 Quartz 產生的 `xxx.html` 可以不打副檔名就打開。
- `/healthz` 是給程式檢查「網站還活著嗎」用的，後面的 checker 就是一直打這個網址。

### 動作 42：第一版 Dockerfile（v1）

`web/Dockerfile`：

```dockerfile
FROM nginx:alpine                                            # 從很小的 nginx 映像檔開始
COPY web/default.conf /etc/nginx/conf.d/default.conf         # 換上自己的 nginx 設定
COPY content/cloud-ai-big-picture.md /usr/share/nginx/html/  # 先放一篇 Markdown 進去試試
RUN nginx -t                                                 # 建置時先檢查設定檔語法，寫錯就 build 失敗
EXPOSE 80                                                    # 標示容器用 80（說明用，打開還是靠 -p）
```

```bash
docker build -t cxcxc-web:v1 -f web/Dockerfile .   # Dockerfile 不在根目錄，要用 -f 指定；最後的 . 是建置資料夾
docker run -d --name cxcxc-web -p 8080:80 cxcxc-web:v1
curl localhost:8080/healthz                         # 回 ok
curl localhost:8080/cloud-ai-big-picture.md         # 看到 Markdown 原文
```

- `RUN nginx -t` 很好用：設定檔有錯，**build 的時候就會失敗**，不用等到容器跑起來才發現。
- 剛 `docker run` 完馬上 `curl` 可能出現 `Connection reset`，nginx 還在啟動，等一下再試。

### 動作 43：加第二個 FROM，做出整個部落格（v2）

v1 只能放一篇 md，要放整個部落格就要先用 Node 把網站建出來。

```bash
docker rm -f cxcxc-web   # 先把 v1 的容器拿掉，空出名字和 8080
```

```dockerfile
FROM node:22-slim AS build                                    # 第一階段：Node 環境，取名 build
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm install                                               # 講義寫 npm ci，lock 檔不一致要改 npm install
COPY . .
RUN npx quartz build                                          # 建出網站到 public/

FROM nginx:alpine                                             # 第二階段：換成 nginx
COPY web/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /usr/src/app/public /usr/share/nginx/html   # 只從第一階段搬做好的網頁
RUN nginx -t
EXPOSE 80
```

```bash
docker build -t cxcxc-web:v2 -f web/Dockerfile .
docker run -d --name cxcxc-web -p 8080:80 cxcxc-web:v2
curl localhost:8080/healthz                                   # 回 ok
```

- 最後的映像檔只有**最後一個階段**，Node 和原始碼都留在第一階段，所以 v2 只有 **105 MB**。
- 瀏覽器打開 8080 看到整個部落格；看到舊的就 `Ctrl+Shift+R`。

### 動作 44：讀懂 Quartz 附的 Dockerfile

```bash
cat Dockerfile   # Quartz 專案根目錄本來就有的 Dockerfile
```

| | 我的 web/Dockerfile | Quartz 附的 Dockerfile |
| --- | --- | --- |
| 階段 | node 建站 → **nginx** 放網頁 | 兩段都是 `node:22-slim`（builder 裝 git、`npm install`、`npx quartz plugin install`，第二段 `COPY --from=builder`） |
| 啟動 | nginx 自帶的 CMD | `CMD npx quartz build --serve` |
| EXPOSE | 80 | 沒寫 |
| 適合 | **上線**：小、只放建好的網頁 | **開發**：改文章會即時重建 |

### 5-1 踩到的坑

| 情況 | 錯誤訊息 | 原因 | 解法 |
| --- | --- | --- | --- |
| `docker build` 少了參數 | `'docker buildx build' requires 1 argument` | Dockerfile 在 `web/` 裡，沒用 `-f` 指定、也漏了最後的 `.` | `docker build -t cxcxc-web:v1 -f web/Dockerfile .` |
| build 到 `RUN nginx -t` 失敗 | 指出 default.conf 第 6 行 | 打成 `try_file` | 改成 `try_files` |
| 同上 | 指出第 10 行 | 多了一個 `}`、少了分號 | 括號要成對，每行設定結尾加 `;` |
| `npm ci` 失敗 | lock 檔不一致 | `package-lock.json` 和 `package.json` 對不上 | 改用 `npm install` |

## 5-3 讓多個服務彼此找到對方

### 動作 45：寫 compose.cxcxc.yaml

原本寫作用的 `compose.yaml` 保留，另外開一份 `compose.cxcxc.yaml` 放兩個服務：

```yaml
name: cxcxc                                # 專案名字，網路會叫 cxcxc_default
services:
  cxcxc-web:                               # 服務一：網站
    container_name: cxcxc-web              # 容器名字固定，不用 compose 自動取的
    build:
      context: .                           # 建置資料夾：專案根目錄
      dockerfile: web/Dockerfile           # 用 5-1 寫的 Dockerfile（= -f web/Dockerfile）
    ports:
      - "8080:80"                          # 主機 8080 → 容器 80

  cxcxc-checker:                           # 服務二：每 10 秒檢查網站還活著嗎
    container_name: cxcxc-checker
    image: curlimages/curl                 # 不用自己 build，直接用現成只有 curl 的映像檔
    command: sh -c 'while true; do curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8080/healthz; sleep 10; done'
```

`command` 那行拆開看：

| 片段 | 意思 |
| --- | --- |
| `while true; do ... done` | 無限迴圈 |
| `curl -s` | 安靜模式，不印進度 |
| `-o /dev/null` | 網頁內容丟掉不要 |
| `-w "%{http_code}\n"` | 只印出 HTTP 狀態碼（200、000…） |
| `sleep 10` | 每 10 秒檢查一次 |

### 動作 46～47：啟動、看檢查紀錄

```bash
docker compose -f compose.cxcxc.yaml up -d                 # 檔名不是 compose.yaml，每個指令都要 -f
docker compose -f compose.cxcxc.yaml ps                    # 兩個都 running
docker compose -f compose.cxcxc.yaml logs cxcxc-checker    # 看 checker 印出的狀態碼
```

結果一直印 **000**（連不到）。因為 checker 裡的 `localhost` 指的是 **checker 自己這個容器**，不是網站。

### 動作 48：改用服務名字找網站

把 command 裡的網址改成 `http://cxcxc-web/healthz`，存檔再 `up -d`：

```bash
docker compose -f compose.cxcxc.yaml up -d                 # compose 只會重建有改的 checker
docker compose -f compose.cxcxc.yaml logs cxcxc-checker    # 變成 200
```

- compose 會幫同一份檔案的服務開一個網路（這裡是 `cxcxc_default`），在這個網路裡，**服務名字就是主機名稱**。
- 網址用 `cxcxc-web` 的 **80**，不是 8080：8080 是主機對外的門，容器之間直接走容器自己的 port。

### 動作 49：把網站停掉看看

```bash
docker compose -f compose.cxcxc.yaml stop cxcxc-web        # 只停網站
docker compose -f compose.cxcxc.yaml logs cxcxc-checker    # 200 變成 000
docker compose -f compose.cxcxc.yaml start cxcxc-web       # 再開回來
docker compose -f compose.cxcxc.yaml logs cxcxc-checker    # 回到 200
```

這就是健康檢查的用處：網站一掛，checker 馬上看得出來。

### 動作 50：一行收工

```bash
docker compose -f compose.cxcxc.yaml down   # 停止並移除兩個容器，連 cxcxc_default 網路一起移除
```

## 整理

| 重點 | 說明 |
| --- | --- |
| `-f` | Dockerfile 或 compose 檔不是預設檔名／位置時要指定 |
| `RUN nginx -t` | 在 build 階段就抓設定檔錯誤 |
| 兩個 FROM | 建置環境和執行環境分開，映像檔變小 |
| `image:` vs `build:` | 現成映像檔直接用；自己的才要 build |
| 服務名字 | 同一份 compose 裡的服務，用名字互相連線 |
| `localhost` | 在容器裡指的是**自己**，不是主機、也不是別的容器 |

## 延伸閱讀

- [[2026-12-17 Docker 容器指令實作|Docker 容器指令實作]]
- [[2026-12-17 Docker 程式檔逐行解說|Docker 程式檔逐行解說]]
- [[2026-12-17 Docker 總結：專案從建立到容器運行|Docker 總結：專案從建立到容器運行]]
