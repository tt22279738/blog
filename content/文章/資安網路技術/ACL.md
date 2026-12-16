---
title: ACL
date: 2026-12-16
tags: [資安網路技術]
---

# ACL（Access Control List）

ACL 不只是決定封包能不能通過，廣義來說是**封包分類（classification）／篩選**。

- **Standard ACL（標準型）**：只比對來源 IP（source IP address）。
- **Extended ACL（擴充型）**：比對來源 IP（SA）**和**目的 IP（DA）**和**特定服務／應用，例如：
  - FTP（TCP port 21 控制、20 資料）
  - DNS（TCP port 53、UDP port 53）
  - echo request（ICMP type 8）、echo reply（ICMP type 0）

ACL 除了過濾經過 router 的封包，也用在 VTY 存取控制、NAT、VPN、QoS、路由過濾等地方。設定時以**路由器本體**當視角中心來判斷 in／out。

| 類型 | 編號範圍 |
| --- | --- |
| Standard | 1–99、1300–1999 |
| Extended | 100–199、2000–2699 |
| Named | 用名稱，不用編號 |

## Wildcard Mask（萬用遮罩）

在 ACL 中不使用子網路遮罩，而是用 wildcard-mask：

- **0**：這個 bit 要比對。
- **1**：這個 bit 不管。

| 寫法 | 意思 | 縮寫 |
| --- | --- | --- |
| `172.16.4.13 0.0.0.0` | 只比對這一台主機 | `host 172.16.4.13` |
| `172.16.4.0 0.0.0.255` | 比對 172.16.4.0/24 | |
| `0.0.0.0 255.255.255.255` | 任何 IP | `any` |

也可以一次比對連續的好幾個子網段，例如 `172.30.16.0 0.0.15.255` 代表 172.30.16.0/24 到 172.30.31.0/24。

## 撰寫原則

- Cisco ACL **至少要有一行 permit**。因為最後有一行看不見的 deny，沒有 permit 的話所有封包都會被擋掉。
- 防火牆都是**白名單**寫法：預設全關，再另外設定可以通過的條件。
- **條件越嚴格越先寫**，範圍由小到大：
  1. 個別 IP：`172.16.4.13`
  2. 子網段：`172.16.4.0/24`
  3. 主網段：`172.16.0.0/16`
  4. any
- Cisco 防火牆通常以 **in** 的方向撰寫，封包一進來就先過濾，可以避免浪費 CPU 效能。

# Standard ACL

