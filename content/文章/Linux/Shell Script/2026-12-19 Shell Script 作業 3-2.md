---
title: Shell Script 作業 3-2
date: 2026-12-19
description: Shell Script 單元 3-2 的三題自選作業：用 RANDOM 產生 30 個不重複的亂數、大樂透電腦選號、可選字元種類與長度的密碼產生器，附程式碼、思路說明與執行結果。
tags:
  - Linux
  - Linux/Shell
---

單元 3-2（[[2026-12-19 常用指令與排程應用#RANDOM：亂數|RANDOM 亂數]]）的自選作業，選了三題，都在練亂數。

| 題號 | 題目 | 用到的語法 |
| --- | --- | --- |
| 3-2-2 | 30 個不重複亂數 | `RANDOM`、陣列、`while`、`for` 檢查重複 |
| 3-2-6 | 大樂透電腦選號 | `function`、`local`、正規表示法檢查輸入 |
| 3-2-3 | 密碼產生器 | `case`、字串長度 `${#}`、切片 `${:}` |

## 3-2-2 30 個不重複的亂數

> 以亂數產生 30 個 250 ～ 500 間不重複的亂數並以陣列儲存，完成後列印結果。

### 思路

- **範圍**：250～500 共 251 個數，所以用 `250 + RANDOM % 251`。
- **不重複**：每產生一個，就用 `for` 跟陣列裡已經有的比對，重複就丟掉重抽，沒重複才存進陣列、計數加 1。
- `while` 一直跑到存滿 30 個，最後用 `for` 印出。

```mermaid
flowchart LR
  A["抽一個亂數"] --> B{"陣列裡有了嗎"}
  B -- "有" --> A
  B -- "沒有" --> C["存進陣列<br>count + 1"]
  C --> D{"滿 30 個了嗎"}
  D -- "還沒" --> A
  D -- "滿了" --> E["印出結果"]
```

### 程式

```bash
#!/bin/bash

nums=()
count=0

while [ "$count" -lt 30 ]
do
    
    r=$((250 + RANDOM % 251))

    same=0
    for item in "${nums[@]}"
    do
        if [ "$item" -eq "$r" ]
        then
            same=1
            break
        fi
    done

    
    if [ "$same" -eq 0 ]
    then
        nums[$count]=$r
        let count=$count+1
    fi
done

for (( i=0; i<${#nums[@]}; i++ ))
do
    echo "第 $((i + 1)) 個：${nums[$i]}"
done

exit 0
```

### 執行結果

![[shell-hw-3-2-2.png|第一次執行產生的 30 個亂數|240]]

![[shell-hw-3-2-2b.png|另一次執行產生的 30 個亂數|180]]

兩次執行都是 30 個 250～500 之間、互不重複的數字，而且每次都不一樣。

## 3-2-6 大樂透電腦選號

> 請設計 49 選 6 大樂透的電腦選號投注程式，可自訂買一組或五組…等。

### 思路

- 選號的部分寫成 `lottery` 函式：從 1～49 抽 6 個不重複的號碼，做法跟上一題一樣。函式裡的變數都用 `local`，不影響主程式。
- 函式用 `echo` 把號碼印出來，主程式用 `$(lottery)` 接住。
- 買幾組先用正規表示法 `^[1-9][0-9]*$` 檢查，只接受大於 0 的整數。
- `for` 跑幾組就呼叫幾次函式。

### 程式

```bash
#!/bin/bash
function lottery() {
    local picked=()
    local count=0
    local num same item

    while [ "$count" -lt 6 ]
    do
        num=$((RANDOM % 49 + 1))
        #是否重複
        same=0
        for item in "${picked[@]}"
        do
            if [ "$item" -eq "$num" ]
            then
                same=1
                break
            fi
        done

        if [ "$same" -eq 0 ]
        then
            picked[$count]=$num
            let count=$count+1
        fi
    done
    echo "${picked[*]}"
}

read -p "買幾組？: " buy
if [[ ! "$buy" =~ ^[1-9][0-9]*$ ]]
then
    echo "請輸入大於 0 的數！"
    exit 1
fi

echo ""
echo "=== 大樂透電腦選號 ==="

for (( i=1; i<=$buy; i++ ))
do
    nums=$(lottery)
    echo "第 $i 組：$nums"
done

exit 0
```

### 執行結果

![[shell-hw-3-2-6.png|大樂透選號的執行結果|400]]

分別買 3 組、5 組、1 組，每組 6 個號碼都在 1～49 之間且不重複。

## 3-2-3 密碼產生器

> 設計一密碼產生器（亂數），可指定產生數字與英文，並指定密碼長度。

### 思路

1. 用 `case` 依選擇決定可以用的字元，存成一個字串（字元池）：

   | 選項 | 字元池 |
   | --- | --- |
   | 1 數字 | `0123456789` |
   | 2 英文 | 大小寫字母 |
   | 3 英文 + 數字 | 數字和大小寫字母 |

2. 跑「密碼長度」次迴圈，每次用 `RANDOM % ${#pool}` 抽一個位置。
3. 用切片 `${pool:$index:1}` 取出那個字元，接到密碼後面。

### 程式

```bash
#!/bin/bash

echo "1. 數字  2. 英文  3. 英文+數字"
read -p "選擇類型 (1/2/3): " mode
read -p "密碼長度: " len

case "$mode" in
    1) pool="0123456789" ;;
    2) pool="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" ;;
    3) pool="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" ;;
    *) echo "輸入錯誤"; exit 1 ;;
esac

pass=""
for ((i=0; i<len; i++))
do
    index=$((RANDOM % ${#pool}))
    pass="${pass}${pool:$index:1}"
done

echo "密碼：$pass"

exit 0
```

### 執行結果

![[shell-hw-3-2-3.png|密碼產生器的執行結果|360]]

選 3 產生 10 碼英數混合、選 1 產生 5 碼純數字、選 2 產生 7 碼純英文。

## 延伸閱讀

- 上一份：[[2026-12-19 Shell Script 作業 3-1|作業 3-1]]
- [[文章/Linux/Shell Script/index|回到 Shell Script 目錄]]
