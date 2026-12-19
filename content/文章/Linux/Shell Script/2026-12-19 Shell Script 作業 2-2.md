---
title: Shell Script 作業 2-2
date: 2026-12-19
description: Shell Script 單元 2-2 的三題自選作業：用 script 互相呼叫與 export 傳值算 BMI、用 source 載入陣列做男女鞋碼對照、讓成績單程式可以自訂科目數量，附程式碼、思路說明與執行結果。
tags:
  - Linux
  - Linux/Shell
---

單元 2-2（[[2026-12-19 變數的操作與陣列|變數與陣列]]、[[2026-12-19 函式與參數傳遞|呼叫與參數傳遞]]）的自選作業，選了三題。

| 題號 | 題目 | 用到的語法 |
| --- | --- | --- |
| 2-2-7 | BMI 評估 | 呼叫其他 script、`export`、`source`、`bc` |
| 2-2-8 | 男女鞋碼對照 | `source` 載入陣列、`case`、`while` 搜尋 |
| 2-2-12 | 自訂科目數的成績單 | 陣列、`for`、`let`、`printf` |

## 2-2-7 BMI 評估

> 使用 shell 的呼叫並傳遞參數，傳遞身高、體重計算身體質量指數（BMI）評估程式。

### 思路

拆成三支 script，主程式負責輸入，其他兩支各做一件事：

```mermaid
flowchart LR
  M["主程式<br>輸入身高、體重<br>export varH varW"] -- "source" --> C["計算<br>BMI = 體重 ÷ 身高²<br>export ans"]
  C -. "ans" .-> I["判斷<br>過輕 / 正常 / 過重"]
  M -- "./ 執行" --> I
```

