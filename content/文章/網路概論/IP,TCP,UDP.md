---
title: 'IP,TCP,UDP'
date: 2026-12-16
tags: [網路概論]

---

# <center>IP,TCP,UDP</center>

## 什麼是 IP ( Internet Protocol )

**一種 OSI Layer3 ( Network Layer ) 的協定**

**是==目前==當今網際網路的基礎**

**常見搭配不同協定一起運作，達到特定目的與作用 ping、UDP、TCP…**

## IP 的特性

#### 無連接性

- 封包準備好，直接送給路由器 ( Router )
- 傳送前：不需要溝通、預定、偵測…

#### 盡量傳送 ( Best-effort delivery )，但==不可靠 ( Unreliable )==

- 封包可能會遺失 ( 丟棄、損毀 )
- 容易被延遲傳送 ( 路由器繁忙、負擔重 )
- 先傳可能後到 ( Out of Order ) ( 傳送路徑不同 )

#### 傳送端與接收端都要有識別方法 ( 定位 )

- IP 位置 ( IP Address )

#### 是一個非常容易擴充的網路

## IP 的表頭 ( Internetworking Protocol header )

### ToS ( Type of Sevice ) / DS ( Differentiated Services )

#### 早期ToS

- PRECEDENCE (優先級，3 bits)：設定網路流量的優先順序，從 000 (Routine) 到 111 (Network Control)，數值越大優先級越高

- D (Delay，1 bit)：延遲設定。0 代表正常 (Normal)，1 代表低延遲 (Low)

- T (Throughput，1 bit)：吞吐量設定。0 代表正常 (Normal)，1 代表高吞吐量 (High)

- R (Reliability，1 bit)：可靠度設定。0 代表正常 (Normal)，1 代表高可靠度 (High)

#### 現代DS

- DSCP (Differentiated Services CodePoint，6 bits)：取代了舊的 Precedence 和部分選項，提供多達 64 種的封包優先權與轉發策略分類

### Flags, Fragment Offset

#### Flags 分割控制

