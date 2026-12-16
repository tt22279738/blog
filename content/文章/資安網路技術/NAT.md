---
title: NAT
date: 2026-12-16
tags: [資安網路技術]
---

## 為什麼需要 NAT

內網使用私有 IP（RFC 1918），不能直接在網際網路上使用，出去前要由 NAT 轉成公有 IP：

| Class | 私有 IP 範圍 |
| --- | --- |
| A | 10.0.0.0 – 10.255.255.255 |
| B | 172.16.0.0 – 172.31.255.255 |
| C | 192.168.0.0 – 192.168.255.255 |

NAT 表中的四種位址：

| 名稱 | 意思 |
| --- | --- |
| Inside local | 內網主機的私有 IP |
| Inside global | 內網主機轉換後，在外面看到的公有 IP |
| Outside local | 外部主機在內網看到的 IP |
| Outside global | 外部主機真正的 IP |

## NAT 運作流程

**內網往外（inside → outside）**

1. 連線的第一個封包先比對 NAT table。
2. 找不到對應位址時，從公有 IP 池依序對應一個公有 IP，並把這筆對應記錄到 NAT table。
3. 之後同一條連線的封包（第二個以後）都比對得到，直接轉址。

**外網進來（outside 端口）**

- 比對 NAT table，有比對到就反轉址。
- 沒有比對到（之前沒有正向 NAT 的紀錄）就 drop。

**名詞**

- **inside／outside**：PC 實際所在的位置。
- **local／global**：封包活動的位置（位址在哪一側被看到）。

**來源 port**

- 內網的來源 port 由本機 OS 決定，不同主機之間可能重複。
- 經過防火牆後，由防火牆統一決定每條連線的來源 port，確保都是唯一的。
- `netstat` 可以看目前連線使用的 port。

> 考試提醒：內網 ping 外網能通，只代表 routing 功能正常；滿分要 NAT table 有完成轉址，參數也要依照題目規定。

## 實作架構

- **R1**：模擬企業連接外網的防火牆，做 NAT。
- **R2**：模擬 datacenter 的防火牆，做 ACL。
- **DMZ**：只允許特定協定連線。

## NAT 種類與優缺點

| 種類 | 對應方式 | 說明 |
| --- | --- | --- |
| Static NAT | 一對一 | 一個私有 IP 固定對應一個公有 IP |
| Dynamic NAT | 多對多 | 受限於公有 IP 的數量 |
| PAT | 多對一 | 最實用，用 port 區分不同連線 |

- **優點**：Security、Scalability、對使用者透明（Transparent）。
- **缺點**：流量大時負擔會很重。
- NAT 在本質上和 VPN 不相容。

## NAT 設定步驟

**Step 1：設定 inside／outside 端口**（方向是 inside → outside，PAT 可以設定多個 inside 端口）

```
int e 0
  ip address <私有IP> <mask>
  ip nat inside

int s 0
  ip address <公有IP> <mask>
  ip nat outside
```

**Step 2：用 ACL 定義內網的私有 IP 範圍**（編號不要跟過濾用的 ACL 衝突）

```
access-list 10 permit 192.168.1.0 0.0.0.255
```

- 這裡的 ACL 不是用來擋封包：不符合的封包只是不做 NAT，阻擋是過濾用 ACL 的工作。
- Static NAT 只有一個 IP，不需要定義範圍，可以跳過這步。

**Step 3：設定公有 IP 池**（PAT 和 Static NAT 只有單一 IP，不需要這步）

```
ip nat pool <名稱> <起始IP> <結尾IP> netmask <子網路遮罩>
```

**Step 4：設定私有 IP 對應公有 IP 的轉址規則**

```
ip nat inside source list <ACL編號> pool <名稱>
```

## PAT 設定

PAT 是多對一，只有單一公有 IP，所以不需要 Step 3 的 pool。Step 4 改成指向外部端口，並加上 `overload`：

```
ip nat inside source list <ACL編號> interface <端口> overload
```

`overload`：PAT 必須加上這個參數，才會在轉換來源 IP 之外，也轉換來源 port。

PAT 會替每個連線分配一個唯一的 TCP／UDP port，所以很多台主機可以共用同一個公有 IP。Linux 上的 Masquerade 就是同樣的概念。

## Static NAT

一對一固定對應，常用在 DMZ 裡要讓外面連進來的伺服器（也就是 Port Forwarding 的概念）。不需要 Step 2、Step 3：

```
ip nat inside source static <私有IP> <公有IP>
```

例如 DMZ 的 web server 是 `10.1.1.2`，對應到 `209.165.200.225`：外部使用者連 `http://209.165.200.225` 可以，連 `http://10.1.1.2` 則不行。

## 檢查指令

```
show ip nat translations                               ! 看 NAT table
show running-config | include ip nat|access-list       ! 檢查 NAT 相關設定
```
