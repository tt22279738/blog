---
title: Shell Script 作業 3-1
date: 2026-12-19
description: Shell Script 單元 3-1 的三題自選作業：會自動帶入班級與座號的學生資料輸入程式、用 function 與 return 驗證身分證字號、用 until 與 while 統計成績合格率，附程式碼、思路說明與執行結果。
tags:
  - Linux
  - Linux/Shell
---

單元 3-1（[[2026-12-19 條件判斷與迴圈|while、until 迴圈]]、[[2026-12-19 函式與參數傳遞|函式]]）的自選作業，選了三題。

| 題號 | 題目 | 用到的語法 |
| --- | --- | --- |
| 3-1-11 | 新學生資料輸入 | `while true`、預設值、強制輸入、`>>` 寫檔 |
| 3-1-14 | 身分證字號驗證 | `function`、傳值、`return`、正規表示法、`case` |
| 3-1-18 | 成績合格統計 | `until`、`while`、陣列、百分比計算 |

## 3-1-11 新學生資料輸入

> 請設計一個新學生輸入程式，各筆資料需有班級、座號、姓名、性別，當輸入到班級而未輸入時，套用上一個學生的班級，當未輸入座號時，套用上一個學生的座號 + 1，姓名或性別（0 為女，1 為男）應強制輸入，不可為空值，每筆資料確認後輸出於 StudentsLits.txt。

### 思路

| 欄位 | 沒輸入時怎麼辦 | 做法 |
| --- | --- | --- |
| 班級 | 用上一位的班級 | `[ -z ]` 判斷空值，套用 `lastClass` |
| 座號 | 上一位的座號 + 1 | 先算好 `nextSeat` 顯示在提示裡，空值就套用 |
| 姓名 | 不能空，重問 | `while [ -z ]` 一直問到有值 |
| 性別 | 只能是 0 或 1，重問 | `while` 一直問到是 0 或 1 |

外層用 `while true` 一直輸入下一位，按 `Ctrl + C` 結束。每一筆先讓使用者確認，按 `y` 才用 `>>` 附加寫進檔案，並記下這一位的班級、座號，給下一位用。

### 程式

```bash
  1 #!/bin/bash
  2 lastClass=""
  3 lastSeat=0
  4 echo "==== 新學生資料輸入系統 ===="
  5 echo -e "按ctrl+c結束程式\n"
  6 while true
  7 do
  8     read -p "班級: " varClass
  9     [ -z "$varClass" ] && varClass="$lastClass"
 10
 11     let nextSeat=$lastSeat+1
 12     read -p "座號 ($nextSeat): " varSeat
 13     [ -z "$varSeat" ] && varSeat=$nextSeat
 14
 15     varName=""
 16     while [ -z "$varName" ]; do read -p "姓名: " varName; done
 17
 18     varSex=""
 19     while [ "$varSex" != "0" -a "$varSex" != "1" ]; do read -p "性別 女(0)/男(1): " varSex; done
 20
 21     read -p "確認寫入 [$varClass $varSeat $varName $varSex] ? (y/n): " ok
 22     [ "$ok" == "y" ] && echo "$varClass $varSeat $varName $varSex" >> StudentsLits.txt && lastClass="$varClass" && lastSeat=$varSeat
 23 done
 24
 25 exit 0
 26
```

### 執行結果

![[shell-hw-3-1-11.png|學生資料輸入的執行結果|380]]

第二、三位的班級和座號都直接按 Enter，自動帶入班級 1、座號 2 和 3。`StudentsLits.txt` 第一行的 `3 14 andy 0` 是之前測試留下的資料。

## 3-1-14 身分證字號驗證

> 請寫一身分證字號驗證程式（驗證英文、性別與檢查碼，需使用 function、傳值、return）。

### 思路

身分證字號共 10 碼：

| 位置 | 內容 |
| --- | --- |
| 第 1 碼 | 英文字母，代表縣市 |
| 第 2 碼 | 性別，1 男、2 女 |
| 第 3～9 碼 | 數字 |
| 第 10 碼 | 檢查碼 |

驗證分兩步，寫在 `verify_id` 函式裡，合法 `return 0`、不合法 `return 1`：

1. **格式**：用正規表示法 `^[A-Z][12][0-9]{8}$` 一次檢查「1 個大寫字母 + 1 或 2 + 8 個數字」。
2. **檢查碼**：
   - 字母依對照表換成兩位數，例如 A=10、F=15
   - 這兩位數加上後面 9 個數字，共 11 個數字
   - 依序乘上權數 1、9、8、7、6、5、4、3、2、1、1 再加總
   - 總和能被 10 整除就是合法

主程式呼叫函式，用 `$?` 看回傳值，合法的話再從第 2 碼判斷性別。

### 程式

