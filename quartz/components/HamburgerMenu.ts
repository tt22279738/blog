import { QuartzComponent } from "./types"

// 左側「探索」分類改成漢堡選單：三條線變 X、抽屜從左邊滑入、背景變暗（動畫參考字卡程式）
const HamburgerMenu: QuartzComponent = () => null

HamburgerMenu.css = `
.ham-btn {
  display: flex; flex-direction: column; justify-content: space-between;
  width: 22px; height: 16px; flex-shrink: 0;
  background: none; border: none; padding: 0; cursor: pointer;
  position: relative; z-index: 1001;
}
.ham-btn span {
  display: block; width: 100%; height: 2px; border-radius: 2px;
  background-color: var(--darkgray);
  transition: all 0.3s ease-in-out; transform-origin: center;
}
html.ham-open .ham-btn span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
html.ham-open .ham-btn span:nth-child(2) { opacity: 0; transform: translateX(-10px); }
html.ham-open .ham-btn span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* 打開抽屜時，漢堡按鈕和網站標題這一列留在抽屜上方，不會被蓋住 */
h2.page-title { display: flex; align-items: center; gap: 0.75rem; position: relative; z-index: 1001; }

.ham-backdrop {
  position: fixed; inset: 0; z-index: 999;
  background: rgba(28, 26, 22, 0.6);
  opacity: 0; pointer-events: none; transition: opacity 0.4s ease;
}
html.ham-open .ham-backdrop { opacity: 1; pointer-events: auto; }

.explorer > .explorer-toggle { display: none !important; }
.explorer { flex: 0 0 0 !important; min-height: 0 !important; overflow: visible !important; }
.explorer > .explorer-content {
  position: fixed !important; top: 0 !important; left: 0 !important;
  width: 300px !important; max-width: 85vw !important;
  height: 100dvh !important; max-height: 100dvh !important;
  margin: 0 !important; box-sizing: border-box !important;
  padding: var(--ham-offset, 5rem) 1.25rem 2rem var(--ham-left, 1.5rem) !important;
  background-color: var(--light) !important; z-index: 1000 !important;
  box-shadow: 10px 0 30px rgba(0, 0, 0, 0.15);
  overflow-y: auto !important;
  transform: translateX(-105%) !important; visibility: hidden !important;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), visibility 0s linear 0.4s !important;
}
html.ham-open .explorer > .explorer-content {
  transform: translateX(0) !important; visibility: visible !important;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
html.ham-open, html.ham-open body { overflow: hidden; }

/* header 往上移到頂：原本左側欄與標題上方各留了 6rem 空白 */
aside.left { padding-top: 1.5rem !important; }
.center > .page-header { margin-top: 1.5rem !important; }
aside.right { padding-top: 1.5rem !important; }
/* 寬螢幕時，搜尋＋暗色模式＋閱讀模式這一列移到右上角，關係圖譜往下排 */
aside.right > .flex-component.toolbar-moved { margin-bottom: 1rem; }
/* 目錄（移到左側）美化：卡片底、左側細線、目前閱讀的段落用主色標示 */
aside.left .toc {
  margin-top: 0.5rem;
  padding: 0.9rem 0.75rem 0.75rem 0.9rem;
  border: 1px solid var(--lightgray);
  border-radius: 12px;
  background: color-mix(in srgb, var(--lightgray) 18%, transparent);
  min-height: 0;
}
aside.left .toc > .toc-header { margin: 0 0 0.6rem 0; }
aside.left .toc > .toc-header h3 {
  font-size: 0.8rem; letter-spacing: 0.12em; color: var(--gray); margin: 0;
}
aside.left .toc > .toc-header svg { width: 16px; height: 16px; color: var(--gray); }
aside.left .toc ul.toc-content {
  margin: 0; padding: 0 0.25rem 0 0; list-style: none;
  border-left: 2px solid var(--lightgray);
}
aside.left .toc ul.toc-content > li { margin: 0; }
aside.left .toc ul.toc-content > li > a {
  display: block; position: relative;
  padding: 0.28rem 0.5rem 0.28rem 0.8rem; margin-left: -2px;
  border-left: 2px solid transparent; border-radius: 0 6px 6px 0;
  font-size: 0.85rem; line-height: 1.4; color: var(--gray); opacity: 1 !important;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}
aside.left .toc ul.toc-content > li.depth-0 > a { font-weight: 600; color: var(--darkgray); }
aside.left .toc ul.toc-content > li.depth-1 > a { padding-left: 1.3rem; }
aside.left .toc ul.toc-content > li.depth-2 > a { padding-left: 2.1rem; font-size: 0.8rem; }
aside.left .toc ul.toc-content > li.depth-3 > a { padding-left: 2.9rem; font-size: 0.8rem; }
aside.left .toc ul.toc-content > li > a:hover {
  color: var(--text-accent); background: color-mix(in srgb, var(--text-accent) 10%, transparent);
}
aside.left .toc ul.toc-content > li > a.in-view {
  color: var(--text-accent); border-left-color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 8%, transparent);
}

/* 寬螢幕時，中間閱讀區往下移，讓頂端留給標題列與搜尋列，文章標題和「關係圖譜」對齊 */
@media (min-width: 1200px) {
  .center > .page-header { margin-top: 5.5rem !important; }
}

/* ===== 整體外觀美化 ===== */
::selection { background: color-mix(in srgb, var(--text-accent) 35%, transparent); }
html { scroll-behavior: smooth; }
* { scrollbar-width: thin; scrollbar-color: var(--background-modifier-border) transparent; }

/* 網站標題：漸層文字 */
h2.page-title > a {
  background: linear-gradient(90deg, var(--text-accent), color-mix(in srgb, var(--text-accent) 55%, #5ec8e6));
  -webkit-background-clip: text; background-clip: text; color: transparent !important;
  letter-spacing: 0.02em;
}

/* 文章標題與日期 */
h1.article-title { font-size: 2.1rem; font-weight: 700; letter-spacing: 0.01em; margin-bottom: 0.4rem; }
.content-meta { color: var(--text-faint) !important; font-size: 0.85rem; }

/* 內文標題：左側主色短條 */
article h2 {
  padding-left: 0.7rem; border-left: 4px solid var(--text-accent);
  line-height: 1.35;
}
article h3 { color: var(--text-normal); }

/* 連結：淡底線，滑過時變成主色 */
article a.internal, article a.external {
  text-decoration: none !important;
  border-bottom: 1px solid color-mix(in srgb, var(--text-accent) 40%, transparent);
  transition: border-color 0.2s ease, background-color 0.2s ease;
  border-radius: 2px;
}
article a.internal:hover, article a.external:hover {
  border-bottom-color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 10%, transparent);
}
article a.tag-link { border-bottom: none !important; }

/* 標籤：膠囊樣式 */
a.tag-link {
  padding: 0.12rem 0.6rem !important; border-radius: 999px !important;
  background: color-mix(in srgb, var(--text-accent) 14%, transparent) !important;
  color: var(--text-accent) !important; font-size: 0.78rem !important;
  transition: background-color 0.2s ease;
}
a.tag-link:hover { background: color-mix(in srgb, var(--text-accent) 26%, transparent) !important; }

/* 首頁「最新文章」：卡片 */
.recent-notes > h3 { font-size: 1.05rem; letter-spacing: 0.08em; color: var(--text-muted); }
.recent-notes ul.recent-ul { display: grid; gap: 0.75rem; padding: 0; }
.recent-notes li.recent-li {
  list-style: none; margin: 0 !important;
  padding: 0.9rem 1.1rem; border-radius: 12px;
  border: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.recent-notes li.recent-li:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--text-accent) 55%, transparent);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
}
.recent-notes li.recent-li h3 { margin: 0 0 0.2rem 0; font-size: 1.1rem; }
.recent-notes li.recent-li .meta { margin: 0 0 0.4rem 0; color: var(--text-faint); font-size: 0.8rem; }
.recent-notes li.recent-li ul.tags { display: flex; flex-wrap: wrap; gap: 0.35rem; padding: 0; margin: 0; }
.recent-notes li.recent-li ul.tags > li { list-style: none; margin: 0; }

/* 資料夾頁、標籤頁的文章列表 */
ul.section-ul > li.section-li {
  padding: 0.6rem 0.8rem; border-radius: 10px; transition: background-color 0.2s ease;
}
ul.section-ul > li.section-li:hover { background: var(--background-secondary); }

/* 右側欄：關係圖譜、反向連結做成卡片 */
aside.right .graph > h3, aside.right .backlinks > h3 {
  font-size: 0.8rem; letter-spacing: 0.12em; color: var(--text-muted);
}
aside.right .graph-outer { border-radius: 12px !important; border-color: var(--background-modifier-border) !important; }
aside.right .backlinks {
  padding: 0.8rem 0.9rem; border-radius: 12px;
  border: 1px solid var(--background-modifier-border);
  background: color-mix(in srgb, var(--background-secondary) 60%, transparent);
}

/* 搜尋框圓角 */
.search > .search-button { border-radius: 10px !important; }

/* 程式碼、引用、表格、圖片 */
article pre { border-radius: 10px !important; }
article blockquote {
  border-left: 4px solid var(--text-accent) !important; border-radius: 0 8px 8px 0;
  background: color-mix(in srgb, var(--text-accent) 6%, transparent); padding: 0.4rem 1rem;
}
article table { border-radius: 10px; overflow: hidden; }
article img { border-radius: 10px; }
article hr { border: none; height: 1px; background: var(--background-modifier-border); }
`

