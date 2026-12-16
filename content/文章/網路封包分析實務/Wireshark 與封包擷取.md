---
title: Wireshark 與封包擷取
date: 2026-12-16
tags: [網路封包分析實務]
---

## 為什麼要學封包分析

- 了解 TCP/IP 理論和實際運作的差異。
- 學會擷取封包、快速找到需要的封包。
- 看懂封包實際怎麼交換、怎麼傳遞資訊，從中找出有用的訊息。
- 有效排除網路問題（troubleshooting）。

## Wireshark 是什麼

Wireshark（2006 至今，前身是 1997–2006 的 Ethereal）是網路封包分析工具：

- 可以即時擷取 Ethernet、802.11、PPP、Bluetooth、USB 等介面的封包，一次擷取多個介面。
- 可以解析超過 3,000 種協定、過濾超過 25 萬個欄位。
- 有圖形介面（欄位解釋、色彩標示），也有指令工具：`tshark`、`dumpcap`、`capinfos`、`editcap`、`mergecap`。
- 支援 Windows、Linux、macOS、BSD，是 GPL 授權的自由軟體。
- Windows 安裝時要一起裝 **Npcap**（擷取封包用）和 USBPcap。

**誰會用 Wireshark**

| 角色 | 用途 |
| --- | --- |
| 網路學習者 | 研究網路協定、比對理論與實際 |
| 網路管理者 | 找出速度變慢、無法連線的原因 |
| 資安工程師 | 發現不明連線、可疑的內外連線 |
| 程式開發者 | 除錯 client／server 之間的資料傳輸 |

**Wireshark 做不到的事**

- 不是網管軟體：沒有拓撲探測、設定糾錯、統計等功能。
- 不是破解軟體：加密的內容擷取下來還是加密的。
- 不是入侵偵測軟體：不會發出資安警告。

**其他封包工具**

| 工具 | 特色 |
| --- | --- |
| tshark | Wireshark 的指令版，適合寫 script、輸出存檔 |
| tcpdump | Linux 常見的擷取指令，適合伺服器 |
| Microsoft Network Monitor／Message Analyzer | Windows 專用，已停止更新 |
| EtherApe | Linux 圖形化監控，把流量畫成拓撲 |
| netsniff-ng | Linux 高效能擷取工具，直接從核心讀封包 |

## 網路設備與擷取方式

| 設備 | OSI 層 | 特性 |
| --- | --- | --- |
| Hub | L1 | 訊號複製後廣播出去，所有 port 共用頻寬、半雙工，電腦越多碰撞越多 |
| Switch | L2（也有 L3／L4／L7） | 靠 MAC learning 點對點轉送，每個 port 有固定頻寬、全雙工 |
| 無線 AP | L2 | 容易受設備數量、距離、障礙物、頻道重疊、微波爐等干擾 |

接在 switch 上的電腦，正常只收得到跟自己有關的封包，所以要擷取別人的封包，需要特別的架構：

| 方式 | 做法 | 優點 | 缺點 |
| --- | --- | --- | --- |
| **SPAN／Port Mirroring** | Switch 把指定 port 或 VLAN 的封包複製到分析用的 port | 不用額外設備、不中斷被擷取端、可同時複製多個 port | 暫存不足會掉封包、增加 switch CPU 負擔、錯誤封包不會被複製 |
| **Switch 搭配 Hub** | 在要擷取的線路中間接一台 hub | 簡單直覺、不需要高階 switch | 半雙工、速度低、碰撞，接線時被擷取端會斷線 |
| **Network TAP** | 專用的分流設備，把經過的封包複製到固定 port | 不用改架構、不影響效能、不會被發現，可以長期架設 | 無效封包也會被複製，流量大時分析端硬體要夠力 |
| **封包側錄交換器** | 把所有 switch 封包複製到 mirror port | 不用改架構、不會被發現 | 流量容易超過 port 的上限 |

## OSI 與 TCP/IP

| OSI | TCP/IP | 協定例子 |
| --- | --- | --- |
| L7 應用層、L6 表現層、L5 會議層 | Application | DNS、DHCP、FTP、HTTP、SNMP |
| L4 傳輸層 | Transport | TCP、UDP |
| L3 網路層 | Internet | IP、ICMP、IGMP、ARP |
| L2 資料鏈結層、L1 實體層 | Network Access | Ethernet、Wi-Fi |

- **MAC address**（`FF:FF:FF:FF:FF:FF`）在第二層用，負責區網內的傳遞。
- **IP address**（`255.255.255.255`）在第三層用，負責跨網路的傳遞。
- **Protocol number** 在 IP 表頭裡，說明下一層是什麼：TCP = 6、UDP = 17、ICMP = 1。
- **Port number** 在 TCP／UDP 表頭裡，說明是哪個應用：DNS = 53、DHCP = 67／68、FTP = 20／21、HTTP = 80。

一個封包會一層包一層，堆疊好幾種協定的表頭，例如 `Frame { IP ( TCP < HTTP > ) }`。

## Wireshark 主畫面

- **Packet List**（封包列表）：每一行一個封包，有編號、時間、來源、目的、協定、長度、摘要。
- **Packet Details**（封包內容）：把選到的封包按協定一層層展開。
- **Packet Bytes**（原始資料）：封包的十六進位內容。
