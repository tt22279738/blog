---
title: OSI
date: 2026-12-16
tags: [網路概論]

---

# <center>OSI</center>

## 協定與協定資料單元
### 協定 ( Protocol )
- 定義如何發送與接收資料
- 常見的網路協定如：
    - IP ( Internet Protocol 
    - TCP ( Transmission Control Protocol )
    - UDP ( User Datagram Protocol )
    - HTTP ( Hypertext Transfer Protocol )
    - FTP ( File Transfer Protocol )
### 協定資料單元 ( PDU, Protocol Data Unit )
- OSI 每層的資料封裝都有定義名稱
- 有時都概稱為  " 封包 " 

## OSI 網路模型
#### 一個理想化的抽象網路架構
#### 開放、通用、標準化
![image](https://hackmd.io/_uploads/r18WWb6Tze.png)

## Layer 7 應用層 ( Application Layer )
#### 就是==應用程式==，一個互動方式
**透過指令、圖形化程序、背景常駐程序、API向L6傳遞或接收資料**

**通常於專屬軟體中實現： 伺服器軟體、共同的==協定==、客戶端軟體**
> 協定( Protocol ) : 網頁HTTP、域名解析DNS、檔案傳輸FTP

## Layer 6 表現層 ( Presentation Layer )
#### 負責資料的呈現方式
**將上一層的資料 ( 7. Application Layer, Data )，處理為++資料 ( Data )++**

**將資料轉換成對方能了解的==格式==**
>格式轉換 ( 字元集 )、編碼/解碼 ( 多媒體 )、資料加/解密 ( 編碼 ) 、壓縮與解壓縮

**問題 :**
- 需確保對方能解讀並處理傳來的資料
- 解讀可能會影響系統效率：通常是作業系統在處理

## Layer 5 會議層 ( Session Layer )
**管理不同主機的==程序之間的對談==**
**將上一層的資料 ( 6. Presentation Layer, Data )，封裝為++資料 ( Data )++**
**管理程序的會話 ( Session，連線 )：建立、維持 、終止**
**問題 :**
- 對話控制 ( Dialogue Control )
- 建立 同步與檢查點 ( Synchronization & Checkpointing )
- 會話生命週期管理 ( Session Lifecycle )

## Layer 4 傳輸層 ( Transport Layer )
**確保不同主機的==程序之間的傳送==**
**將上一層的資料 ( 5. Session Layer, Data )，封裝為++區段 ( Segment )++**
**只管如何把資料完整、可靠的傳到++對方的程序++**
#### 對應的協定 
- 可靠服務：TCP ( Transmission Control Protocol )
- 不可靠服務：UDP ( User Datagram Protocol )

## Layer 3 網路層 ( Network Layer ) 

**將上一層的區段 ( 4.Transport Layer, Segment )，分封為++封包 ( Packet )++**

**決定傳送哪個目標 ==( IP Address )==、決定傳送路徑 ( 路由選擇、封包轉送 )**
#### 問題
- 如何知道對方IP Address
- Routing ：路線怎麼選
- 分割和重組：不同的網路能接收的封包大小不一樣
- **網路不可靠**
### 設備及協定
- 路由器 ( Router )、閘道器 ( Gateway )、防火牆 ( Firewall, Layer3 )
- IPX、AppleTalk、==IPv4、IPv6==

#### 路由協定 ( Routing Protocols )
- 路由協定 = 路由算法、路由表交換方式
- RIP:以 "跳數 ( Hop，向量距離 )" 作為抵達的度量，每 30 秒廣播給鄰近路由器…
- OSPF ( Open ==Shortest== Path First ):最短路徑優先

#### 路由器的 路由表 ( Routing Tables )
**與傳送效率有直接關係**

#### 電腦的 路由表
- 用於區域網路中，對外傳送資料時提供的**目標位址**
- 透過人工設定，或是 DHCP Server 告知
- 普通電腦通常只有一個路由去向，又稱 =="閘道器 ( Gateway )"==

### 路由種類
- 靜態路由 ( Static Routing )
    - 固定路由，通常由管理者手動設定 ( 修改 )
- 動態路由 ( Dynamic Routing )
- 預設路由 ( Default Routing )
    - 常被稱為 Default Gateway

## Layer 2 資料連結層 ( Data Link Layer ) 
**定義資料應該傳送給哪個節點**
**將上一層的封包 ( 3.Network Layer, Packet )，封裝為++訊框 ( frame )++**
**將訊框傳送到==直接相連==的節點**
**決定傳送哪個目標 ( MAC Address )、傳輸前的同步、資料偵錯 ( CRC、奇偶檢驗 )**

#### 問題:
- 纜線 ( 線路 ) 只有一條，同一時間只能有一個節點傳輸
> 何時傳送：偵測線路閒置與否…
> 碰撞問題：同時、時間差傳輸，最終都是無效傳輸…
> 錯誤偵測、流量控制…
- 如何知道對方位址： ==MAC  Address==


### 設備及協定
- 網路卡 ( NIC )、交換器 ( Ethernet, Switch )、橋接器
- ==Frame== ( Ethernet, IEEE 802.3 )、VLAN
- ==ARP== ( Address Resolution Protocol )

### 如何避免碰撞
- **CSMA 載波檢測多重存取 : 確認線路閒置無人使用才傳輸**
- **CSMA/CD 載波檢測多重存取 / 碰撞偵測 : 傳輸過程持續監聽，有碰撞立即停止**
- **CSMA/CA  載波檢測多重存取 / 碰撞避免 : 無線網路，預約網路的使用**
- **選對架構與設備 : 交換器、橋接器**

## Layer 1 實體層 ( Physical Layer )

**將上一層的訊框 ( 2.Data Link Layer, frame )，編碼為位元串 ( bit stream )**

#### 對應設備與使用的傳輸介質
- 集線器、中繼器 
- 同軸電纜 、雙絞線 、光纖

### 網路拓樸

**指各種設備如何連接所形成的網路**

#### 匯流排拓樸 ( Bus Topology )

- 所有節點接於==一條纜線==上
- 節點間存在競爭關係
- 碰撞容易、傳輸效率不好
- 單一節點故障會造成全體網路失效

![image](https://hackmd.io/_uploads/BJCAYzaTMg.png)

#### 星狀拓樸 ( Star Topology )
- 所有節點連接到一台中心節點上
- 所有傳輸都需要中心節點轉送
- 中心節點負擔大 → 故障，網路即失效
- 經典範例：區域網路 ( LAN )

![image](https://hackmd.io/_uploads/SkhLnM6aMg.png)


#### 環狀拓樸 ( Ring Topology )
- 所有節點都在同一個 "環形迴路" 的纜線上
- 節點地位平等、不用競爭，無碰撞
- 封包會以固定方向傳輸到下一個主機，每個節點都可對封包偵錯、除錯，以 "位址" 決定是否接收封包
- 單一節點故障，網路即失效

![image](https://hackmd.io/_uploads/Hygr3zppfx.png)


#### 網狀拓樸 ( Mesh Topology )
- 網路的冗餘度高、容錯力強
- 節點或線路故障，依然正常或可傳輸
- 路徑多樣、動態路徑、最佳路徑，每個節點可以直接或間接通訊，傳輸的延遲看路徑的選擇
- 經典範例：網際網路 ( Internet )



## OSI 網路模型的總結
**使用線上視訊會議 ( 例如：Teams、Zoom、Webex、Meet… )**
>7.應用層：使用者的功能、界面和操作邏輯控制…
 6.表示層：負責聲音、影像、資料的編碼、解碼、格式==轉換==…
 5.會話層：管理會話 ( 連線 ) 的建立、維護和終止，確保穩定、有效管理…
 4.傳輸層：使用 ==TCP 或 UDP== 來傳輸數據，確保可靠性或低延遲性…
 3.網路層：處理 ==IP Address==，確保封包被正確傳遞 ( 路由 ) 出去…
 2.資料連結層：負責將==訊框==傳送到實體連接的節點 ( MAC Address )…
 1.實體層：將資料轉換為位元串 ( bit stream ) 並正確傳送出去…

**使用線上購物網站結帳 ( 例如：蝦皮、Momo、Amazon 刷卡付款 )**
>7.應用層：使用者操作瀏覽器，瀏覽器透過 ==HTTP/HTTPS== 協定發出結帳請求與訂單資料
6.表示層：負責將資料加密，防竊聽；同時處理資料格式轉換 (如 JSON 轉譯)
5.會話層：管理你與購物伺服器之間的「連線狀態」
4.傳輸層：這裡必定使用 ==TCP 協定==。TCP 會確認每一個封包都 100% 完整且順序正確地送達
3.網路層：將資料打包成封包，貼上伺服器的 IP Address，交由 Router計算並尋找最佳路徑。
2.資料連結層：在你的家裡或辦公室區域網路中，將封包裝入訊框 (Frame)，並標記你電腦網卡與下一站 (IP分享器) 的 MAC Address 來進行點對點傳送。
1.實體層 (Physical)：最終將這筆結帳資料轉換為 0 與 1 的電訊號、光纖光訊號或 Wi-Fi 無線電波，透過硬體媒介傳送出你的房間。

## OSI 網路模型的實際現況 
**分層於過於細緻與理想化，難以獨立實現**
***路由器只需要至網路層 ( Layer 1 ~ Layer 3 ) 即可運作 ( 理論上 )***