![{DE144CE9-DF9E-447E-BD15-F31D39C69819}](https://hackmd.io/_uploads/Hkx4C3PgQe.png)

設定分兩步：

1. 先定義封包比對條件：`access-list <編號> permit|deny <IP> <wildcard-mask>`
2. 把 ACL 套用（綁定）到端口上才會生效：`int e <端口>` → `ip access-group <編號> in|out`

## 範例 1：允許特定網路的主機，其他拒絕

```
access-list 1 permit 172.16.0.0 0.0.255.255

int e 0
  ip access-group 1 out
```

![{F8F1640B-8475-475B-A30A-6E5FB0DB572E}](https://hackmd.io/_uploads/H1KXyaDxmg.png)

## 範例 2：拒絕特定主機，其他允許

```
access-list 2 deny 172.16.4.13 0.0.0.0
access-list 2 permit all

int e 0
  ip access-group 2 out
```

![{65FDDBE4-3851-4CE3-A15F-5F534A3FD220}](https://hackmd.io/_uploads/rkC_1pDlQx.png)

## 範例 3：拒絕特定子網段，其他允許

```
access-list 3 deny 172.16.4.0 0.0.0.255
access-list 3 permit all

int e 0
  ip access-group 3 out
```

![{0A8AC234-85E7-4DBD-8EB7-B26F2C8DB0F7}](https://hackmd.io/_uploads/B133VpwgQx.png)

改成以 in 方向套用：

```
int e 1
  ip access-group 2 in
```

![{F928081C-9C66-4DCE-8356-95C779F80BFE}](https://hackmd.io/_uploads/SJY7epDxme.png)

## Implicit Deny（隱含拒絕）

封包沒比對到某一行，就會往下一行繼續比對；全部都沒比對到，就會被擋掉。

就像好幾個沒有 else 的 if：一個都不滿足的話，最後會被看不見的最後一行擋下來。

```
access-list 1 deny 0.0.0.0 255.255.255.255

0.0.0.0 255.255.255.255 = 所有封包 = all
所以可以縮寫成 access-list 1 deny all
```

# Extended ACL

```
access-list <編號> permit|deny <tcp|udp> <SA> <WM> <DA> <WM> eq <port>
```

- 沒有指定 DA 時就設成 `any`。
- 協定寫 `ip`（例如 `ip any any`）代表所有 TCP／UDP port。
- 實務上也常見類似的 security group 設定。

**範例 1：禁止 172.16.4.0/24 用 FTP 連到 172.16.3.0/24，其他都允許**

```
access-list 101 deny tcp 172.16.4.0 0.0.0.255 172.16.3.0 0.0.0.255 eq 21
access-list 101 deny tcp 172.16.4.0 0.0.0.255 172.16.3.0 0.0.0.255 eq 20
access-list 101 permit ip any any

int e 0
  ip access-group 101 out
```

**範例 2：只禁止 172.16.4.0/24 用 Telnet 出去**

```
access-list 102 deny tcp 172.16.4.0 0.0.0.255 any eq 23
access-list 102 permit ip any any

int e 0
  ip access-group 102 out
```

![{238F3CE3-9F60-4DA1-A77D-06678BD4D7BD}](https://hackmd.io/_uploads/r1wE4pwxml.png)

![{0D778D3B-A7BB-4E4F-BF53-F2DB1F248B11}](https://hackmd.io/_uploads/rk19rpwgXl.png)

![{9630EB2A-956A-4312-8466-3DD0FBB244D7}](https://hackmd.io/_uploads/rJWnrTwl7g.png)

# 檢視 ACL

```
show access-lists
```

![{7352E687-AB62-4A00-BD94-0EA6FB6BB01F}](https://hackmd.io/_uploads/r1Yjk0PlXe.png)

**這裡的 1 是名稱（字串），不是數字。**

![{464597B9-1481-4592-B4A9-E6204FFCD227}](https://hackmd.io/_uploads/SJ0VeRDxQe.png)

輸出中可以看到每一行的封包命中數（hit count）：

![{3F937DD9-CF26-4A2C-80F0-0E9DB15C5682}](https://hackmd.io/_uploads/HJawl0vlmg.png)

也可以看端口套用了哪個 ACL：`show ip interface e0`（看 `Inbound／Outgoing access list`）。

## 使用規則

- 每個端口、每個方向（in／out）只能套一個 ACL。
- 由上往下依序比對，順序很重要；編號 ACL 不能重新排序或刪掉單一行，要整個 `no access-list <編號>` 重寫（Named ACL 可以刪單一行）。
- 先建好 ACL，再套到端口上。
- ACL 只過濾**經過** router 的封包，不會過濾 router 自己發出的封包。

## ACL 要放在哪裡

- **Extended ACL 放在靠近來源的地方**：條件精準，早一點擋掉，不浪費頻寬。
- **Standard ACL 放在靠近目的地的地方**：只看來源 IP，放太前面會連其他目的地也一起擋掉。

## 限制 VTY（Telnet）存取

ACL 也可以限制誰能 telnet 進 router，套用在 vty 上要用 `access-class`：

```
access-list 5 permit 10.1.1.0 0.0.0.255

line vty 0 4
  access-class 5 in
```

## 整理 ACL 的要領

ACL 行數越短越好。

1. **邏輯**：條件範圍由小到大（個別 IP → 子網段 → 主網段 → any）。
2. **效率**：在不影響邏輯的前提下，命中數越多的條件排得越上面越好。

# Named IP ACL

![{7B862CF8-82BA-4DFF-81B4-E29B83596394}](https://hackmd.io/_uploads/ByApVCwx7l.png)

```
ip access-list standard|extended <name>
  deny|permit <條件>

int e <端口>
  ip access-group <name> in|out
```

![{5958B0EB-3397-400B-83D9-F6B806F98223}](https://hackmd.io/_uploads/S1z7BAwxXg.png)

比對特定主機時，`<IP> 0.0.0.0` 可以寫成 `host <IP>`。