HamburgerMenu.afterDOMLoaded = `
function hamClose() { document.documentElement.classList.remove("ham-open") }
// 依漢堡按鈕的位置決定抽屜內容的起點，讓清單排在 X 下方
function hamPlace() {
  const btn = document.querySelector(".ham-btn")
  if (!btn) return
  const r = btn.getBoundingClientRect()
  const root = document.documentElement
  root.style.setProperty("--ham-offset", Math.round(r.bottom + 20) + "px")
  root.style.setProperty("--ham-left", Math.round(Math.max(r.left, 16)) + "px")
}
function hamSetup() {
  const aside = document.querySelector("aside.left")
  const title = (aside && aside.querySelector(".page-title")) || document.querySelector(".page-title")
  if (!aside || !document.querySelector(".explorer")) return
  if (title && !title.querySelector(".ham-btn")) {
    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "ham-btn"
    btn.setAttribute("aria-label", "分類選單")
    btn.innerHTML = "<span></span><span></span><span></span>"
    btn.addEventListener("click", (e) => {
      e.preventDefault()
      e.stopPropagation()
      hamPlace()
      document.documentElement.classList.toggle("ham-open")
    })
    title.prepend(btn)
  }
  if (!aside.querySelector(".ham-backdrop")) {
    const backdrop = document.createElement("div")
    backdrop.className = "ham-backdrop"
    backdrop.addEventListener("click", hamClose)
    aside.appendChild(backdrop)
  }
}
document.addEventListener("nav", () => { hamClose(); hamSetup() })
// 搜尋列：寬螢幕（右側欄在文章旁邊）時放到右側欄最上面，否則放回左側網站標題下方
const toolbarWide = window.matchMedia("(min-width: 1200px)")
function toolbarPlace() {
  const left = document.querySelector("aside.left")
  const right = document.querySelector("aside.right")
  const bar = document.querySelector("aside .flex-component")
  if (!left || !right || !bar) return
  if (toolbarWide.matches) {
    if (bar.parentElement !== right) { right.prepend(bar); bar.classList.add("toolbar-moved") }
  } else if (bar.parentElement !== left) {
    const title = left.querySelector(".page-title")
    if (title) title.after(bar); else left.prepend(bar)
    bar.classList.remove("toolbar-moved")
  }
}
// 目錄項目若含 HTML 標籤（例如 <center>Introduction</center>），只顯示文字
function tocClean() {
  document.querySelectorAll(".toc-content a").forEach((a) => {
    const t = a.textContent || ""
    if (/<[^>]+>/.test(t)) a.textContent = t.replace(/<[^>]+>/g, "").trim()
  })
}
document.addEventListener("nav", tocClean)
toolbarWide.addEventListener("change", toolbarPlace)
document.addEventListener("nav", toolbarPlace)
window.addEventListener("resize", hamPlace)
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hamClose() })
`

export default HamburgerMenu