- 身高輸入的是公分，所以先 `÷ 100` 換成公尺再平方。
- 有小數，交給 `bc -l` 算，再用 `printf "%.2f"` 取兩位小數。
- **計算**那支用 `source` 執行，等於在主程式裡跑，算出的 `ans` 主程式拿得到。
- **判斷**那支用 `./` 執行，是子程序，所以 `ans` 要先 `export` 才傳得過去（見 [[2026-12-19 變數的操作與陣列#變數繼承|變數繼承]]）。
- `[ ]` 不能比小數，所以把比較也交給 `bc`：成立會輸出 `1`。

| BMI | 判斷 |
| --- | --- |
| 小於 18.5 | 過輕 |
| 18.5 ～ 24 | 正常 |
| 大於 24 | 過重 |

### 程式

主程式：

```bash
#!/bin/bash


read -p "enter your height: " varH
read -p "enter your weight: " varW
export varH
export varW

source ./BMI-cal.sh
./BMI-if.sh

echo "Bye!"


exit 0
```

計算：

```bash
#!/bin/bash
ans=$(echo "$varW/(($varH/100)^2)"| bc -l )

printf "BMI : %.2f\n" "$ans"
export ans
```

判斷：

```bash
#!/bin/bash


if [ $(echo "$ans < 18.5"| bc) -eq 1 ]
then
	echo "過輕"
elif [ $(echo "$ans > 24"| bc) -eq 1 ]
then 
	echo "過重"
else
	echo "正常"
fi

exit 0
```

### 執行結果

![[shell-hw-2-2-7.png|BMI 評估的執行結果|300]]

身高 180 公分：體重 70 → 21.60 正常、150 → 46.30 過重、40 → 12.35 過輕。

## 2-2-8 男女鞋碼對照

> 使用 shell 的呼叫並傳遞參數，設計男、女鞋碼對照程式（如 TW → JP、CN、KR…）。

### 思路

1. 把男鞋、女鞋的對照表寫成另一支 script，每個國家一個陣列，**同一個索引就是同一雙鞋的尺寸**。
2. 主程式問性別、要用哪一國的尺寸、尺寸是多少。
3. 用 `source` 載入對照表，依性別拿到對應的那一組陣列。
4. 用 `case` 選出使用者指定國家的陣列，`while` 一個一個比對，找到就記下索引。
5. 用這個索引，把四個國家的尺寸一起印出來。

```mermaid
flowchart LR
  A["輸入<br>性別、國家、尺寸"] --> B["source 對照表<br>依性別載入陣列"]
  B --> C["case 選國家陣列"]
  C --> D["while 找出索引"]
  D --> E["用索引印出<br>TW JP EU US"]
```

輸入 `24` 也要能對到 `24.0`，所以比對時同時比 `$varSize` 和 `$varSize.0`。

### 程式

主程式：

```bash
#!/bin/bash
read -p "gender: (1)male (2)female : " gender
read -p "option: (1)TW (2)JP (3)EU (4)US :" option
read -p "size: " varSize

source ./shoose_array.sh "$gender"


case $option in
    1) arr=("${TW[@]}") ;;
    2) arr=("${JP[@]}") ;;
    3) arr=("${EU[@]}") ;;
    4) arr=("${US[@]}") ;;
    *) echo "錯誤 請輸入1~4!!!!"
       exit 1 
       ;;
esac
length=${#arr[@]}

i=0
number=-1

while [ $i -lt $length ]; do
    if [[ "${arr[$i]}" == "$varSize" || "${arr[$i]}" == "$varSize.0" ]]; then
        number=$i
        break
    fi
    i=$((i + 1))
done

if [ "$number" -eq -1 ]; then
    echo "找不到鞋碼 :  [$varSize]。"
    exit 1
fi
echo "------------------------"
echo "查詢結果（[$number]）："
echo "1. TW : ${TW[$number]}"
echo "2. JP : ${JP[$number]}"
echo "3. EU : ${EU[$number]}"
echo "4. US : ${US[$number]}"
echo "------------------------"
exit 0
```

鞋碼的陣列：

```bash
#!/bin/bash

if [ "$gender" -eq 1 ]; then
    
    TW=(25.0 25.5 26.0 26.5 27.0 27.5 28.0)
    JP=(25.0 25.5 26.0 26.5 27.0 27.5 28.0)
    EU=(40   41   42   43   44   44.5 45.0)
    US=(7.0  7.5  8.0  8.5  9.0  9.5  10.0)

elif [ "$gender" -eq 2 ]; then
    
    TW=(22.0 22.5 23.0 23.5 24.0 24.5 25.0)
    JP=(22.0 22.5 23.0 23.5 24.0 24.5 25.0)
    EU=(35   36   37   38   39   40   40.5)
    US=(5.0  5.5  6.0  6.5  7.0  7.5  8.0)

else
    echo "錯誤！"
    exit 1
fi
```

### 執行結果

![[shell-hw-2-2-8.png|鞋碼對照的執行結果|440]]

女鞋 JP 24.0 對到 TW 24.0、EU 39、US 7.0；JP 23.5 對到 EU 38、US 6.5。


## 2-2-12 自訂科目數的成績單

> 修改陣列變數範例 arrayTranscript.sh 增加有詢問科目數量的功能。

### 思路

原本的範例固定五科。改成先問有幾科，`for` 迴圈就跑幾次：

1. `read` 讀科目數量
2. 每一圈讀一科成績，存進陣列，同時累加總分
3. 平均用 `bc -l` 算，`printf "%.2f"` 取兩位小數

### 程式

```bash
#!/bin/bash


total=0
declare -a Score
read -p "how many subjuct? " varNum


for (( i=1 ; i<=$varNum ; i++ ))
do
    read -p "subjuct $i score :  " varScore
    Score[$i-1]=$varScore
    let total=$total+$varScore
done


average=$(echo "$total/$varNum"|bc -l)


printf "total : $total\n"


printf "average : %.2f\n" "$average"


exit 0
```

### 執行結果

![[shell-hw-2-2-12.png|成績單的執行結果|360]]

五科 1～5 總分 15、平均 3.00；三科 1～3 總分 6、平均 2.00。

## 延伸閱讀

- 上一份：[[2026-12-19 Shell Script 作業 2-1|作業 2-1]]
- 下一份：[[2026-12-19 Shell Script 作業 3-1|作業 3-1]]
- [[文章/Linux/Shell Script/index|回到 Shell Script 目錄]]
