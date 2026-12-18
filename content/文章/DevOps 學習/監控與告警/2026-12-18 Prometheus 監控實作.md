---
title: Prometheus 監控實作
date: 2026-12-18
tags:
  - DevOps
  - 監控
  - Docker
description: 在 Codespaces 照講義做完：compose 開 nginx、用 stub_status 和 exporter 把數字翻成 Prometheus 格式、Prometheus 每 5 秒抓一次、PromQL 查詢與圖表、寫兩條告警規則看 Inactive → Pending → Firing，以及一路踩到的坑。
---

講義《雲端必備技能：服務監控的主流路線 Prometheus 指令講義》，在 Codespaces 的 `cxcxc-monitoring-lab` 實作。觀念先看 [[2026-12-18 Prometheus 介紹|Prometheus 介紹]]。

```mermaid
flowchart LR
  A[1-1 開 nginx] --> B[1-2 stub_status<br>+ exporter]
  B --> C[2-1 Prometheus<br>開始抓]
  C --> D[2-2 查詢與圖表]
  D --> E[3-1 網站掛掉告警]
  E --> F[3-2 流量暴衝告警]
  F --> G[down 收工]
```

最後的資料夾長這樣：

```
cxcxc-monitoring-lab/
├── compose.yaml
├── web/
│   ├── default.conf
│   └── html/
└── prometheus/
    ├── prometheus.yml
    └── alert-rules.yml
```

## 1-1 先把網站開起來

```yaml
services:
  cxcxc-web:
    container_name: cxcxc-web
    image: nginx:1.30.9-alpine                                      # 指定版本，不用 latest，每次結果才會一樣
    ports:
      - "8080:80"                                                   # 主機 8080 → nginx 80
    volumes:
      - ./web/default.conf:/etc/nginx/conf.d/default.conf:ro       # 自己的 nginx 設定
      - ./web/html:/usr/share/nginx/html:ro                         # 網頁檔；:ro 唯讀，容器改不到主機的檔
```

```bash
docker compose up -d
docker compose ps
curl localhost:8080
```

## 1-2 讓 nginx 交出數字，再請翻譯

### nginx 開一個只給內部看的狀態頁

`web/default.conf` 加第二個 server：

```nginx
server {                     # 給訪客看的網站
    listen 80;
    root /usr/share/nginx/html;
    index index.html;
}

server {                     # 給 exporter 讀的狀態頁
    listen 8081;
    location /stub_status {
        stub_status;         # nginx 內建：吐出連線數、請求數
    }
}
```

compose 的 `cxcxc-web` 的 ports 加一行 `- "8081:8081"`，然後：

```bash
docker compose up -d                  # 重建容器才會開新的 port；restart 只是重開舊容器，不會多開 8081
curl localhost:8081/stub_status       # 看到 Active connections、requests 等數字
```

### 加 exporter：把 nginx 的格式翻成 Prometheus 格式

```yaml
  cxcxc-exporter:
    container_name: cxcxc-exporter
    image: nginx/nginx-prometheus-exporter:1.5.1
    environment:
      SCRAPE_URI: http://cxcxc-web:8081/stub_status   # 去哪裡讀 nginx 的狀態（用服務名字）
    ports:
      - "9113:9113"                                    # exporter 提供 /metrics 的 port
    depends_on:
      - cxcxc-web                                      # 先開網站再開 exporter
```

```bash
docker compose up -d
curl localhost:9113/metrics | grep nginx_
```

看到：

| 指標 | 我的數字 | 意思 |
| --- | --- | --- |
| `nginx_up` | 1 | exporter 讀得到 nginx（0 就是讀不到） |
| `nginx_http_requests_total` | 14 | 開機到現在總共幾個請求，只會一直加 |
| `nginx_connections_active` | 5 | 現在有幾個連線 |

![[prometheus-9113-metrics.png|9113/metrics 的輸出，可以看到 nginx_up 和 nginx_http_requests_total 的數字]]

重新整理幾次，`requests_total` 會一直變大，因為 **exporter 每讀一次 stub_status 也算一個請求**。

## 2-1 讓 Prometheus 開始抓

`prometheus/prometheus.yml`：

```yaml
global:
  scrape_interval: 5s           # 每 5 秒抓一次
  evaluation_interval: 5s       # 每 5 秒檢查一次告警規則

scrape_configs:
  - job_name: cxcxc-web         # 這組目標的名字，查詢時會變成 job="cxcxc-web"
    static_configs:             # 要跟 job_name 對齊縮排
      - targets: ["cxcxc-exporter:9113"]   # 去 exporter 的 9113 抓 /metrics
```

compose 加第三個服務：

```yaml
  cxcxc-prometheus:
    container_name: cxcxc-prometheus
    image: prom/prometheus:v3.5.0
    ports:
      - "9090:9090"                          # Prometheus 的網頁介面
    volumes:
      - ./prometheus:/etc/prometheus:ro      # 整個 prometheus 資料夾掛進去（設定＋規則）
```

```bash
docker compose up -d
```

