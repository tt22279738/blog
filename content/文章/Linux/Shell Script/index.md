---
title: Shell Script
date: 2026-12-19
---

Shell Script 的筆記：把指令寫成腳本、自動化。依上課順序分成 6 個主題。

```mermaid
flowchart LR
  A["bash 環境"] --> B["輸入輸出<br>第一支 Script"]
  B --> C["變數"]
  C --> D["判斷與迴圈"]
  D --> E["函式與參數"]
  E --> F["常用指令<br>排程"]
```

1. [[2026-12-19 認識 bash 與操作環境|認識 bash 與操作環境]]：Shell 是什麼、快速鍵、history、設定檔、內外部指令、別名、工作控制
2. [[2026-12-19 輸入輸出、引號與第一支 Script|輸入輸出、引號與第一支 Script]]：轉向、tee、echo、三種引號、`&&` 與 `||`、read、exit code
3. [[2026-12-19 變數的操作與陣列|變數的操作與陣列]]：環境變數與自訂變數、字串取代與刪除、預設值、陣列、export
4. [[2026-12-19 條件判斷與迴圈|條件判斷與迴圈]]：test、if、case、除錯、for、while、until、continue、break、計算
5. [[2026-12-19 函式與參數傳遞|函式與參數傳遞]]：`$1`、`$#`、`$@`、shift、function、return、local
6. [[2026-12-19 常用指令與排程應用|常用指令與排程應用]]：ping、ip、RANDOM、grep、cut、sort、uniq、date、cron、sed、awk

## 作業

- [[2026-12-19 Shell Script 作業 2-1|作業 2-1]]：閏年判斷、面積計算、星座查詢
- [[2026-12-19 Shell Script 作業 2-2|作業 2-2]]：BMI 評估、男女鞋碼對照、自訂科目數的成績單
- [[2026-12-19 Shell Script 作業 3-1|作業 3-1]]：學生資料輸入、身分證字號驗證、成績合格統計
- [[2026-12-19 Shell Script 作業 3-2|作業 3-2]]：不重複亂數、大樂透選號、密碼產生器
