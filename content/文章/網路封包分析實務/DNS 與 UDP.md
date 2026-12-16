---
title: DNS 與 UDP
date: 2026-12-16
tags: [網路封包分析實務]
---

## DNS 是什麼

DNS（Domain Name System）用有意義的名稱（domain name）取代難記的 IP，例如 `www.wireshark.org` → `104.25.11.6`。主要用 **UDP 53**，也會用 TCP 53。

以 `ping www.wireshark.org` 為例：

1. PC 先問 DNS server（例如中華電信 168.95.1.1）：「`www.wireshark.org` 是誰？」
2. DNS server 回答：「是 104.25.11.6。」
3. PC 拿到 IP 後，才開始送 ICMP 封包。

```
FRAME { IP ( UDP < DNS > ) }
```

## UDP

UDP 表頭只有 8 bytes：

| 欄位 | 大小 |
| --- | --- |
| Source Port | 2 bytes |
| Destination Port | 2 bytes |
| Length | 2 bytes |
| Checksum | 2 bytes |

UDP 的特性：

- 不建立連線，直接送出去。
- 不確認對方有沒有收到，也不保證順序；遺失或順序亂掉要由應用程式自己處理。
- 表頭小、速度快，適合 DNS、DHCP、串流這類「快比完整重要」的應用。

## DNS 表頭

| 欄位 | 說明 |
| --- | --- |
| ID | 配對查詢和回覆 |
| QR | 0 = 查詢、1 = 回覆 |
| Opcode | 查詢類型，0 = 標準查詢 |
| AA | 是否為權威伺服器的答案 |
| TC | 內容是否被截斷 |
| RD | 是否要求遞迴查詢 |
| RA | 伺服器是否支援遞迴 |
| RCODE | 回覆碼：0 = 沒有錯誤、3 = No such name（查無此網址） |
| Question／Answer／Authority／Additional Count | 後面各區段有幾筆資料 |

後面接的區段：

- **Question**：要查的名稱（NAME）、類型（TYPE，例如 A = IPv4）、類別（CLASS，通常是 IN）。
- **Answer／Authority／Additional**：NAME、TYPE、CLASS、TTL（快取多久）、RDLENGTH、RDATA（答案，例如 IP）。

在 Wireshark 中：

- `dns.flags == 0x0100`：標準查詢。
- `dns.flags == 0x8180`：正常回覆。
- `dns.flags == 0x8183`：回覆但查無此網址。

## 常見的 DNS server

| 提供者 | IP |
| --- | --- |
| 中華電信 HiNet | 168.95.1.1 |
| SeedNet | 168.95.192.1 |
| Google | 8.8.8.8 |
| Cloudflare | 1.1.1.1 |
| Quad9 | 9.9.9.9 |
