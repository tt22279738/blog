---
title: NAT（原始筆記）
date: 2026-12-16
tags: [資安網路技術]
---

## NAT 運作

內網ping外網能通只代表routing功能OK，但滿分要NAT table有完成轉址

參數也要依照題目規定

連線的第一個封包，比對NAT table
if 找不到對應位址 - - &gt;

到公有IP池，循序對應一個公有IP並將該對應紀錄NAT table 中

if 有比對到 (址連線之後的第二個以後的封包)   -  - &gt; 轉址

---

封包從外網來時，outside 端口的動作：比對NAT table
- if 有對比到 -  - &gt; 反轉址
- 沒有比對到(之前沒有正向NAT的紀錄) -  - &gt; Drop

- inside ：記錄PC實際所在位置
- local：封包活動的位置

同時轉換SA跟DA

`netstat` 可以看目前連線的port

由FW統一決定每條連線的來源port (確定都是唯一的來源port)

內網的port是由本機的OS決定來源port
可能會重複

## 實作架構

R2模擬datacenter 的FW
做ACL

R1模擬企業連接外網的FW
做NAT

DMZ只允許特定協定連線

## NAT 種類 & 優缺點

- 分類
	- static NAT 一對一
	- 動態 NAT 多對多：受限於公有IP數量
	- PAT 多對一：最實用 用port區分
- Security 與 Scalability
- Transparent
- 缺點：高流量負擔會很大

NAT 在本質上和VPN不相容

## NAT 設定步驟

step 1：
識別/設定 inside/outside端口 (inside  - - &gt; outside)
在pat 中可以設定多個

```
int e 0
  ip address 私有ip
  ip nat inside
```

```
int s 0
  ip address 公有ip
  ip nat outside
```

step 2：
設定ACL，定義內網 私有ip範圍 (注意：access-list編號不要跟ACL的編號衝突)

```
access-list 10 permit 192.168.1.0 0.0.0.255
```

如果是設定static NAT不需要這一步
只有一個IP 不需要定義範圍

如果不符合不是阻止通過，而是單純不做NAT
(因為這裡是在做NAT，阻止通過是ACL)

step 3：
設定公有ip池、定義公有ip範圍

```
ip nat pool <名稱> <起始ip> <結尾ip> netmask <子網路遮罩>
```

設定pat跟 static nat不需要此步驟 因只有單一ip

step 4：
設 私有ip 對應 公有ip 的轉址規則

```
ip nat inside source list <ACL編號> pool <名稱>
```

`show ip nat translations` 看nat table

## PAT

pat的設定不需要step 3
因為pat為多對一
只有單一公有ip不需要pool

step 4 將nat pool改成指向外部端口

```
ip nat source list <ACL編號> int <端口序號> overload
```

overload：在pat設定中，必須在後面加入overload參數，才會在轉換來源ip位址之外，多轉換來源port號碼

NAT 檢查：show running-config | include ip nat|access-list
