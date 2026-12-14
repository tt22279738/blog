# 網工班學習歷程

用 Obsidian 寫作，Quartz 5 轉成網站，GitHub Pages 發布。

## 每天的寫作流程

1. **寫**：用 Obsidian 開啟 vault 資料夾 `content`（Obsidian →「開啟資料夾作為 vault」→ 選 `C:\Users\TMP-214\Desktop\devops\content`）。
   新文章：在 `文章` 資料夾新增筆記，按 `Ctrl+P` →「範本：插入範本」→「文章模板」。檔名用 `2026-12-15 標題`。
2. **整理**：在這個資料夾開 Claude Code，說「整理文章」。Claude 會依照 `CLAUDE.md` 補標籤、建立概念頁、加上 `[[連結]]`，不會改你的正文。
3. **審查**：在本地預覽網站：

   ```powershell
   npx quartz build --serve
   ```

   打開 http://localhost:8080 。在 Obsidian 也可以看關係圖（`Ctrl+G`）和反向連結。
4. **發布**：沒問題就把文章開頭的 `draft: true` 刪掉，跟 Claude 說「發布」，或自己執行：

   ```powershell
   npx quartz sync
   ```

   推送到 GitHub 後，GitHub Actions 會自動建置，約 1 到 2 分鐘後網站更新。

## 寫作語法

| 想做的事 | 寫法 |
| --- | --- |
| 連到其他頁 | `[[VLAN]]`、`[[VLAN\|顯示文字]]` |
| 標籤 | frontmatter 的 `tags:`，或正文 `#網路` |
| 草稿不發布 | frontmatter 加 `draft: true`，或放進 `private/` |
| 圖片 | 直接貼上，Obsidian 會存到 `attachments/` |
| 提示框 | `> [!tip] 標題` |

## 資料夾

- `content/文章/`：你的文章
- `content/概念/`：知識概念頁（由 Claude 維護）
- `content/templates/`：Obsidian 範本（不發布）
- `content/private/`：私人筆記（不發布）
- `quartz.config.yaml`：網站設定（標題、網址、顏色、外掛）
- `.github/workflows/deploy.yml`：自動部署到 GitHub Pages
