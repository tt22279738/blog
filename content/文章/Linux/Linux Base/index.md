---
title: Linux Base
date: 2026-12-19
---

Linux 基礎操作與觀念的筆記，依上課順序分成 14 個主題。

```mermaid
flowchart LR
  A["認識與環境"] --> B["指令與檔案"]
  B --> C["權限與帳號"]
  C --> D["磁碟與開機"]
  D --> E["系統管理"]
  E --> F["網路與服務"]
```

## 認識與環境

1. [[2026-12-19 Linux 簡介與環境準備|Linux 簡介與環境準備]]：Linux 的歷史、發行版、開源授權、虛擬機與開機流程

## 指令與檔案

2. [[2026-12-19 終端機、目錄結構與基本指令|終端機、目錄結構與基本指令]]：tty、指令格式、查說明、目錄樹、檔案操作與搜尋
3. [[2026-12-19 文字處理、轉向與管線|文字處理、轉向與管線]]：看檔案、排序統計、打包壓縮、轉向、管線、grep
4. [[2026-12-19 vim 與網路設定|vim 與網路設定]]：vim 模式、ip 指令、netplan、nmcli
5. [[2026-12-19 套件安裝與更新|套件安裝與更新]]：原始碼編譯、dpkg / rpm、apt / yum / dnf

## 權限與帳號

6. [[2026-12-19 Linux 四種權限|Linux 四種權限]]：基本權限、umask、延伸屬性、SUID / SGID / SBIT、ACL、SELinux
7. [[2026-12-19 帳號、群組與身分切換|帳號、群組與身分切換]]：passwd / shadow、useradd、gpasswd、su、sudo

## 磁碟與開機

8. [[2026-12-19 磁碟、檔案系統、掛載與 LVM|磁碟、檔案系統、掛載與 LVM]]：MBR / GPT、fdisk、ext4、mount、fstab、dd、LVM
9. [[2026-12-19 開機流程與 systemd|開機流程與 systemd]]：GRUB 2、核心與 initramfs、核心模組、systemctl

## 系統管理

10. [[2026-12-19 系統查詢、日誌與程序管理|系統查詢、日誌與程序管理]]：硬體查詢、swap、journalctl、logrotate、top、kill、背景工作
11. [[2026-12-19 PAM、Shell、別名與連結|PAM、Shell、別名與連結]]：PAM、bash 設定檔、alias、hard / symbolic link、screen

## 網路與服務

12. [[2026-12-19 網路工具|網路工具]]：ssh、scp、wget、ping、traceroute、tcpdump、ss、nmap
13. [[2026-12-19 排程與資料同步|排程與資料同步]]：at、cron、rsync
14. [[2026-12-19 SSH、時間同步與 NFS|SSH、時間同步與 NFS]]：sshd_config、chrony、NFS
