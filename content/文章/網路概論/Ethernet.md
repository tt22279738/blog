---
title: Ethernet
date: 2026-12-16
tags: [網路概論]

---

#   <center>Ethernet</center>

## 乙太網路的特性
**線路 ( 介質 ) 是共享的**

**傳輸不需要建立連線**

**不是可靠的傳輸 ( Unreliable )**
- 沒有接收端確認回傳 ( Ack ) 機制
- 沒有接收端錯誤回傳 ( NAck ) 機制

#### 優點
- 成本低廉、速度快
- 安裝與擴充容易
- 廣泛應用與彈性

#### 缺點
- 有線的限制
- 距離的限制
- 干擾與安全性問題
- 單點故障的影響

#### 衰減與延長問題
**原因 :**
- 纜線長度、品質
- 接頭鬆動、受損
- 外部干擾

**延長、增強 ( 校正 ) 訊號**
- 橋接器：錯誤偵測、轉送
- 中繼器：增強放大

## 乙太網路的經典標準

### 10Base5 / IEEE 802.3
- 最早的乙太網路標準，又稱標準乙太網路
- ==半==雙工的網路
- 10Base==5==：10Mbps、基頻 ( Baseband )、==每段長度 500 公尺==
- ==匯流排拓樸==架構

### 10Base2 / IEEE 802.3a
- Ethernet II 的第二代網路標準
- ==半==雙工的網路
- 10Base==2==：10Mbps、基頻 ( Baseband )、==每段長度 200 公尺==
- 硬體輕巧很多
- ==匯流排拓樸==架構

### 10BaseT / IEEE 802.3i
- 以雙絞線 ( Twisted pair ) 為傳輸媒介
- 10Base==T==：10Mbps、基頻 ( Baseband )、==雙絞線==，每段長度 100 公尺
- ==全==雙工的網路
- 需使用中介設備 ++集線器 ( Hub )++
- 網路為==星狀拓樸==、==行為是匯流排拓樸==，一樣有廣播、訊號碰撞問題…

## 乙太網路的 訊框