![image](https://hackmd.io/_uploads/BJTzpWA6fg.png)

- Bit 0 (Reserved)：保留位元，目前固定為 0
- Bit 1 (DF - Don't Fragment)

    >==0== ( May Fragment )：允許路由器在必要時對此封包進行切割。
    >
    >==1== ( Don't Fragment )：禁止切割。如果封包大小超過網路的 MTU (最大傳輸單元) 且設定了 DF=1，路由器會丟棄該封包並回傳錯誤訊息。

- Bit 2 (MF - More Fragments)

    >==1== (More Fragments)：表示這個封包只是一個片段，後面還有其他屬於同一份資料的分片。
    >
    >==0== (Last Fragment)：表示這是最後一個分片，或者該封包根本沒有被切割。

#### Fragment Offset (分片偏移)

**佔用 13 個 bits，用來指示被切割的小片段，原本在完整資料中的相對位置。**
**計算：分片偏移位置是以 8 Bytes 為一個單位來計算的。公式為：位置起始 ÷ 8。**

> EX:
> 
> 2,200 bytes 的資料切割成 3 個封包
> 
> - 第 1 個封包 (前 1,000 bytes)：
        ▫︎ MF = 1 (後面還有分片)
        ▫︎ Fragment Offset = 0000000000000 (值為 0，從起點 0 開始)。
>
> - 第 2 個封包 (中間 1,000 bytes)
        ▫︎ MF = 1 (後面還有分片)
        ▫︎ Fragment Offset = 0000001111101 (值為 125，因為前一個封包帶了 1000             bytes 資料，1000 ÷ 8 = 125)
>
>- 第 3 個封包 (==最後== 200 bytes)
        ▫︎ ==MF = 0== (這是最後一個分片)。
        ▫︎ Fragment Offset = 0000011111010 (值為 250，因為前面兩個封包共帶了               2000 bytes資料，2000 ÷ 8 = 250)。

## IP 位址的 "舊分類"

**ARPANET 管理機制**
- 依照規模分配 "位址區塊"
- 大型網路 ( 大學院校、研究機構 )：分配較大的位址區塊
  小型網路 ( 實驗室或、一般公司 )：分配較小的位址區塊
- 把 IP 拆成兩部分
    > 網路編號 ( Network Number ) + 主機編號 ( Host Number )

**IP Address = Network ID + Host ID**
> Network ID = 所屬哪一個網路 
> Host ID = 網路中的那一個裝置或設備

### Class：分類

#### Class A
-  第一個數字落在 0 ~ 127 之間（網段範圍：0.0.0.0 - 127.255.255.255）
-  二進位：開頭固定為 ==0==
-  8 bits 是 Network ID，後 24 bits 是 Host ID。佔了IP總數的 1/2
#### Class B
- 第一個數字落在 128 ~ 191 之間（網段範圍：128.0.0.0 - 191.255.255.255）。
-  二進位：開頭固定為 ==10==。
-  前 16 bits 是 Network ID，後 16 bits 是 Host ID。佔了IP總數的 1/4
#### Class C
- 第一個數字落在 192 ~ 223 之間（網段範圍：192.0.0.0 - 223.255.255.255）。
- 二進位特徵：開頭固定為 ==110==。
- 前 24 bits 是 Network ID，後 8 bits 是 Host ID。佔了IP總數的 1/8

## IP 位址的 "新分群"
**用 IP/==前綴 ( Prefix )== 長度 表示網段大小**

**Classless，一個參考分割子網路 ( 1985, RFC 950, ==網路遮罩== ) 的新概念打破以往 IP 分類 ( Class A、B、C… ) 的限制，有更細緻的++分群++**

**暫時解決 IP 位址利用率與路由表膨脹問題**
- Classless 可以做 4 件事情
    - 表示網段 ( Network Representation )
    - 分割子網路 ( Subnetting )
    - 可變長度子網路 ( VLSM, Variable Length Subnet Mask )
    - 路由聚集 / 超網 ( Route Aggregation / Supernetting )

## 私有 IP 位址
**於內部的私有網路**

**三個 ==專用網路== 網段:**
- 10.0.0.0/8 ( 大量IP )
- 172.16.0.0/12 ( 中量IP )
- 192.168.0.0/16 ( 小量IP ) 

**IP 位址通常++手動設定++或由內部++DHCP++伺服器分配**

## IP 位址的取得

**由++網際網路名稱與號碼指配機構++所管理與分配**
- 由  IANA ( Internet Assigned Numbers Authority ) 部門負責 IP Address 分配

**授權五大區域網際網路註冊機構代為管理與分配**
- 授權單位統稱為 RIRs

    > 歐洲 IP 網路資源協調中心 ( 1992 )
    > 亞太網路資訊中心 ( 1993 )
    > 美洲網際網路號碼註冊管理機構 ( 1997 )
    > 拉丁美洲及加勒比網際網路地址註冊機構 ( 1999 )
    > 非洲網路資訊中心 ( 2004 )
    
- RIRs 再把 IP Address 分配給負責區域中的 ISP、大型公司…
- ISP 的普通客戶可能僅能取得 "一個" IP Address

## IP 位址的特殊用途位址

**IPv4 特殊用途地址 ( 為 RFC 1918 的補充說明 )，不能分配給使用者使用**
-  0.0.0.0/8：用於傳送到本機 ( 目的無效、未知、不可用 )
-  127.0.0.0/8：回環地址、迴路地址 ( Loopback Address ) ( 本機連線用 )
    > 例如常見的 127.0.0.1
-  ==169.254.0.0/16==：鏈路本地位址微軟自建的 "自動專用 IP 定址 ( APIPA )" 標準
Client 端無法取得 DHCP 時的臨時網段
- 192.0.2.0/24：網路測試用途
- 224.0.0.0/4：多播 ( 群播、組播 ) 用途
- 240.0.0.0/4：保留

## Ping

**Ping 通常以指令形式操作 → 發送封包**
- 封包格式為 ==ICMP==，需要封裝 IP 來傳送
- 兩個主要用法：詢問與要求、問題的回送
> ICMP (網際網路控制訊息協定) 是網路層 (Network Layer) 的核心協定之一，常與 IP 協定緊密搭配。
> 當 IP 標頭的 Protocol 欄位值為 1 時，就代表這個封包攜帶的是 ICMP 訊息。

## ICMP header

![image](https://hackmd.io/_uploads/B1CfeCA6Gx.png)

- Type (8 bits)：用來標示ICMP 訊息的主要分類。
    > 8 代表 Echo Request (Ping 請求)
    > 0 代表 Echo Reply (Ping 回應)
    > 3 代表 Destination Unreachable (目標不可達)。
- Code (8 bits)：提供該 Type 之下的進一步細部分類。
    > 當 Type = 3  ( 目標不可達 ) 時 
    > Code 0 代表 網路不可達 (Network Unreachable)
    > Code 3 代表 Port 不可達 (Port Unreachable)
- Checksum (16 bits)：用於檢查整個 ICMP 訊息在傳輸過程中是否有發生位元錯誤或損壞。
- Identifier (16 bits) 與 Sequence Number (16 bits)：主要應用於 Echo Request / Echo Reply 中。 
Identifier 通常帶入發出請求的Process ID，讓發送端知道這個回應是屬於哪個程式的。
Sequence Number用來匹配封包的==順序==，確保每一次的 Ping 請求都能與回傳的 Reply 正確對應，不會發生錯亂。

## Ping的功能

#### 常用的++詢問與要求++：傳送者 → 接收者
- ==要求對方回應，Type 08, Code 0 ( Request )== 
- 要求時間戳記，Type 13, Code 0 ( Timestamp Request )

#### 常見的++問題的回送++：接收者 → 傳送者
- ==接收者回覆對方要求，Type 00, Code 0 ( Response )==
- 接收者回覆時間戳記，Type 14, Code 0 ( Timestamp Response )
- 目的地主機無法抵達，Type 03, Code 1 ( Destination host unreachable ) 
- 目的地協定無法抵達，Type 03, Code 3 ( Destination port unreachable ) 
- TTL 逾時，停止傳送，Type 11, Code 0 ( TTL expired in transit ) 
- 封包重新導向到主機，Type 05, Code 1 ( Redirect Datagram for the Host ) 


## UDP ( User Datagram Protocol )
**IP 只能提供封包 "主機到主機 ( host to host )" 的傳輸**
**需求：不可靠的網路，提供不可靠的傳輸**

#### UDP 的表頭 ( User Datagram Protocol header )
![image](https://hackmd.io/_uploads/SJ6UjC06Mg.png)
- Source Port (16 bits)：代表發送端應用程式所使用的 Port 號碼。如果發送端不需要接收端回覆，這個欄位可以設定為全 0。
- Destination Port (16 bits)：代表接收端應用程式正在監聽的 Port 號碼。這是將資料正確送達目標應用程式（例如 ==DNS 通常是 Port 53==）的關鍵。

#### UDP 的功能
- 錯誤偵測：使用 Checksum，接收端 發現錯誤 → 丟棄封包
- 即時性
    - 無預先連接機制 ( 想傳就傳 )
    - 反應快，沒有過多檢查機制
- 適合場景 : 
即時性的應用：網路電話、串流影音、線上遊戲
- 小資料的傳輸：DHCP、DNS、SNMP、NTP

## DHCP
**動態主機設定協定：DHCP ( Dynamic Host Configuration Protocol )**
**目前在區域網路中使用最頻繁的機制**
- Server 使用 UDP 68 Port
- Client 使用 UDP 67 Port
- 全自動化 IP 設定
使用者不用知道如何設定網路

## 網域名稱系統：DNS ( Domain Name System )

**目前大多都依賴這個服務來連線**
- Server 使用 UDP 53 Port
- Client  使用 UDP Random Port ( 1024↑)

## TCP ( Transmission Control Protocol )
**需求：不可靠的網路，提供可靠的傳輸**

#### TCP header
![image](https://hackmd.io/_uploads/ByQpNyJRMg.png)


| 欄位名稱 | 大小  | 說明 |
|:--:|:--:|:--:|
| Source Port| 16 bits |發送端應用程式所使用的 Port 號碼。 |
|Destination Port|16 bits|接收端應用程式正在監聽的 Port 號碼。|
|Sequence Number|32 bits|用來排序封包順序|
|Acknowledgment Number|32 bits|告訴對方：「我已經成功收到序號 X 之前的資料，現在我期望你傳送序號 X 接下來的資料給我」。為實現可靠傳輸的關鍵。|
|Control Flags (控制旗標)|6 bits|含 URG, ACK, PSH, RST, SYN, FIN 六個重要的狀態位元|
|Checksum|16 bits|檢查 TCP 表頭與資料在傳輸過程中是否有發生損毀。與 UDP 不同，TCP 的 Checksum 是強制的。|

#### Control Flags (控制旗標)
- SYN：用來發起一個新的連線（三方交握的第一步與第二步）。
- ACK：確認收到對方的封包。除了最初的 SYN 封包外，之後的所有封包 ACK 都會是 ==1==。
- FIN：用來正常關閉連線，表示發送端已經沒有資料要傳了 (四次揮手)。
- RST：用來強制中斷連線。通常發生在連線異常、收到不認識的封包，或是連接被防火牆阻擋時。
- PSH：通知接收端，收到這個封包後請立刻將緩衝區的資料交給應用程式處理，不要再等了。
- URG：表示封包內有緊急資料，需優先處理（現今較少使用）。 

#### 連線導向 ( Connection oriented )
**俗稱 "建立連線"**
**確認、重傳、資料排序、傳輸控制…**
#### 封包 確認 ( Acknowledgment ) 機制
**接收端，封包收到且內容無誤、順序正確
接收端 發送 ACK ( TCP.flags.==ACK=1== ) 封包**

#### 重送 ( 重傳，Retransmission ) 機制
**因等待時間內沒有收到 接收端的 ACK 封包**
**發送端一連串重傳還是等不到 ACK 封包→發送端發起 斷線 ( TCP.flags.==FIN===1 或 TCP.flags.==RST===1 )**

### 連線的起始：三次交握 ( Three-way Handshake )
![image](https://hackmd.io/_uploads/B1AMZeyAzg.png)


#### 第一次交握 (Initiator $\rightarrow$ Receiver)
- 發起者送出一個帶有 SYN 旗標的封包，請求建立連線。
- 同時夾帶了發起者自己隨機產生的Sequence Number(SEQ) = i

#### 第二次交握 (Receiver $\rightarrow$ Initiator)
- 動作：接收者收到請求後，回傳一個同時帶有 SYN 與 ACK 旗標的封包。
- 確認號碼 (ACK)：數值設定為 i+1，代表「我已經收到你發的SEQ = i，接下來請從 i+1 開始傳」。
- 接收者也產生了自己的初始序號，SEQ = r ，同步給對方

#### 第三次交握 (Initiator $\rightarrow$ Receiver)
- 動作：發起者發出最後一個帶有 ACK 旗標的確認封包。
- SEQ：因為已經推進了，所以自己這次的發送序號是 i+1
- 確認號碼 (ACK)：數值設定為 r+1，代表「我收到你的序號 r 了」。

#### 常見服務

- 電子郵件 ( e-Mail )
- HTTP 
    **目前在網路中對多人使用的機制**
    - Server 使用 TCP ==80== Port
    - Client  使用 TCP ==Random Port ( 1024↑)==




