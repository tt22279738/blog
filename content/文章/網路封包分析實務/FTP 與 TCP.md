---
title: FTP 與 TCP
date: 2026-12-16
tags: [網路封包分析實務]
---

## FTP 是什麼

FTP（File Transfer Protocol）是古老、開放、簡單的檔案傳輸協定，採用 client／server 架構：

| | Data port | Command port |
| --- | --- | --- |
| Server | 20 | 21 |
| Client | 隨機（1024 以上） | 隨機（1024 以上） |

```
FRAME { IP ( TCP < FTP > ) }
```

## TCP 表頭

| 欄位 | 說明 |
| --- | --- |
| Source／Destination Port | 來源、目的 port |
| Sequence Number | 這段資料的第一個 byte 是第幾個 |
| Acknowledgment Number | 期待對方下一個送來的 byte 編號（= 已收到的 + 1） |
| Header Length | TCP 表頭長度 |
| Flags | URG、ACK、PSH、RST、SYN、FIN |
| Window | 接收視窗大小，告訴對方我還能收多少 |
| Checksum | 檢查碼 |
| Urgent Pointer | 緊急資料的位置 |

TCP 的特性：先建立連線、每段資料都有編號和確認，掉了會重送，所以資料完整、順序正確。例如送出 `HELLO` 五段資料，對方每收到一段就回 ACK，ACK 值等於「下一段的 SEQ」。

## 三次交握（建立連線）

```
Client                              Server
  | ---- SYN       SEQ=0 ---------->  |
  | <--- SYN, ACK  SEQ=0, ACK=1 ----  |
  | ---- ACK       SEQ=1, ACK=1 --->  |
  |        開始傳送資料                |
```

Wireshark 顯示的 SEQ 是相對值（從 0 開始），實際值是隨機的。

## 結束連線

**四次交握**：雙方各自送 FIN 並收到對方的 ACK。

```
發起端                              接收端
  | ---- FIN  SEQ=i ---------------->  |
  | <--- ACK  SEQ=r, ACK=i+1 --------  |
  |      （接收端可能還有資料要送完）     |
  | <--- FIN  SEQ=r, ACK=i+1 --------  |
  | ---- ACK  SEQ=i+1, ACK=r+1 ----->  |
```

- 中間兩步常合併成 FIN, ACK，看起來就像三次。
- **RST**：不走正常流程，直接強制中斷連線。

## 主動模式與被動模式

| | 主動模式（Active, PORT） | 被動模式（Passive, PASV） |
| --- | --- | --- |
| 控制連線 | Client 隨機 port → Server 21 | Client 隨機 port → Server 21 |
| 誰告訴誰 data port | Client 用 `PORT` 告訴 server 自己開的 port | Server 用 `PASV` 回覆自己開的 port |
| 資料連線由誰發起 | **Server 20** 主動連 client | **Client** 主動連 server |
| 防火牆 | Client 端的防火牆常會擋掉 | 比較容易通過，現在較常用 |

## 存取控制指令

| 意思 | 協定指令 | ftp.exe 指令 |
| --- | --- | --- |
| 帳號 | `USER` | `user` |
| 密碼 | `PASS` | |
| 切換目錄 | `CWD` | `cd` |
| 列出目錄 | `LIST` | `dir` |
| 下載 | `RETR` | `get` |
| 上傳 | `STOR` | `put` |
| 刪除檔案 | `DELE` | `delete` |
| 建立目錄 | `MKD` | `mkdir` |
| 移除目錄 | `RMD` | `rmdir` |
| 連線狀態 | `STAT` | `status` |
| 離開 | `QUIT` | `bye` |

FTP 的帳號密碼都是**明文**傳送，用 Wireshark 就看得到。

## 回覆碼

| 類別 | 意思 | 例子 |
| --- | --- | --- |
| 1xx | 執行中 | 150 開始傳送 |
| 2xx | 成功 | 220 服務就緒、226 傳送完成、230 登入成功 |
| 3xx | 已接受，但還需要更多資訊 | 331 需要密碼 |
| 4xx | 暫時失敗 | 425 無法開啟資料連線 |
| 5xx | 永久失敗（未登入、語法錯誤） | 530 未登入 |
