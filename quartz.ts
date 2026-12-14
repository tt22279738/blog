import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

// 首頁「最近的文章」只列出 文章/ 資料夾裡的文章（不含概念頁）
ExternalPlugin.RecentNotes({
  title: "最新文章",
  filter: (f) => (f.slug?.startsWith("文章/") ?? false) && !f.slug?.endsWith("/index"),
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