### Ethernet II frame header
![image](https://hackmd.io/_uploads/HyxeWETpGx.png)

- Preamble (7 bytes)：用於與接收方識別與訊號同步（表示網路上有訊號準備開始）。這是一系列的 0 與 1 交錯訊號，內容為 10101010 重複 7 個 byte。
- SFD (Start Frame Delimiter, 1 byte)：告知接收方資料從此開始。其訊號內容固定為 10101011
- **DA (==Destination== MAC Address, 6 bytes)：==目的網卡位址==，代表要接收資料的 MAC Address 地址。**
- **SA (==Source== MAC Address, 6 bytes)：==來源網卡位址==，代表發送方的 MAC Address 地址。**
- **Type (Ether-Type, 2 bytes)：用來標示後面欄位的資料是什麼==協定==。**
- **DATA (46 - 1500 bytes)：實際要傳輸的資料。為了符合偵測碰撞的最短極限，資料長度最短必須為 46 byte，最長則為 1,500 byte。**
- FCS (Frame Check Sequence, 4 bytes)：位於影格尾端，使用 CRC32 來偵測傳輸過程中因衰減、失真所造成的錯誤。

>完整 frame 長度範圍
最短 64 byte    ( 64 = 6 + 6 + 2 + 46 + 4 )
最長 1518 byte  ( 1518 = 6 + 6 + 2 + 1500 + 4 

##  MAC Address
**全球唯一、不可重複**
#### 格式：廠商代碼 ( OUI, Organizationally Unique Identifiers ) + 流水號
- 共 6 Byte：通常以十六進制表示
> ++64:32:A8++:***0F:50:26***
> ++廠商代碼++     ***流水號***

## MAC ( 媒體存取控制，Media Access Control )

#### 乙太網路中的媒介 ( 線路 ) 是多人共用的
- 同時間只能一個人傳輸
- 兩個訊號同時 ( 接近 ) 發出，最終會碰撞，產生雜訊、重疊、抵銷...

#### 有許多種資料傳輸的控制 ( 機制 )、協定
- 碰撞偵測機制：==CSMA、CSMA/CD、CSMA/CA...==
- 碰撞處理機制：1-persistent、Non-persistent、P-persistent...
- 控制流量、分配傳輸時間 IEEE 802.3x、IEEE 802.1p、交換器的背壓


## CSMA/CD 

### CSMA 載波偵聽多重存取
**偵測線路上的==電壓==變化**
- 閒置  ( idle )  → 立刻傳送 ( 送完為止 )
- 使用 ( busy ) → 持續偵測、等待傳送

**有機會與其他訊號碰撞**
> 碰撞 = 訊號干擾 = 沒有用訊號 = 頻寬浪費…
> 重傳 = 傳輸時間變長 = 頻寬效率變低…

### CSMA/CD，載波偵聽多重存取/==碰撞檢測==
**送出後==持續偵測==線路上的電壓變化**
- 發現碰撞：停止傳輸，等待重傳
- 節省頻寬：傳輸效率提高

## 如何避免訊號碰撞、廣播

- 使用++環狀拓樸++架構：權杖環網路
- 使用++星狀拓樸++架構：乙太網路 - 交換器
    - 每個 Port 就是一個網卡
    - 使用 CSMA/CD
    - 全雙工
    - 每個封包都會被收下來處理
    - 一般同時支援多種標準 (10BaseT、100BaseT/TX、1000BaseTX/FX)

## 如何知道別人的 MAC Address

**已知：直接發送訊框，因連線過 ( 被連、曾經連過… )、被告知 ( 廣播通知 )**
**未知：發送 ==ARP== 詢問**

### ARP ( Address Resolution Protocol )
**廣播詢問 ( 對方的 IP Address )、符合者回應 ( 回覆 MAC Address )**
**取得後暫存至該設備記憶體**

#### ARP header ( 共 28 bytes )
![image](https://hackmd.io/_uploads/BktDoRpTGl.png)


- Hardware Type：實體層類型

    > 定義網路介面類型
    > 乙太網路 (Ethernet)，此值為 1
- Protocol Type：上層協定類型

    > 如果是 IPv4，此值為 0x0800
    
- HAL ( Hardware Address Length )：實體位址長度 ( byte )

    > 乙太網路的 MAC 位址長度為 6
    
- PAL ( Protocol Address Length )：協定位址長度 ( byte )

    > IPv4 位址的長度為 4
    
- Operation Code：1 ( 詢問 )、2 ( 回覆 )

- Sender Hardware Address：傳送端實體層位址

- Sender Protocol Address：傳送端協定位址

- Target Hardware Address：接收端實體層位址
    >如果是 ARP Request，這個欄位通常為全零 (00:00:00:00:00:00)

- Target Protocol Address：接收端協定位址


## 乙太網路常見的問題與排除

#### 沒有網路卡 / 裝置管理員內，沒有看到網路卡

- 是否正確安裝
- 金手指氧化OR接觸不良
- 檢查BIOS/UEFI設定

    >PCIe插槽、晶片等等有無啟用
    >REBOOT

#### 網路卡錯誤 / 裝置管理員顯示 "未知裝置" 或 "黃色驚嘆號"

- OS不支援該網卡

- Driver衝突

- Driver安裝錯誤OR不完整

#### 沒有連線 / Windows 右下角網路為地球圖示

- 排查網卡是否啟用
- 線或設備有問題
- 設備設定問題OR被限制

    > 該連接埠上的 IP Address 與 MAC Address 不在通過範圍內
    > 已封鎖該 IP Address 或 MAC Address 的封包通過


#### 網路速度緩慢 / Windows 右下角網路圖示為正常

- 線或設備有問題

    > 運作異常 ( CPU 與記憶體負載過重、網路流量過高、被攻擊… )
    > 廣播問題 ( 減少使用者、VLAN… )
    > 對外網路頻寬不足 ( 增加頻寬、內部頻寬限制或控制… )
    > 防火牆、頻寬管制器 ( QoS )…
