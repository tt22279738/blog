---
title: HTTP
date: 2026-12-16
tags: [網路封包分析實務]
---

## HTTP 是什麼

HTTP（HyperText Transfer Protocol）由 CERN 在 1990 年公開，是目前最普遍的資料交換方式：client 送出要求，server 回覆。

- Server：TCP 80
- Client：隨機 port（1024 以上）

```
FRAME { IP ( TCP < HTTP > ) }
```

**特性**

- **明文傳輸**：內容在網路上都看得到。
- 沒有存取驗證機制。
- **非永久連線**：一次要求、回覆完就結束（`Connection: keep-alive` 例外）。
- **無狀態（stateless）**：server 分不出不同的 client，所以才需要 cookie、session。
- 使用 TCP，確保資料完整。
- 可以搭配 PHP、JAVA 等做動態網頁，搭配 SSL／TLS 加密就是 HTTPS（TCP 443）。

## 版本

| 版本 | 年份 | 重點 |
| --- | --- | --- |
| HTTP/0.9 | 1991 | 只有 GET，只能傳 HTML |
| HTTP/1.0 | 1996 | 加入 header、MIME、狀態碼 |
| HTTP/1.1 | 1997、1999 | 定義 8 種方法、持久連線（keep-alive）、快取控制、管線化 |
| HTTP/2 | 2015 | 源自 Google SPDY，更快、延遲更低，HPACK 壓縮表頭 |
| HTTP/3 | 2018 | 改用 UDP 上的 QUIC，內建連線和 TLS |

## 方法（HTTP/1.1）

| 方法 | 用途 |
| --- | --- |
| GET | 取得資源 |
| HEAD | 只取得狀態和表頭 |
| POST | 送出或新增資料 |
| PUT | 上傳內容到指定位置 |
| DELETE | 刪除資源 |
| TRACE | 回傳請求內容（測試、診斷） |
| OPTIONS | 詢問 server 支援哪些方法 |
| CONNECT | 透過 proxy 建立連線 |
| PATCH | 更新部分內容 |

## 狀態碼

| 類別 | 意思 | 例子 |
| --- | --- | --- |
| 1xx | 訊息 | 100 |
| 2xx | 成功 | 200 OK |
| 3xx | 重新導向 | 302 Found、304 Not Modified |
| 4xx | 客戶端錯誤 | 400 Bad Request、401、403 Forbidden、404 Not Found |
| 5xx | 伺服器錯誤 | 500、502、503、504 |

## 訊息格式

要求和回覆都由四部分組成：**起始行、表頭欄位、空行、[訊息本體]**。

**要求（Request）**

```
GET / HTTP/1.1
Host: www.google.com
Connection: keep-alive
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) ...
Accept: text/html,application/xhtml+xml,...
Accept-Encoding: gzip, deflate
Accept-Language: zh-TW,zh;q=0.9

```

**回覆（Response）**

```
HTTP/1.1 302 Found
Content-Type: text/html; charset=UTF-8
Location: http://www.google.com.tw/...
Content-Length: 272

<HTML><HEAD><TITLE>302 Moved</TITLE></HEAD>...
```

常見表頭：

| 表頭 | 意思 |
| --- | --- |
| Host | 要連的網站名稱 |
| Connection | 是否保持連線（keep-alive） |
| User-Agent | 瀏覽器和作業系統資訊 |
| Accept、Accept-Encoding、Accept-Language | 可以接受的格式、壓縮方式、語言 |
| Content-Type | 本體的格式 |
| Content-Length | 本體的長度 |

在 Wireshark 中，對 HTTP 封包按右鍵「Follow → TCP Stream」，可以看到整段明文的要求和回覆。
