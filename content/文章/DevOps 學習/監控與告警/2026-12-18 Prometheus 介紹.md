---
title: Prometheus 介紹
date: 2026-12-18
tags:
  - DevOps
  - 監控
description: 監控與告警單元：Prometheus 是什麼、pull 模式和時間序列資料、exporter 怎麼翻譯 nginx 的數字、PromQL 查詢、告警的 Inactive → Pending → Firing，以及用 compose 把 web、exporter、prometheus 串成一套。
---

白板上的第三層：**Dockerfile → Compose → 監控與告警**。網站跑起來之後，目標是**比客訴先一步知道它出事了**。

## Prometheus 是什麼

- CNCF 底下的**開源監控系統**，雲端原生環境最常見的監控工具。
- **主動去抓（pull）**：Prometheus 每隔一段時間到每個目標的網址拿數字，不是等服務自己回報。
- **時間序列資料庫**：每個數字都連同「抓到的時間」一起存下來，所以能畫成隨時間變化的圖、算出趨勢。
- 自帶網頁介面（**9090**），可以查詢、看圖、看告警。

比喻：Prometheus 是**值班警衛**，每 5 秒巡一次房間、把看到的數字記在登記簿上，數字不對勁就拉警報。

## 整套怎麼串起來

```mermaid
flowchart LR
  V[訪客瀏覽器] -->|8080| W
  subgraph net[compose 網路 cxcxc_default]
    W[cxcxc-web<br>nginx<br>8081 只給內部] -->|讀狀態| E[cxcxc-exporter<br>9113<br>翻譯成 Prometheus 格式]
    E -->|每 5 秒抓一次| P[cxcxc-prometheus<br>9090<br>連同時間存下來]
  end
  P -->|查詢、圖表、告警| D[工程師瀏覽器]
```

| 服務 | port | 做什麼 |
| --- | --- | --- |
| `cxcxc-web` | 8080 對外、8081 只給內部 | nginx 網站；8081 提供 nginx 自己的狀態數字 |
| `cxcxc-exporter` | 9113 | 讀 nginx 的狀態，**翻譯**成 Prometheus 看得懂的格式 |
| `cxcxc-prometheus` | 9090 | 每 5 秒去 exporter 抓一次，存成時間序列，提供查詢和告警 |

- 三個服務寫在**同一份 compose** 裡，跟 5-3 一樣用**服務名字**找到對方。
- 為什麼要 exporter：nginx 只會吐出自己的格式，Prometheus 看不懂，中間要一個**翻譯**。每種軟體都有對應的 exporter（nginx、MySQL、主機本身…）。

## prometheus.yml：告訴它去哪裡抓

```yaml
global:
  scrape_interval: 5s                   # 每 5 秒抓一次
scrape_configs:
  - job_name: nginx                     # 這組目標的名字
    static_configs:
      - targets: ["cxcxc-exporter:9113"]   # 用服務名字＋port，跟 checker 用 cxcxc-web 一樣
```

## 查詢：PromQL

在 `http://localhost:9090` 輸入查詢：

| 查詢 | 意思 |
| --- | --- |
| `up` | 每個目標抓不抓得到：1 是活著，0 是掛了 |
| `nginx_connections_active` | nginx 目前有幾個連線 |

切到 Graph 分頁就能看到隨時間的變化。想要更漂亮的儀表板，可以接 **Grafana**。

## 告警：Inactive → Pending → Firing

```mermaid
flowchart LR
  I[Inactive<br>一切正常] -->|條件成立| P[Pending<br>觀察中]
  P -->|持續超過設定時間| F[Firing<br>正式告警]
  P -->|恢復正常| I
  F -->|恢復正常| I
```

- **Inactive**：條件沒成立，正常。
- **Pending**：條件成立了，但先觀察一下，避免抖一下就誤報。
- **Firing**：持續超過設定時間（例如 `up == 0` 超過 30 秒），正式告警。
- 真正寄信、傳 Slack 通知要再搭配 **Alertmanager**。

## 跟 5-3 的 checker 比

| | 5-3 checker | Prometheus |
| --- | --- | --- |
| 怎麼檢查 | curl 打 `/healthz`，印狀態碼 | 透過 exporter 抓很多種數字 |
| 有沒有存起來 | 只在 logs 裡 | 連同時間存進資料庫 |
| 能不能查、畫圖 | 不行 | PromQL 查詢、Graph、Grafana |
| 出事怎麼知道 | 自己去看 logs 的 000 | 告警規則自動 Firing |

checker 是「有人一直問：你還活著嗎？」，Prometheus 是「有人一直記錄你的各種數字，還會在不對勁時主動喊人」。

## 延伸閱讀

- [[2026-12-18 Dockerfile 與 compose 語法|Dockerfile 與 compose 語法]]：5-3 用服務名字互找、checker 的 200 → 000
- [[2026-12-18 Prometheus 監控實作|Prometheus 監控實作]]：照講義一步一步做出來
- [[2026-12-18 DevOps 課程總覽|DevOps 課程總覽]]
