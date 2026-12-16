---
title: IOS 基本操作
date: 2026-12-16
tags: [資安網路技術]
---

## 模式

Cisco 設備開機後，如果沒有設定檔會問要不要進 Setup Mode，回答 `no` 就會進到命令列。

| 模式 | 提示字元 | 能做什麼 |
| --- | --- | --- |
| User EXEC | `Router>` | 只能做有限的查看（privilege level 1） |
| Privileged EXEC | `Router#` | 詳細查看、除錯，也是進入設定模式的前提（privilege level 15） |
| Global Configuration | `Router(config)#` | 全域設定 |
| 子模式 | `(config-if)#`、`(config-subif)#`、`(config-line)#`、`(config-router)#` | 端口、子端口、line、路由協定的設定 |

```
Router> enable              ! 進入 Privileged 模式
Router# configure terminal  ! 進入 Global Configuration 模式
Router(config)# exit        ! 回上一層；Ctrl-Z 或 end 直接回到 Privileged 模式
Router# disable             ! 回到 User 模式
```

> `show` 指令要在 Privileged 模式下執行，在 `(config)#` 底下打會出現 `% Invalid input detected`。

## 輸入小技巧

- `?`：列出目前可以用的指令或下一個參數，例如 `clock ?`、`cl?`。
- Tab：自動補完指令。
- `Ctrl-P`／上鍵：上一個指令；`Ctrl-N`／下鍵：下一個指令。
- `show history`：看輸入過的指令。

常見錯誤訊息：

- `% Unknown command`：打錯字，IOS 會把它當成主機名稱去查。
- `% Incomplete command.`：參數還沒打完。
- `% Invalid input detected at '^' marker`：`^` 指的位置有錯。
- `% Ambiguous command`：縮寫太短，有好幾個指令符合。

## 基本設定

```
Router(config)# hostname R1                  ! 設定設備名稱

R1(config)# line console 0                   ! console 密碼
R1(config-line)# password cisco
R1(config-line)# login

R1(config)# line vty 0 4                     ! telnet（vty）密碼
R1(config-line)# password cisco
R1(config-line)# login

R1(config)# enable secret ccna               ! 進 Privileged 模式的密碼（MD5 加密）
R1(config)# service password-encryption      ! 把設定檔裡的明碼密碼加密（type 7）
```

- `enable secret` 和 `enable password` 同時存在時，以 `enable secret` 為準。
- 用 telnet 連進來並修改設定，需要 **vty 密碼**和 **enable secret** 兩組密碼（CCNA 考題）。

實用設定：

```
R1(config)# line console 0
R1(config-line)# exec-timeout 0 0            ! console 不會自動登出
R1(config-line)# logging synchronous         ! 系統訊息不會打斷正在輸入的指令
R1(config)# no ip domain-lookup              ! 打錯字時不會卡住去查 DNS
```

## running-config 與 startup-config

| | 存放位置 | 查看 |
| --- | --- | --- |
| running-config | RAM（目前生效，斷電就不見） | `show running-config` |
| startup-config | NVRAM（開機時載入） | `show startup-config` |

```
R1# copy running-config startup-config       ! 存檔（舊版指令：write memory）
R1# erase startup-config                     ! 清除設定，再 reload 就回到出廠狀態
```

Switch 清除設定時，還要把 VLAN 資料庫刪掉：`delete flash:vlan.dat`。

## 端口

端口的寫法依機型而不同：

- `type port`：例如 `int s0`、`int e0`
- `type slot/port`：例如 `int fa0/0`、`int s0/1`
- `type slot/hwic/port`：例如 `int s0/0/1`（ISR 1800/2800/1900/2900 系列）

```
R1(config)# interface fa0/0
R1(config-if)# no shutdown                   ! 啟用端口（router 端口預設是關的）
R1(config-if)# shutdown                      ! 關閉端口
```

查看端口狀態：`show ip interface brief`、`show interfaces <端口>`

| Status／Protocol | 意思 |
| --- | --- |
| up／up | 正常運作 |
| up／down | 連線問題（例如 keepalive、DCE 沒設 clock rate） |
| down／down | 端口問題（例如線沒接好） |
| administratively down／down | 被 `shutdown` 關掉 |

## Serial 線路（DCE／DTE）

兩台 router 用 serial 線背對背連接時，接 DCE 那一端要提供 clock：

```
R2(config)# interface s0/0/0
R2(config-if)# clock rate 128000             ! 只有 DCE 端需要，單位 bps
R2(config-if)# bandwidth 128                 ! 兩端都要設，單位 kbps，用來算 OSPF cost
R2(config-if)# no shutdown
```

用 `show controllers serial 0/0/0` 可以看這一端是 DCE 還是 DTE。

## CDP（Cisco Discovery Protocol）

CDP 是 Cisco 專屬的第二層協定，可以看到直接相連的 Cisco 設備資訊（名稱、IP、端口、平台、能力）。

```
show cdp neighbors              ! 鄰居清單
show cdp neighbors detail       ! 包含鄰居的 IP（= show cdp entry *）
cdp run／no cdp run             ! 全域開關
cdp enable                      ! 端口開關
```

## Telnet 與連線測試

```
R1# telnet 10.2.2.2             ! 遠端登入
Ctrl-Shift-6 再按 x             ! 暫停目前的 telnet，回到本機
R1# show sessions               ! 我連出去的連線
R1# resume 1                    ! 回到第 1 個連線
R1# disconnect                  ! 關掉我開的連線
R1# show users                  ! 別人連進來的連線
R1# clear line 11               ! 踢掉連進來的連線

R1# ping 10.1.1.10              ! 測試連通
R1# traceroute 10.1.1.10        ! 看經過的路徑
```

## 開機流程與記憶體

1. POST 自我檢測
2. 載入 bootstrap
3. 找到並載入 IOS（通常在 Flash）
4. 找到並載入設定檔（NVRAM 的 startup-config；沒有就進 Setup Mode）

| 記憶體 | 放什麼 |
| --- | --- |
| ROM | POST、bootstrap、ROM monitor |
| Flash | IOS 映像檔（`show flash`） |
| NVRAM | startup-config |
| RAM | running-config、正在執行的 IOS |

- `show version`：看 IOS 版本、記憶體和 configuration register（預設 `0x2102`）。
- 忘記密碼時，可以在 ROM monitor 把 configuration register 改成 `0x2142`，讓開機時跳過 startup-config，改完密碼再改回 `0x2102`。
