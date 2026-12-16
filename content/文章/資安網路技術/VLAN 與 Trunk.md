---
title: VLAN 與 Trunk
date: 2026-12-16
tags: [資安網路技術]
---

## VLAN

**一個 VLAN = 一個 broadcast domain = 一個 IP 子網段。**

VLAN 用邏輯的方式切割網路，不受實體位置限制，好處是安全（Security）、切割（Segmentation）和彈性（Flexibility）。

## Trunk

一條 trunk 線可以同時帶好幾個 VLAN 的流量，讓 VLAN 可以跨越多台 switch。為了分辨封包屬於哪個 VLAN，trunk 會在訊框上加標籤（tag）。

| 方式 | 說明 |
| --- | --- |
| ISL | Cisco 專屬，在訊框外面再包一層 header（26 bytes）和 CRC（4 bytes） |
| 802.1Q | IEEE 標準，在訊框中插入 4 bytes 的 tag，其中 12 bits 是 VLAN ID |

802.1Q tag 的內容：TPID `0x8100`（2 bytes）＋ TCI（2 bytes：3 bits 優先權、1 bit DEI、12 bits VLAN ID）。因為訊框被改過，FCS 要重新計算。

### Native VLAN

- Native VLAN 的流量在 802.1Q trunk 上**不加 tag**，預設是 VLAN 1。
- trunk 兩端的 native VLAN 必須一致；不一致時 trunk 仍會建立，但兩個 VLAN 會被合併成同一個 broadcast domain，CDP 會出現 `NATIVE_VLAN_MISMATCH`。

## VTP（VLAN Trunking Protocol）

VTP 透過 trunk 同步整個網域的 VLAN 設定，不用每台 switch 都手動建 VLAN。

| 模式 | 建立／修改／刪除 VLAN | 轉送通告 | 同步 | 存在 NVRAM |
| --- | --- | --- | --- | --- |
| Server（預設） | 可以（整個網域） | ✓ | ✓ | ✓ |
| Client | 不行 | ✓ | ✓ | |
| Transparent | 只影響本機 | ✓ | 不同步 | ✓ |

- VTP 通告每 5 分鐘或有變動時送出，大家會同步到最新的 revision number。
- **VTP pruning**：不需要某個 VLAN 的 switch，就不把那個 VLAN 的廣播送過去，節省頻寬。

## 設定步驟

**Step 1：設定 VTP**

```
S1(config)# vtp domain <網域名稱>
S1(config)# vtp mode {server | client | transparent}
S1(config)# vtp password <密碼>
S1(config)# vtp pruning
S1# show vtp status
```

**Step 2：設定 trunk port**

```
S1(config)# interface range fa0/23-24
S1(config-if-range)# switchport mode trunk
S1(config-if-range)# switchport trunk allowed vlan 12,13,99
```

- 2960 只支援 802.1Q；3560（L3 switch）要先指定 `switchport trunk encapsulation dot1q`。
- 檢查：`show interfaces trunk`、`show interfaces fa0/24 switchport`。
- 設成 trunk 的端口不會出現在 `show vlan brief` 裡。

**Step 3：建立 VLAN**

```
S1(config)# vlan 12
S1(config-vlan)# name RD
```

**Step 4：把 access port 指定到 VLAN**

```
S1(config)# interface range fa0/11-14
S1(config-if-range)# switchport mode access
S1(config-if-range)# switchport access vlan 12
S1# show vlan brief
```

2960 的端口預設都是 access port，屬於 VLAN 1。

## Inter-VLAN Routing（Router-on-a-stick）

不同 VLAN 之間要靠第三層設備才能互通。一個常見做法是 router 只用一條實體線接 switch 的 trunk，再切成好幾個子端口，每個子端口對應一個 VLAN，當作那個 VLAN 的預設閘道。

```
interface fa0/0
  no ip address
  no shutdown

interface fa0/0.12
  encapsulation dot1q 12
  ip address 10.1.12.30 255.255.255.240

interface fa0/0.13
  encapsulation dot1q 13
  ip address 10.1.13.30 255.255.255.248

interface fa0/0.99
  encapsulation dot1q 99 native            ! native VLAN 不加 tag
  ip address 10.1.99.254 255.255.255.0
```

VLAN 裡的 PC 要把預設閘道設成對應子端口的 IP。
