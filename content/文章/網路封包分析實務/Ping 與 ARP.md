---
title: Ping 與 ARP
date: 2026-12-16
tags: [網路封包分析實務]
---

## Ping 是什麼

Ping 是最基本的網路診斷工具，用 **ICMP** 協定。主要看**回應時間**和 **TTL** 來推斷：網路速度、是否壅塞、線路或設備是否有問題。大多數系統都有 ping，但參數可能不同。

Ping gateway 的過程：

1. PC（192.168.2.86）送出 ICMP **Echo Request**（type 8），資料是 `abcdefghijklmnopqr…`。
2. Gateway（192.168.2.1）回 ICMP **Echo Reply**（type 0），資料原封不動送回來。
3. 回覆時間 = 收到的時間 − 送出的時間，例如 3 ms。

## 封包結構

```
FRAME { IP ( ICMP : data ) }
```

### Ethernet 訊框

```
| Preamble | SFD    | 目的 MAC | 來源 MAC | Type    | Data          | FCS     |
| 7 bytes  | 1 byte | 6 bytes  | 6 bytes  | 2 bytes | 46–1500 bytes | 4 bytes |
```

- **Preamble**：`10101010` 重複 7 次，讓對方同步。
- **SFD**（Start of Frame Delimiter）：`10101011`，代表訊框開始。
- **Type**：裡面裝的協定，`0x0800` IPv4、`0x0806` ARP。
- **FCS**（Frame Check Sequence）：檢查訊框有沒有錯誤。
- 現在用的是 Ethernet II（DIX 2.0）；IEEE 802.3 格式的這個欄位是 Length。
- Wireshark 不會顯示 Preamble、SFD，通常也看不到 FCS。

### IP 表頭

| 欄位 | 說明 |
| --- | --- |
| Version | 4 = IPv4 |
| IHL | 表頭長度（Internet Header Length） |
| ToS／DS | 服務品質 |
| Total Length | 整個 IP 封包長度 |
| Identification、Flags、Fragment Offset | 封包切割與重組用 |
| TTL | 存活時間，每經過一台 router 減 1，變 0 就丟掉 |
| Protocol | 下一層協定：ICMP = 1、TCP = 6、UDP = 17 |
| Header Checksum | 表頭檢查碼 |
| Source／Destination IP | 來源與目的 IP |

### ICMP 表頭

| 欄位 | 說明 |
| --- | --- |
| Type | 8 = Echo Request、0 = Echo Reply |
| Code | 細項代碼 |
| Checksum | 檢查碼 |
| Identifier、Sequence Number | 配對請求和回覆 |
| Data | Windows 的 ping 固定是 `abcdefg…` |

## 兩方怎麼找到對方

傳輸前一定要知道對方的位址，而且位址必須唯一：

- **跨網路靠 IP**：公有 IP（例如 104.25.10.6）、私有 IP（例如 192.168.2.128）。
- **區網內靠 MAC**：廠商代號＋流水號（例如 `00:50:7f:e2:f8:30`）。

所以 ping 同網段的電腦之前，要先用 **ARP** 問出對方的 MAC。

## ARP

ARP 直接裝在 Ethernet 訊框裡（Type `0x0806`），沒有 IP 表頭：

```
FRAME { ARP }
```

| 欄位 | 說明 |
| --- | --- |
| Hardware Type | 1 = Ethernet |
| Protocol Type | `0x0800` = IPv4 |
| HAL／PAL | 硬體位址長度（6）、協定位址長度（4） |
| Operation Code | 1 = 查詢（Request）、2 = 回覆（Reply） |
| Sender MAC／IP | 發問者的 MAC 和 IP |
| Target MAC／IP | 要找的對象；查詢時 Target MAC 是全 0 |

運作流程：

1. 發問者用**廣播**（目的 MAC `ff:ff:ff:ff:ff:ff`）問：「誰是 192.168.2.1？請告訴 192.168.2.86。」
2. 擁有這個 IP 的設備用**單播**回覆自己的 MAC。
3. 發問者把結果記在 ARP 快取裡（Windows 用 `arp -a` 查看），之後就能直接傳。
