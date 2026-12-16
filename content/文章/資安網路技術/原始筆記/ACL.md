---
title: ACL（原始筆記）
date: 2026-12-16
tags: [資安網路技術]
---

<sytle>
    .sa{
    color=yellow;
    }
    .da{
    color=green;
    }
    wildcard{
    color=red;
    }
</sytle>

# <center>ACL (access control list)</center>
ACL 不是單純封包的通過與否
廣義上為 封包分類(classfication)/篩選 
- standard ACL (標準型)
    只比對 source ip address
- Extended ACL (擴充型)
    比對 SA，==and== DA ==and== 特定服務/應用。
> FTP (TCP port 21、20)
DNS (TCP port 53、UDP port 53)，
echo request (ICMP type 8)、echo reply (ICMP type 0)。

---
Cisco acl指令==至少==有一行要為permit指令
因為有看不見的最後一行
沒有permit會在最後一行被擋掉 
防火牆都是==白名單==的寫法
預設全關 通過條件另外設定

---
條件越嚴苛要先寫
範圍從小到大
個別ip 172.16.4.13
子網段 172.16.4.0/24
主網段 172.16.0.0/16
any
# standard ACL
![{DE144CE9-DF9E-447E-BD15-F31D39C69819}](https://hackmd.io/_uploads/Hkx4C3PgQe.png)

standard ACL  範例1 (允許特定網路的主機 其他拒絕)
step 1：先定義封包比對條件

> access-list <編號> permit <ip 參數> <Wildcard Mask>

```
access-list 1 permit 172.16.0.0 0.0.255.255
```
step 2：必須將ACL套用/綁定在端口上，才可以生效執行

> int e <端口>
> ip access-group <編號> <in | out>

```
int e 0
  ip access-group 1 out
```
![{F8F1640B-8475-475B-A30A-6E5FB0DB572E}](https://hackmd.io/_uploads/H1KXyaDxmg.png)

standard ACL  範例2 (拒絕特定主機 其他允許)
    
step 1：先定義封包比對條件

> access-list <編號>  deny  <ip 參數>  <Wildcard Mask>
> access-list <編號> permit all

```
access-list 2 deny 172.16.4.13 0.0.0.0
access-list 2 permit all
```

step 2：必須將ACL套用/綁定在端口上，才可以生效執行

> int e <端口>
> ip access-group <編號> <in | out>

```
int e 0
  ip access-group 2 out
```

![{65FDDBE4-3851-4CE3-A15F-5F534A3FD220}](https://hackmd.io/_uploads/rkC_1pDlQx.png)

step 1：先定義封包比對條件

> access-list <編號>  deny  <ip 參數>  <Wildcard Mask>
> access-list <編號> permit all

```
access-list 2 deny 172.16.4.0 0.0.0.255
access-list 2 permit all
```

step 2：必須將ACL套用/綁定在端口上，才可以生效執行

> int e <端口>
> ip access-group <編號> <in | out>

```
int e 0
  ip access-group 3 out
```
![{0A8AC234-85E7-4DBD-8EB7-B26F2C8DB0F7}](https://hackmd.io/_uploads/B133VpwgQx.png)
    
**cisco防火牆通常以in的角度做撰寫
可以避免浪費CPU效能**
    
```
int e 1
  ip access-group 2 in
```

    
![{F928081C-9C66-4DCE-8356-95C779F80BFE}](https://hackmd.io/_uploads/SJY7epDxme.png)

封包未比對到會進入下一個比對條件
如果通通都沒有比對到 - - > deny all 
像是沒有else的好幾個if條件式，不滿足但無法執行其他動作，只能跳出條件式繼續執行下一行 
連續幾個 if 都不滿足進入條件
到最後會把封包擋掉( Implicit Deny ) 
### implicit deny (隱含拒絕) 看不見的最後一行
```
implicit deny
access-list 1 deny 0.0.0.0 255.255.255.255

0.0.0.0 255.255.255.255 = 所有封包 = all
所以可以縮寫成 access-list 1 deny all
```
# Extended ACl
access-list <編號> permit/deny <比對條件>
> <tcp/udp> <SA&WM> <DA&WM> eq <port>

無指定DA就設到any

==ip== any any
> 代表所有 tcp/udp port
    
![{238F3CE3-9F60-4DA1-A77D-06678BD4D7BD}](https://hackmd.io/_uploads/r1wE4pwxml.png)
    
![{0D778D3B-A7BB-4E4F-BF53-F2DB1F248B11}](https://hackmd.io/_uploads/rk19rpwgXl.png)

![{9630EB2A-956A-4312-8466-3DD0FBB244D7}](https://hackmd.io/_uploads/rJWnrTwl7g.png)

# 檢視 access list
`show access-lists`
![{7352E687-AB62-4A00-BD94-0EA6FB6BB01F}](https://hackmd.io/_uploads/r1Yjk0PlXe.png)
**1在此處為str 而非int**
![{464597B9-1481-4592-B4A9-E6204FFCD227}](https://hackmd.io/_uploads/SJ0VeRDxQe.png)
封包命中數(hit count)
![{3F937DD9-CF26-4A2C-80F0-0E9DB15C5682}](https://hackmd.io/_uploads/HJawl0vlmg.png)
    
ACL 行數越短越好
    
### 整理ACL要領：

1.邏輯：條件範圍由小到大
- 個別ip `172.16.4.13`
- 子網段 `172.16.4.0/24`
- 主網段 `172.16.0.0/16`
- any

2.在不影響邏輯條件下match數目越多的==排ACL越上面越好==
    
# Named IP ACL
![{7B862CF8-82BA-4DFF-81B4-E29B83596394}](https://hackmd.io/_uploads/ByApVCwx7l.png)

```
ip access-list standard/extended <name>
deny/permit <條件>
int e <>
ip aceess-group <name> out/in
```
![{5958B0EB-3397-400B-83D9-F6B806F98223}](https://hackmd.io/_uploads/S1z7BAwxXg.png)
當要比對特定主機時
`<ip address> 0.0.0.0 可寫成 host <ip address>`

# 課堂補充

wildcard-mask  萬用遮罩

在ACL(access control list )中不採用子網路遮罩 而是用wildcard-mask

以路由器（Router）本體當視角中心

security group
