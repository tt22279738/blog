---
title: OSPF（原始筆記）
date: 2026-12-16
tags: [資安網路技術]
---

## 基本規則

```
must match ： timer 、 Area ID 、 netmask
must be unique ： ip address 、 router ID
```

盡量不要讓同一台router有兩個不同的process ID
if &gt; 1
no router ospf &lt;process-id&gt;

OSPF 是屬於端口參數
router 上的端口可以屬於不同 area

端口參數      ：area，hello-timer，dead-timer，cost/bandwidth
process參數：router ID

方法 I：使用直連端口的主網段作為參數－比對前面的8 bit
方法 II：使用直連端口的子網段作為參數－比對前面的24 bit
方法 III：使用直連端口的IP位址作為參數－比對全部的32 bits，業界最常用

VLSM 考試常考

## OSPF 網路分層

LSDB會太長
SPF 演算法很吃CPU
超過50台SPF會算很慢

OSPF 網路分層
`OSPF可以分兩層`

```
第一層OSPF網路--稱為Area 0(又稱backbone area)
第二層Area一定要使用ABR( Area Border Router )和Area 0 實體相連
```

新版的指令是直接在指定端口上啟動OSPF

```
interface Serial <端口>
    ip address <ip> <Wildcard Mask>
    ip  ospf  <process ID>  <area ID>
```

## Router ID

192.168.123.5 會比 192.168.123.1大

router ID 是這台router在SPF演算法中的代號

if 端口down 會導致router ID改變 以次大的為優先

如果存在lookback端口，以lookback端口優先
遮罩必為 255.255.255.255

一：實體端口IP大者優先
二：lookback優先
三：手動指定

如果在OSPF啟動時設定lookback
必須重啟process 才會生效
` clear ip ospf process `

看ospf process
`show ip ospf database / show ip ospf`

手動設定(router-id )

手動時可以設置.0跟.255，因手動設定的只是代號

但lookback時不行，因為此時是設置IP位址
.0是網段
.255是廣播

適合要指定取消多個端口的時候

lookback設定跟router ID一樣

## OSPF 成本

OSPF 傳統成本公式
10^8 / 端口頻寬

乙太端口：`10^8 / 100Mbps = 1`

預設：`10^8 / T1 =64(or 65)`

T1=1.544M

if bandwigth &gt;100M  (EX：1G)
cost = 1
公式會有問題

解決辦法：

現在的公式：

參考頻寬 /  端口頻寬
`auto-cost reference-bandwidth 10000` `以10000(M/sec)為參考頻寬`

```
int s0/0/0
   clock rate 128000 (單位：bps，clock rate指令只在DCE端口出現)
   bandwigth 128 (單位：kbps，bandwidth指令必須在兩個端口都設定)
```

clock rate 定義實際速度
bandwidth 只是設定端口頻寬來計算OSPF成本

## 端口設定

端口設定 (以R2 s 0/0/1為例)

```
int s 0/0/1
  clock rate 128000
  bandwidth 128
  ip address 192.168.123.9 255.255.255.252
  no shutdown
```

乙太端口 fa0/0 只需要設

```
ip address xxx.xxx.xxx.xxx ooo.ooo.ooo.ooo
no shutdown
```

所有端口都需要配IP位址
`show ip int brief`

## 檢查指令

設定ospf時可以先設定端口 ， 檢查鄰居關係

```
show ip ospf int brief
show ip ospf neighbor
show ip route
```

```
show ip ospf int <端口>
show ip protocol (可以顯示ospf process參數)
```

改hello/dead timer

```
ip ospf hello-interval <time>
ip ospf dead-interval <time>
```
