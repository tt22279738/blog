---
title: OSPF
date: 2026-12-16
tags: [資安網路技術]
---

## OSPF 是什麼

OSPF（Open Shortest Path First）是 Link-State 類型的 IGP，屬於 classless 路由協定，支援 VLSM 和等成本負載平衡。

運作方式：

1. 用 **hello 封包**認識鄰居，建立 neighbor table（`show ip ospf neighbor`）。
2. 和鄰居交換 **LSA**（Link State Advertisement），每台 router 都有一份相同的拓撲資料庫 LSDB（`show ip ospf database`）。
3. 每台 router 以自己為根，用 **SPF 演算法**算出到各網段累計 cost 最小的路徑，放進路由表。

路由表中 OSPF 的路由顯示成 `O 10.1.2.0/24 [110/11] via ...`，110 是 AD，11 是累計 cost；跨 area 的路由顯示成 `O IA`。

| 優點 | 缺點 |
| --- | --- |
| 收斂快，拓撲一變動就立刻通告 | 比較吃 CPU 和記憶體 |
| 不容易產生路由迴圈 | 多 area 時網路設計要很嚴謹 |
| 比 Distance Vector 好除錯 | 參數調整多時設定會變複雜 |

## 建立鄰居的條件

```
must match  ： timer、Area ID、netmask
must be unique ： IP address、router ID
```

- 同一台 router 盡量不要有兩個不同的 process ID。
- 如果超過一個，用 `no router ospf <process-id>` 刪掉多的。

## 端口參數與 process 參數

OSPF 屬於端口參數，同一台 router 上的不同端口可以屬於不同 area。

| 類型 | 參數 |
| --- | --- |
| 端口參數 | area、hello-timer、dead-timer、cost／bandwidth |
| process 參數 | router ID |

## network 指令的三種寫法

用 wildcard-mask（萬用遮罩）指定要啟用 OSPF 的端口：

1. **主網段**：使用直連端口的主網段作為參數，比對前面 8 bits。
2. **子網段**：使用直連端口的子網段作為參數，比對前面 24 bits。
3. **IP 位址**：使用直連端口的 IP 位址作為參數，比對全部 32 bits。業界最常用。

> VLSM 考試常考。

新版的指令也可以直接在端口上啟動 OSPF：

```
interface Serial <端口>
    ip address <ip> <mask>
    ip ospf <process ID> <area ID>
```

## OSPF 網路分層

單一區域的問題：

- LSDB 會太長。
- SPF 演算法很吃 CPU，超過 50 台 router 時 SPF 會算得很慢。

所以 OSPF 可以分成兩層：

- **第一層**：Area 0，又稱 backbone area。
- **第二層**：其他 Area，一定要透過 ABR（Area Border Router）和 Area 0 實體相連。

## Router ID

router ID 是這台 router 在 SPF 演算法中的代號。選擇順序：

1. **手動指定**（`router-id`）
2. **loopback 端口**：有 loopback 端口時以它優先，遮罩一定是 `255.255.255.255`。
3. **實體端口**：IP 較大者優先，例如 `192.168.123.5` 比 `192.168.123.1` 大。

注意事項：

- 實體端口 down 時，router ID 可能改變，改由次大的 IP 擔任。
- 如果在 OSPF 已經啟動後才設定 loopback，必須重啟 process 才會生效：`clear ip ospf process`。
- 手動指定時可以用 `.0` 和 `.255`，因為手動設定的只是代號。
- loopback 不行，因為這時是在設定真正的 IP 位址：`.0` 是網段、`.255` 是廣播。
- loopback 的設定方式和 router ID 一樣。
- 設定 loopback 當 router ID 時，記得也把它宣告進 OSPF，其他 router 才 ping 得到這個 router ID。

查看 OSPF process：`show ip ospf database`、`show ip ospf`

## passive-interface

接 PC 的端口（例如 fa0/0）不需要送 hello，可以設成 passive：網段照樣宣告，但不會在那個端口找鄰居。

```
router ospf 1
  passive-interface fa0/0
```

要一次取消很多端口時，可以先全部設成 passive，再把需要的端口打開：

