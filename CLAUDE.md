# 網工班學習歷程：LLM Wiki 維護規則

這個資料夾是 Tiffany 的部落格。Tiffany 只負責寫文章，Claude 負責把文章整理成互相連結的知識庫（LLM Wiki），再由 Quartz 轉成網站，發布到 GitHub Pages。一律用繁體中文回覆與撰寫。

## 資料夾

- `content/` 是 Obsidian vault，也是 Quartz 的內容資料夾。
- `content/文章/` 是 Tiffany 寫的文章，檔名 `YYYY-MM-DD 標題.md`。**文章正文是 Tiffany 的文字：不要改寫、潤飾或刪減。** 只能修改 frontmatter，以及把正文中已出現的詞語加上 `[[連結]]`。
- `content/概念/` 是 Claude 維護的概念頁（wiki），一個概念一頁，檔名就是概念名稱。
- `content/templates/`、`content/private/`、`content/.obsidian/` 不會發布。
- `content/log.md` 是整理紀錄，每次整理在最上方加一筆。

## Tiffany 上傳的課堂筆記（例如網路概論）

Tiffany 直接丟上來的 md 筆記：**整份原樣放進指定分類資料夾，不拆成概念頁、不加 `[[連結]]`、不改 frontmatter 以外的任何內容**。下面的「整理」流程只用於她明確說「整理文章」的文章。

## 「整理」流程

Tiffany 說「整理」或「整理文章」時，對 `content/文章/` 中新增或修改過的文章（可用 `git status` 判斷）：

1. **Frontmatter**：補上 `title`、`date`（YYYY-MM-DD）、`description`（一句話摘要）、`tags`。保留 `draft: true`，除非 Tiffany 說要發布。
2. **標籤**：優先沿用已存在的標籤（先列出所有文章的 tags），避免同義重複（例如「網路」和「網絡」只留一個）。每篇 2 到 5 個。標籤可用階層：`網路/路由`。
3. **概念頁**：找出文章中重要的技術概念（例如 VLAN、OSPF、Docker）。已有概念頁就更新它，在「出現在」列出這篇文章；沒有就用 `templates/概念模板.md` 的格式新增。概念頁內容要簡短、正確，並連到相關概念。
4. **連結**：在文章正文中，把每個概念第一次出現的地方改成 `[[概念名]]`（不改其他文字）。相關文章之間互相連結。
5. **紀錄**：在 `content/log.md` 加一筆：日期、處理了哪些文章、新增或更新了哪些概念頁與標籤。
6. 跑 `npx quartz build` 確認沒有錯誤，再向 Tiffany 報告改了什麼，等她審查。

## 發布

Tiffany 審查後說「發布」時：執行 `npx quartz sync`（會 commit、拉取並推送）。推送到 `v5` 分支後 GitHub Actions 會自動部署。推送前先確認她已經看過變更。
