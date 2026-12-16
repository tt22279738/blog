---
title: Switch
date: 2026-12-16
tags: [資安網路技術]
---

## Hub、Switch、Router 的差別

| 設備 | 所在層 | Collision domain | Broadcast domain |
| --- | --- | --- | --- |
| Hub | 第一層 | 全部共用一個 | 全部共用一個 |
| Bridge／Switch | 第二層 | 每個端口各自一個 | 全部共用一個 |
| Router | 第三層 | 每個端口各自一個 | 每個端口各自一個 |

- Hub 的所有設備共用頻寬；Switch 每個端口有自己的頻寬（dedicated bandwidth）。
- Bridge 主要靠軟體運作、端口少；Switch 用 ASIC 硬體轉送，通常有 24／48 個端口。

## 乙太網路訊框

- 訊框大小介於 64 到 1518 bytes，MTU 預設 1500 bytes。
- EtherType 表示裡面裝的是什麼：`0x0800` IPv4、`0x0806` ARP、`0x8100` 802.1Q、`0x86DD` IPv6。
- MAC 位址前 24 bits 是廠商代碼（OUI），例如 Cisco 是 `00-00-0c`。

## Switch 怎麼轉送

Switch 靠 **MAC address table** 決定往哪個端口送：

1. **學習**：收到訊框時，記下「來源 MAC 在哪個端口」。
2. **轉送**：目的 MAC 在表裡，就只從對應的端口送出。
3. **泛洪（flooding）**：目的 MAC 不在表裡（unknown unicast），就送到來源以外的所有端口。
4. **廣播**：目的 MAC 是 `ffff.ffff.ffff`，送到來源以外的所有端口。

動態學到的 MAC 沒有更新的話，300 秒後會被清掉。

```
show mac-address-table
clear mac-address-table dynamic
```

## Switch 基本設定

Catalyst 2960 預設沒有 IP、CDP 開啟、端口自動協商速度與雙工、Spanning Tree 開啟。

第二層 switch 只能設一個管理用的 IP，設在 VLAN 介面上，並指定預設閘道：

```
S1(config)# interface vlan 1
S1(config-if)# ip address 10.1.1.101 255.255.255.0
S1(config-if)# no shutdown
S1(config)# ip default-gateway 10.1.1.254
```

速度與雙工（要先設 speed，再設 duplex）：

```
S1(config)# interface fa0/5
S1(config-if)# speed {auto | 10 | 100}
S1(config-if)# duplex {auto | full | half}
```

兩端雙工設定不一致時，CDP 會出現 `DUPLEX_MISMATCH` 訊息。

## Port Security

限制一個端口只能接特定的 MAC，避免有人隨便接設備進來。只能用在 access port。

```
S1(config)# interface fa0/21
S1(config-if)# switchport mode access
S1(config-if)# switchport port-security
S1(config-if)# switchport port-security maximum 1
S1(config-if)# switchport port-security mac-address 00E0.B0A7.2673   ! 手動指定
S1(config-if)# switchport port-security mac-address sticky           ! 或自動記住第一台
S1(config-if)# switchport port-security violation shutdown
```

`sticky`：把動態學到的 MAC 直接寫進 running-config。

違規時的處理方式：

| 模式 | 丟掉封包 | 增加違規計數 | 關閉端口 |
| --- | --- | --- | --- |
| protect | ✓ | | |
| restrict | ✓ | ✓ | |
| shutdown（預設） | ✓ | ✓ | ✓（err-disabled） |

端口因違規被關掉（err-disabled）後，要先 `shutdown` 再 `no shutdown` 才會恢復。

```
show port-security
show port-security interface fa0/11
```