```
router ospf 1
  passive-interface default
  no passive-interface s0/0/0
  no passive-interface s0/0/1
```

## OSPF 成本（cost）

傳統公式：

```
cost = 10^8 / 端口頻寬
```

- 乙太端口：`10^8 / 100Mbps = 1`
- 序列端口預設為 T1（1.544M）：`10^8 / T1 = 64（或 65）`

問題：頻寬大於 100M（例如 1G）時，算出來的 cost 也都是 1，無法分辨快慢。

解決辦法是改用參考頻寬：

```
cost = 參考頻寬 / 端口頻寬
auto-cost reference-bandwidth 10000    ! 以 10000 Mbps 為參考頻寬
```

## 端口設定

clock rate 和 bandwidth 的差別：

- `clock rate`：定義實際速度，單位 bps，只在 DCE 端口設定。
- `bandwidth`：只用來計算 OSPF 成本，單位 kbps，兩端的端口都要設定。

序列端口範例（R2 s0/0/1）：

```
int s 0/0/1
  clock rate 128000
  bandwidth 128
  ip address 192.168.123.9 255.255.255.252
  no shutdown
```

乙太端口（fa0/0）只需要設定：

```
ip address xxx.xxx.xxx.xxx ooo.ooo.ooo.ooo
no shutdown
```

所有端口都要配 IP 位址，可以用 `show ip int brief` 檢查。

## 檢查指令

設定 OSPF 時可以先設好端口，再檢查鄰居關係：

```
show ip ospf int brief
show ip ospf neighbor
show ip route
show ip ospf int <端口>
show ip protocol        ! 可以顯示 OSPF process 參數
```

修改 hello／dead timer：

```
ip ospf hello-interval <秒數>
ip ospf dead-interval <秒數>
```

鄰居建不起來時，可以用 `debug ip ospf adj` 看原因，例如 `mismatch area ID`。

## 多區域 OSPF 實作

三台 router，R1–R2、R1–R3、R2–R3 之間的 serial 線路都在 Area 0；R2 的 LAN 在 Area 2，R3 的 LAN 在 Area 3。三種宣告方式各用一台：

**R1：用 network 指令，並用 passive-interface default**

```
interface Loopback0
  ip address 192.168.99.1 255.255.255.255

router ospf 1
  router-id 192.168.99.1
  passive-interface default
  no passive-interface s0/0/0
  no passive-interface s0/0/1
  network 192.168.123.0 0.0.0.3 area 0
  network 192.168.123.4 0.0.0.3 area 0
  network 192.168.99.1 0.0.0.0 area 0          ! loopback 也要宣告
```

**R2：用端口 IP 加 0.0.0.0 精準宣告（業界最常用）**

```
interface Loopback0
  ip address 192.168.99.2 255.255.255.255

router ospf 2
  router-id 192.168.99.2
  passive-interface fa0/0
  network 192.168.123.2 0.0.0.0 area 0         ! s0/0/0
  network 192.168.123.9 0.0.0.0 area 0         ! s0/0/1
  network 172.16.100.254 0.0.0.0 area 2        ! fa0/0
  network 192.168.99.2 0.0.0.0 area 2          ! lo0
```

**R3：新版指令，直接在端口上啟動**

```
router ospf 3
  router-id 192.168.99.3
  passive-interface fa0/0

interface Loopback0
  ip address 192.168.99.3 255.255.255.255
  ip ospf 3 area 3

interface s0/0/0
  ip ospf 3 area 0

interface s0/0/1
  ip ospf 3 area 0

interface fa0/0
  ip address 10.3.1.254 255.255.255.0
  ip ospf 3 area 3
```

- 三台 router 的 process ID 不同（1、2、3）也可以建立鄰居，因為 process ID 只在本機有意義。
- R2、R3 同時有 Area 0 和其他 area 的端口，所以是 ABR。

設定完依序檢查：

1. `show ip int brief`
2. `show ip ospf neighbor`
3. `show ip ospf database`
4. `show ip route ospf`
5. `show ip protocols`
6. `show ip ospf interface`