```bash
#編碼與格式規定

#第 1 碼（英文字母）：代表直轄市或縣市別（A–Z）。
#第 2 碼（數字）：代表性別，1 為男性，2 為女性。
#第 3 碼至第 9 碼（數字）：第 3 碼為設籍前身分碼（0–5 為在臺灣出生國民；6–9 分別為原外國人、原無戶籍國民、原港澳居民、原中國大陸人民等），第 4 至 9 碼為流水號。
#第 10 碼（數字）：檢查碼，用來驗證整組編號是否符合算式規則。

#檢查碼驗證公式

#1.字母轉二位數：將第 1 碼英文字母依對照表轉為兩位數：
#A=10、B=11、C=12、D=13、E=14、F=15、G=16、H=17、I=34、J=18、K=19、L=20、M=21、N=22、O=35、P=23、Q=24、R=25、S=26、T=27、U=28、V=29、W=32、X=30、Y=31、Z=33。

#2.加權相乘：將轉換後的二位數拆成兩個一位數，連同原字號第 2 至第 9 碼，共 10 個數字，依序乘上權數 1, 9, 8, 7, 6, 5, 4, 3, 2, 1 後相加得到總和。

#3.計算／比對檢查碼：
#若將前 10 個數字加權總和除以 10 取餘數，再以 10 減去餘數（若餘數為 0，檢查碼為 0），所得結果應等於第 10 碼。
#也可將全部 11 個數字（含第 10 碼）依權數 [1, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1] 相乘加總，能被 10 整除即通過。

#!/bin/bash

function verify_id() {
    local id="$1"

    # check 1英 1 OR 2 8數字
    if [[ ! "$id" =~ ^[A-Z][12][0-9]{8}$ ]]; then
        return 1
    fi

    case "${id:0:1}" in
        A) code=10 ;; B) code=11 ;; C) code=12 ;; D) code=13 ;;
        E) code=14 ;; F) code=15 ;; G) code=16 ;; H) code=17 ;;
        I) code=34 ;; J) code=18 ;; K) code=19 ;; L) code=20 ;;
        M) code=21 ;; N) code=22 ;; O) code=35 ;; P) code=23 ;;
        Q) code=24 ;; R) code=25 ;; S) code=26 ;; T) code=27 ;;
        U) code=28 ;; V) code=29 ;; W) code=32 ;; X) code=30 ;;
        Y) code=31 ;; Z) code=33 ;;
        *) return 1 ;;
    esac

    # 和
    local d1=$((code / 10))
    local d2=$((code % 10))
    local sum=$((d1 * 1 + d2 * 9))
    local w=(8 7 6 5 4 3 2 1 1)

    for ((i=0; i<9; i++))
    do
        sum=$((sum + ${id:$((i+1)):1} * w[i]))
    done

    #整除傳0
    if [ $((sum % 10)) -eq 0 ]; then
        return 0
    else
        return 1
    fi
}

read -p "請輸入身分證字號: " myID
verify_id "$myID"

if [ $? -eq 0 ]; then
    [ "${myID:1:1}" == "1" ] && sex="男" || sex="女"
    echo "合法身分證字號（性別：$sex）"
else
    echo "不合法的身分證字號"
fi

exit 0
```

### 執行結果

![[shell-hw-3-1-14.png|身分證字號驗證的執行結果|340]]

第一筆通過驗證，判斷為女性（完整號碼已遮住）。長度不對、不是英文開頭、檢查碼不對的都判斷為不合法。

## 3-1-18 成績合格統計

> 請設計一成績合格統計程式，使用者可自行輸入 n 位學生成績，資料建立後輸入 END 開始統計，輸出所有學生成績，以及合格百分比、不合格百分比（需使用到 while、until）。

### 思路

```mermaid
flowchart LR
  A["until 迴圈<br>一直讀成績<br>存進陣列"] -- "輸入 END" --> B["while 迴圈<br>逐一印出<br>並分合格、不合格"]
  B --> C["算百分比<br>人數 × 100 ÷ 總人數"]
```

- 空白輸入用 `continue` 跳過，不存進陣列。
- `scores+=("$score")` 把成績加到陣列最後面。
- 百分比先乘 100 再除，因為 bash 只算整數，先除會變成 0。

### 程式

```bash
#!/bin/bash

passScore=60
scores=()
score=""

echo "請輸入學生成績："
echo -e "輸入END結束程式\n"
until [ "$score" == "END" ]
do
    read -p "成績: " score

    if [ "$score" == "END" ]
    then
        break
    fi
    [ -z "$score" ] && continue

    scores+=("$score")
done

total=${#scores[@]}

if [ "$total" -eq 0 ]
then
    echo "沒有輸入成績。"
    exit 0
fi

pass=0
fail=0
index=0

echo "=== 所有學生成績 ==="
while [ "$index" -lt "$total" ]
do
    val=${scores[$index]}
    echo "第 $((index + 1)) 位：$val"

    if [ "$val" -ge "$passScore" ]
    then
        let pass=$pass+1
    else
        let fail=$fail+1
    fi

    let index=$index+1
done

passPct=$((pass * 100 / total))
failPct=$((fail * 100 / total))

echo "===================="
echo "總人數：$total"
echo "合格人數：$pass（$passPct%）"
echo "不合格人數：$fail（$failPct%）"

exit 0
```

### 執行結果

![[shell-hw-3-1-18.png|成績合格統計的執行結果|280]]

六位學生，60 分以上有 4 位，合格 66%、不合格 33%（整數除法捨去小數）。

## 延伸閱讀

- 上一份：[[2026-12-19 Shell Script 作業 2-2|作業 2-2]]
- 下一份：[[2026-12-19 Shell Script 作業 3-2|作業 3-2]]
- [[文章/Linux/Shell Script/index|回到 Shell Script 目錄]]