打開 9090 → **Status → Target health**：`cxcxc-web` 1/1 up，Endpoint `http://cxcxc-exporter:9113/metrics`，State **UP**。

![[prometheus-target-health.png|Target health：cxcxc-web 1/1 up]]

## 2-2 查詢與圖表

在 **Query** 頁輸入：

| 查詢 | 結果 | 說明 |
| --- | --- | --- |
| `nginx_up` | 1 | 網站活著 |
| `nginx_http_requests_total` | 一直變大的數字 | 累計值，單看沒什麼意義 |
| `rate(nginx_http_requests_total[1m])` | 約 0.2 | 過去 1 分鐘**平均每秒**幾個請求 |

- 為什麼是 0.2：沒人看網站時，只有 Prometheus 每 5 秒透過 exporter 讀一次，60 秒 12 次，12 ÷ 60 = 0.2。
- 累計值要用 `rate()` 換成「速度」才看得出變化，就像看車子的時速而不是總里程。
- 切到 **Graph**、範圍 15m，去 8080 重新整理幾次，曲線升到約 0.31。

![[prometheus-rate-graph-refresh.png|rate 平常停在 0.2，重新整理 8080 後往上升]]

## 3-1 告警：網站掛掉

`prometheus/alert-rules.yml`：

```yaml
groups:
  - name: cxcxc-web
    rules:
      - alert: CxcxcWebDown        # 告警名字
        expr: nginx_up == 0        # 條件：exporter 讀不到 nginx
        for: 30s                   # 持續 30 秒才算數，避免抖一下就誤報
        annotations:
          summary: cxcxc-web 網站沒有回應
```

`prometheus.yml` 加上：

```yaml
rule_files:
  - alert-rules.yml              # 檔名要跟實際檔案一模一樣
```

```bash
docker compose restart cxcxc-prometheus   # 設定是掛進去的，重開就會重讀
```

**Alerts** 頁看到 `INACTIVE (1)`：

![[prometheus-alerts-inactive.png|Alerts 頁：CxcxcWebDown 規則 INACTIVE (1)]]

接著：

```bash
docker compose stop cxcxc-web      # 網站停掉
```

`nginx_up` 變 0 → **Pending**（觀察中）→ 30 秒後 **Firing**（正式告警）。

```bash
docker compose start cxcxc-web     # 開回來
```

回到 **Inactive**。

## 3-2 告警：流量暴衝

`alert-rules.yml` 的 rules 底下加第二條：

```yaml
      - alert: CxcxcTrafficSpike
        expr: rate(nginx_http_requests_total[1m]) > 5   # 每秒超過 5 個請求
        for: 30s
        annotations:
          summary: cxcxc-web 流量每秒超過 5 個請求
```

重開 prometheus 後 Alerts 變 `INACTIVE (2)`。另開一個終端機製造流量：

```bash
while true; do curl -s -o /dev/null localhost:8080; done   # 不停打網站
```

- Graph 上的曲線 07:49 開始衝高、07:50 到頂（講義實測每秒約 115～127 個請求）。
- `CxcxcTrafficSpike` → **Pending** → **Firing**。
- `Ctrl+C` 停掉迴圈，約一分鐘後 `rate` 降回來（因為是算過去 1 分鐘的平均），回到 **Inactive**。

![[prometheus-rate-graph-spike.png|製造流量時 rate 的曲線：07:49 開始衝高、07:50 到頂，停止後一分鐘內降回]]

收工：

```bash
docker compose down     # 移除三個容器和網路
```

最後記得到 GitHub 把 **Codespace 停掉**，不然會一直算時數。

## 我踩到的坑

| 情況 | 原因 | 解法 |
| --- | --- | --- |
| compose 啟動失敗，指出第 18 行 | `image:` 後面少一個空格 | YAML 冒號後面一定要空一格 |
| 加了 8081 之後，Codespaces 連接埠分頁的 8080 不見了 | 容器重建後，Codespaces 沒有自動把 8080 轉送回來 | 在連接埠分頁手動新增 8080 |
| prometheus 一啟動就停 | `prometheus.yml` 的 `static_configs` 沒跟 `job_name` 對齊 | 修正縮排，`docker compose logs cxcxc-prometheus` 看錯誤 |
| Alerts 頁沒有規則 | 檔案取名 `alert_rules.yml`（底線），`rule_files` 寫的是 `alert-rules.yml`（連字號） | 檔名改成一樣 |
| `down` 之後終端機出現 `>` | 多打了一個 `'`，shell 在等引號結束 | `Ctrl+C` 跳出 |

## 整理

| 元件 | port | 角色 |
| --- | --- | --- |
| nginx `stub_status` | 8081 | 交出原始數字 |
| exporter | 9113 | 翻譯成 `/metrics` |
| Prometheus | 9090 | 每 5 秒抓、存、查詢、判斷告警 |
| `alert-rules.yml` | — | 什麼情況算出事、要持續多久 |

## 延伸閱讀

- [[2026-12-18 Prometheus 介紹|Prometheus 介紹]]
- [[2026-12-18 Dockerfile 與 compose 語法|Dockerfile 與 compose 語法]]：5-3 的 checker，最陽春的監控
