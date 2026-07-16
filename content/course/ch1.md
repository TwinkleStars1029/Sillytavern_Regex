# 第一課：Regex 是文字偵測器

## 先把 Regex 當成「找文字的規則」

Regex 看起來像一串符號，但第一課不需要背符號。先記住最重要的一句話：

> **Regex 是一種描述「我要找什麼文字」的規則。**

一般搜尋框只能找你輸入的固定文字；Regex 則能從固定文字開始，慢慢加入「重複幾次」「中間可以變化」「只找某個位置」等條件。

## 一、從普通文字搜尋開始

假設原文是：

```text
鳴人正在吃拉麵，佐助坐在旁邊。鳴人又加點了一碗。
```

要找出「鳴人」，Pattern 直接寫：

```regex
鳴人
```

這就是一條有效的 Regex。普通中文、英文和數字大多可以直接搜尋，不需要先加上特殊符號。

在本站 Playground 中，Pattern 是「要找什麼」，Input 是「要去哪段文字裡找」。如果 Flags 加上 `g`，代表找出全部符合的位置；`g` 的完整原理會在第十課說明，現在先把它理解成「全部都找」。

## 二、Find 與 Replace 是一組動作

SillyTavern 的 Regex script 通常包含兩個主要欄位：

| 欄位 | 用途 |
|---|---|
| Find Regex | 找到符合規則的文字 |
| Replace With | 決定找到之後要換成什麼 |

例如：

```text
Find Regex：鳴人
Replace With：漩渦鳴人
```

原文：

```text
鳴人走進教室。
```

替換後：

```text
漩渦鳴人走進教室。
```

Replace With 留空，代表把找到的文字刪除。這個技巧之後會用來隱藏 `<thinking>` 等區塊。

## 三、對照範例

### 範例一：尋找固定文字

```text
Pattern：佐助
Flags：g
Input：佐助沒有回答。小櫻看向佐助。
```

結果會找到兩個「佐助」。

### 範例二：尋找後替換

```text
Pattern：木葉村
Flags：g
Replace：木葉
Input：木葉村今天很熱，木葉村的街上很熱鬧。
```

結果：

```text
木葉今天很熱，木葉的街上很熱鬧。
```

## 四、在 SillyTavern 裡代表什麼

SillyTavern 的 Regex 是內建擴充。規則可以處理使用者輸入、AI 回覆或其他文字來源；這個來源由 `Affects` 決定。

第一課先只建立流程概念：

```text
AI 或使用者產生文字
→ Find Regex 找到目標
→ Replace With 產生替換結果
```

真正新增 script、選擇 `AI Response` 與 Ephemerality 的操作會在第五課與 SillyTavern 設定指南完整說明。

## 五、常見錯誤

### 錯誤一：以為 Regex 一定要有複雜符號

不用。`鳴人`、`story`、`HP` 都可以是 Regex。固定文字搜尋正是最適合的起點。

### 錯誤二：只找到第一筆，就以為規則失效

Regex 預設通常只處理第一筆。需要處理全部時使用 `g` flag：

```regex
/鳴人/g
```

### 錯誤三：把 Find 和 Replace 寫反

Find 是「原文中存在的東西」，Replace 是「希望它變成的樣子」。找不到時，先確認 Find 是否真的出現在測試文字裡。

## 六、本課速記

- Regex 是找文字的規則，不是只有工程師才能用的程式。
- 普通文字可以直接當 Pattern。
- Find 負責尋找，Replace 負責替換。
- Replace 留空就是刪除。
- `g` 可以先理解成「處理全部符合項目」。

## 七、本課總結

你現在已經能用最簡單的 Pattern 找到固定文字，也知道 SillyTavern 的 Regex script 是 Find 與 Replace 的組合。下一課會處理真正容易讓初學者卡住的地方：當你想尋找的是 `.`、`[`、`]` 等特殊符號時，為什麼不能永遠直接照抄。
