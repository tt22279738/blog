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
/* 網站標題不換行，手機上縮小一點，展開漢堡時才會跟 X 一起完整留在抽屜上方 */
h2.page-title > a { white-space: nowrap; }
/* 抽屜打開時，整個左側欄（抽屜所在的那一層）疊在文章內容上面，時間軸圓點等元素不會穿過來 */
html.ham-open aside.left { z-index: 1002 !important; }
@media (max-width: 800px) { h2.page-title { font-size: 1.35rem !important; } }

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
html.ham-open { overflow: hidden; }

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
  font-size: 0.95rem; line-height: 1.45; color: var(--gray); opacity: 1 !important;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}
aside.left .toc ul.toc-content > li.depth-0 > a { font-weight: 600; color: var(--darkgray); }
aside.left .toc ul.toc-content > li.depth-1 > a { padding-left: 1.3rem; }
aside.left .toc ul.toc-content > li.depth-2 > a { padding-left: 2.1rem; font-size: 0.88rem; }
aside.left .toc ul.toc-content > li.depth-3 > a { padding-left: 2.9rem; font-size: 0.88rem; }
aside.left .toc ul.toc-content > li > a:hover {
  color: var(--text-accent); background: color-mix(in srgb, var(--text-accent) 10%, transparent);
}
aside.left .toc ul.toc-content > li > a.in-view {
  color: var(--text-accent); border-left-color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 8%, transparent) !important;
}

/* 寬螢幕時，中間閱讀區往下移，讓頂端留給標題列與搜尋列，文章標題和「關係圖譜」對齊 */
@media (min-width: 1200px) {
  .center > .page-header { margin-top: 5.5rem !important; }

  /* 中間主體滿版：拿掉右側欄那一欄；有目錄的文章頁保留左邊目錄欄，其他頁面整頁都給內容 */
  .page { max-width: none !important; }
  #quartz-body {
    position: relative;
    grid-template-columns: 0 minmax(0, 1fr) !important;
    grid-template-areas:
      "grid-sidebar-left grid-header"
      "grid-sidebar-left grid-center"
      "grid-sidebar-left grid-footer" !important;
  }
  #quartz-body:has(aside.left .toc) { grid-template-columns: 300px minmax(0, 1fr) !important; }
  #quartz-body:not(:has(aside.left .toc)) > aside.left { width: 320px !important; height: auto !important; }
  #quartz-body > .center { padding: 0 clamp(3rem, 7vw, 9rem) !important; box-sizing: border-box; }
  #quartz-body:not(:has(aside.left .toc)) > .center { padding-left: clamp(4rem, 8vw, 10rem) !important; }
  #quartz-body > footer { padding: 0 clamp(3rem, 7vw, 9rem); }
  #quartz-body .center .markdown-preview-view { max-width: none !important; margin-left: 0 !important; margin-right: 0 !important; width: auto !important; }
  #quartz-body > aside.right > .flex-component { width: 320px; }
  /* 右側欄只剩右上角的按鈕列 */
  #quartz-body > aside.right {
    position: absolute !important; top: 0; right: 0;
    width: auto !important; height: auto !important; min-width: 0 !important;
    padding: 1.5rem 2rem 0 0 !important; z-index: 50;
  }
}

/* 關係圖譜改成右上角按鈕，點了跳出小視窗 */
.graph-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 30px; height: 30px; padding: 0; flex-shrink: 0;
  background: none; border: none; border-radius: 8px; cursor: pointer;
  color: var(--darkgray); transition: background-color 0.4s ease, color 0.4s ease;
}
.graph-btn:hover, html.graph-open .graph-btn {
  color: var(--text-accent); background: color-mix(in srgb, var(--text-accent) 14%, transparent);
}
.graph-btn svg { width: 20px; height: 20px; }
body .graph {
  position: fixed !important; top: 4.25rem; right: 1.5rem; z-index: 990;
  width: 380px; max-width: calc(100vw - 2rem); margin: 0 !important;
  padding: 0.9rem 1rem 1rem; box-sizing: border-box;
  background: var(--light); border: 1px solid var(--background-modifier-border);
  border-radius: 14px; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
  opacity: 0; visibility: hidden; transform: translateY(-8px) scale(0.98); transform-origin: top right;
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), visibility 0s linear 0.25s;
}
html.graph-open body .graph {
  opacity: 1; visibility: visible; transform: none;
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
body .graph > h3 { margin: 0 0 0.6rem 0; }
body .graph .graph-outer { height: 300px !important; }

/* 反向連結移到文章最下面 */
.center > .backlinks.backlinks-moved {
  margin-top: 2.5rem; padding: 1rem 1.2rem; border-radius: 12px;
  border: 1px solid var(--background-modifier-border);
  background: color-mix(in srgb, var(--background-secondary) 60%, transparent);
}

/* ===== 整體外觀美化 ===== */
::selection { background: color-mix(in srgb, var(--text-accent) 35%, transparent); }
html { scroll-behavior: smooth; }
* { scrollbar-width: thin; scrollbar-color: var(--background-modifier-border) transparent; }

/* 網站標題：漸層文字 */
h2.page-title > a {
  background: linear-gradient(90deg, var(--text-accent), var(--warm));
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
  transition: background-size 0.35s ease, color 0.25s ease;
}
/* 標籤 hover（參考按鈕特效 15）：主色從右往左填滿，文字變白 */
a.tag-link {
  background-image: linear-gradient(90deg, transparent 0 50%, var(--text-accent) 50%, var(--warm) 100%) !important;
  background-repeat: no-repeat !important;
  background-position: 0% 0% !important;
  background-size: 200% 100% !important;
  text-decoration: none !important;
}
a.tag-link:hover { background-position: 100% 0% !important; color: #fff !important; }

/* 首頁「最新文章」：沒有卡片框，文章之間用一條細的主色橫線分隔 */
.recent-notes > h3 { font-size: 1.05rem; letter-spacing: 0.08em; color: var(--text-muted); }
.recent-notes ul.recent-ul { display: block; padding: 0; margin: 0.5rem 0 0 0; }
.recent-notes li.recent-li {
  list-style: none; margin: 0 !important;
  padding: 1rem 0.25rem;
  background: transparent;
  border-bottom: 1px solid color-mix(in srgb, var(--text-accent) 40%, transparent);
  position: relative;
  transition: padding 0.3s ease, background-color 0.3s ease;
}
.recent-notes li.recent-li:first-child { border-top: 1px solid color-mix(in srgb, var(--text-accent) 40%, transparent); }
.recent-notes li.recent-li h3 { margin: 0 0 0.2rem 0; font-size: 1.1rem; }

/* hover：上下兩條亮線從左往右畫出來、底色微亮、內容右移、標題後面滑出箭頭 */
.recent-notes li.recent-li::before, .recent-notes li.recent-li::after {
  content: ""; position: absolute; left: 0; height: 2px; width: 0;
  background: linear-gradient(90deg, var(--text-accent), var(--warm));
  transition: width 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}
.recent-notes li.recent-li::before { top: -1px; }
.recent-notes li.recent-li::after { bottom: -1px; transition-delay: 0.05s; }
.recent-notes li.recent-li:hover::before, .recent-notes li.recent-li:hover::after { width: 100%; }
.recent-notes li.recent-li:hover {
  padding-left: 0.9rem;
  background: linear-gradient(90deg, color-mix(in srgb, var(--text-accent) 9%, transparent), transparent 70%);
}
.recent-notes li.recent-li h3 a { transition: color 0.25s ease; }
.recent-notes li.recent-li h3 a::after {
  content: "→"; display: inline-block; margin-left: 0.4rem;
  opacity: 0; transform: translateX(-8px);
  transition: opacity 0.25s ease, transform 0.3s ease;
}
.recent-notes li.recent-li:hover h3 a { color: var(--text-accent); }
.recent-notes li.recent-li:hover h3 a::after { opacity: 1; transform: translateX(0); }

/* 其他 hover：右上角按鈕、抽屜裡的分類、麵包屑、網站標題 */
aside .flex-component button, aside .flex-component .darkmode, aside .flex-component .readermode {
  border-radius: 8px; transition: background-color 0.2s ease, transform 0.2s ease;
}
/* 右上角工具列：圖示之間留寬一點 */
aside .flex-component:has(button.darkmode) { gap: 1.15rem !important; align-items: center; }
aside .flex-component:has(button.darkmode) > :first-child { margin-right: 0.35rem; }
/* 圖譜按鈕外框跟另外兩個圖示一樣寬，三個圖示的間距才會平均 */
aside .flex-component .graph-btn { width: 20px; }
/* 右上角圖示按鈕 hover：不加底色，只讓圖示變成主色 */
aside .flex-component button:hover, aside .flex-component .darkmode:hover, aside .flex-component .readermode:hover,
.graph-btn:hover, html.graph-open .graph-btn { background: none !important; }
aside .flex-component .readermode:hover svg { fill: var(--text-accent); }
aside .flex-component .readermode svg { transition: fill 0.4s ease; }
.search > .search-button { transition: border-color 0.2s ease, background-color 0.2s ease; }
.search > .search-button:hover { border-color: var(--text-accent) !important; }
.ham-btn { border-radius: 6px; }
.ham-btn:hover span { background-color: var(--text-accent); }
.explorer-content li > a, .explorer-content .folder-container a, .explorer-content button.folder-button {
  border-radius: 6px; transition: color 0.2s ease, background-color 0.2s ease, padding 0.2s ease;
}
.explorer-content li > a:hover, .explorer-content .folder-container:hover a {
  color: var(--text-accent) !important;
}
.explorer-content li > a:hover { padding-left: 0.3rem; }
nav.breadcrumb-container a { transition: color 0.2s ease; }
nav.breadcrumb-container a:hover { color: var(--text-accent); }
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

/* 切換外觀按鈕：滑鼠移上去，目前的圖示順時針轉一圈，轉到一半就淡出、相反的圖示淡入（月亮 ⇄ 太陽）；移開時倒著做回來 */
aside .flex-component button.darkmode svg, button.darkmode svg {
  display: block !important;
  transform-origin: 50% 50%;
  /* 移開時：轉回去的前半段就淡回原本的圖示 */
  transition: transform 0.7s cubic-bezier(0.65, 0, 0.35, 1) 0s, opacity 0.35s ease 0s, fill 0.35s ease 0s !important;
}
aside .flex-component button.darkmode:hover svg, button.darkmode:hover svg {
  transform: rotate(360deg);
  /* 移上去時：轉到一半開始交叉漸變，轉完剛好換好 */
  transition: transform 0.7s cubic-bezier(0.65, 0, 0.35, 1) 0s, opacity 0.35s ease 0.35s, fill 0.35s ease 0.35s !important;
}
/* 平常：只看得到目前外觀的圖示 */
:root[saved-theme="dark"] button.darkmode .nightIcon,
:root:not([saved-theme="dark"]) button.darkmode .dayIcon { opacity: 1; }
:root[saved-theme="dark"] button.darkmode .dayIcon,
:root:not([saved-theme="dark"]) button.darkmode .nightIcon { opacity: 0; }
/* 滑上去：轉完後換成相反的圖示，變紫色 */
:root[saved-theme="dark"] button.darkmode:hover .nightIcon,
:root:not([saved-theme="dark"]) button.darkmode:hover .dayIcon { opacity: 0; }
:root[saved-theme="dark"] button.darkmode:hover .dayIcon,
:root:not([saved-theme="dark"]) button.darkmode:hover .nightIcon { opacity: 1; fill: var(--text-accent); }

/* 文章資訊（Properties）：改成一張卡片，欄位名稱換成中文 */
details.note-properties {
  margin: 1.25rem 0 1.5rem !important; padding: 0.9rem 0.75rem 0.75rem 0.9rem !important;
  border: 1px solid var(--lightgray) !important; border-radius: 12px !important;
  background: color-mix(in srgb, var(--lightgray) 18%, transparent) !important;
}
details.note-properties > summary {
  display: flex !important; align-items: center; gap: 0.5rem; cursor: pointer;
  list-style: none; margin: 0 !important; padding: 0 !important;
  font-size: 0.8rem; letter-spacing: 0.08em; color: var(--text-muted);
}
details.note-properties > summary::-webkit-details-marker { display: none; }
details.note-properties .collapse-indicator svg {
  width: 12px; height: 12px; transition: transform 0.25s ease; color: var(--text-faint);
}
details.note-properties:not([open]) .collapse-indicator svg, details.note-properties.props-closing .collapse-indicator svg { transform: rotate(-90deg); }
details.note-properties .collapse-indicator svg { transition: transform 0.3s ease; }
.note-properties-title { font-size: 0 !important; }
.note-properties-title::before { content: "文章資訊"; font-size: 0.8rem; font-weight: 600; letter-spacing: 0.12em; color: var(--gray); }
.note-properties-count {
  font-size: 0.7rem !important; line-height: 1; padding: 0.2rem 0.45rem !important; border-radius: 999px !important; margin-left: 0.1rem;
  background: color-mix(in srgb, var(--text-accent) 16%, transparent) !important; color: var(--text-accent) !important;
}
details.note-properties[open] > summary { margin-bottom: 0.7rem !important; }
.note-properties .metadata-properties { display: flex; flex-direction: column; gap: 0.55rem; }
.note-properties-row {
  display: grid !important; grid-template-columns: 5.5rem minmax(0, 1fr) !important; align-items: start !important;
  gap: 0.75rem; padding: 0 !important; border: none !important; background: none !important;
}
.note-properties-key {
  display: flex !important; align-items: center; gap: 0.4rem; padding: 0.15rem 0 0 !important; width: auto !important; min-width: 0 !important;
  color: var(--text-muted) !important; font-size: 0.8rem; background: none !important;
}
.note-properties-key svg { width: 14px; height: 14px; color: var(--text-accent); opacity: 0.85; }
.note-properties-row[data-property-key="description"] .metadata-property-key-input,
.note-properties-row[data-property-key="tags"] .metadata-property-key-input { font-size: 0 !important; }
.note-properties-row[data-property-key="description"] .metadata-property-key-input::before { content: "摘要"; font-size: 0.8rem !important; }
.note-properties-row[data-property-key="tags"] .metadata-property-key-input::before { content: "標籤"; font-size: 0.8rem !important; }
.note-properties-value { padding: 0 !important; background: none !important; border: none !important; }
.note-properties-text { font-size: 0.92rem; line-height: 1.7; color: var(--text-normal, var(--darkgray)); }
.note-properties-list { display: flex !important; flex-wrap: wrap; gap: 0.5rem; padding: 0.1rem 0 0 0.4rem !important; border: none !important; background: none !important; }
.note-properties-list .multi-select-pill,
.note-properties-list .multi-select-pill-content {
  padding: 0 !important; margin: 0 !important; border: none !important; background: none !important; box-shadow: none !important;
}
a.note-properties-tag::before { content: "#"; opacity: 0.6; margin-right: 0.1em; }
a.note-properties-tag { font-size: 0.8rem !important; padding: 0.22rem 0.85rem !important; }
/* 跟目錄統一的簡單風格：灰色標題、灰色圖示、內容左邊一條細灰線 */
details.note-properties > summary { color: var(--gray) !important; margin-left: 0.3rem !important; }
details.note-properties > summary .collapse-indicator { position: static !important; width: auto !important; margin: 0 !important; display: flex; align-items: center; }
details.note-properties .collapse-indicator svg { width: 16px !important; height: 16px !important; color: var(--gray) !important; }
details.note-properties .note-properties-count { background: color-mix(in srgb, var(--lightgray) 60%, transparent) !important; color: var(--gray) !important; }
details.note-properties .metadata-properties { border-left: 2px solid var(--lightgray); padding-left: 0.75rem; }
details.note-properties .note-properties-key, details.note-properties .note-properties-key svg { color: var(--gray) !important; }
details.note-properties .note-properties-text { color: var(--darkgray) !important; }
/* 放在左側欄、目錄下面時：窄一點，欄位改成上下排 */
details.note-properties.props-in-side { margin: 1rem 0 0 !important; padding: 0.9rem 0.75rem 0.75rem 0.9rem !important; flex-shrink: 0; }
.props-in-side .note-properties-row { grid-template-columns: 1fr !important; gap: 0.3rem !important; }
.props-in-side .note-properties-text { font-size: 0.82rem !important; line-height: 1.6; }
.props-in-side .metadata-properties { gap: 0.75rem !important; }
.note-properties .metadata-input-longtext { -webkit-line-clamp: unset !important; line-clamp: unset !important; max-height: none !important; display: block !important; overflow: visible !important; }
/* 標題下方的日期、閱讀時間 */
.center .content-meta { color: var(--text-faint) !important; font-size: 0.82rem; letter-spacing: 0.02em; }

/* 全站連結：hover 時底線從左邊畫出來、顏色變亮；按下（active）時縮一下、變淡 */
.center a.internal:not(.tag-link):not(.anchor), .center a.external:not(.tag-link),
.center .breadcrumb-element a, aside .toc a {
  text-decoration: none !important;
  background-image: linear-gradient(currentColor, currentColor) !important;
  background-repeat: no-repeat !important; background-position: 0 100% !important;
  background-size: 0% 1.5px !important;
  transition: background-size 0.3s ease, color 0.2s ease, opacity 0.15s ease, filter 0.2s ease;
}
.center a.internal:not(.tag-link):not(.anchor):hover, .center a.external:not(.tag-link):hover,
.center .breadcrumb-element a:hover, aside .toc a:hover {
  background-size: 100% 1.5px !important;
  color: color-mix(in srgb, var(--text-accent) 70%, #fff) !important;
}
:root:not([saved-theme="dark"]) .center a.internal:not(.tag-link):not(.anchor):hover,
:root:not([saved-theme="dark"]) .center a.external:not(.tag-link):hover,
:root:not([saved-theme="dark"]) .center .breadcrumb-element a:hover,
:root:not([saved-theme="dark"]) aside .toc a:hover { color: color-mix(in srgb, var(--text-accent) 75%, #000) !important; }
a:active { opacity: 0.6; transition: opacity 0s !important; }
a.tag-link { transition: background-position 0.35s ease, color 0.25s ease, transform 0.15s ease !important; }
a.tag-link:active, button:active, .to-top:active { transform: scale(0.93) !important; }
a.tag-link { display: inline-block; }
.recent-notes li.recent-li:active { transform: scale(0.99); }
.explorer-content a:active, .explorer-content button:active { opacity: 0.6; }

/* ===== 部落格風格 ===== */
/* 閱讀排版：行距放寬、段落間距大一點，標題用襯線字 */
.center article .markdown-preview-view p, .center article li { line-height: 1.9; }
.center article .markdown-preview-view p { margin: 0.9rem 0; }
.center article h2, .center article h3 { font-family: var(--headerFont); letter-spacing: 0.02em; }
h1.article-title { font-family: var(--headerFont); font-size: 2.4rem !important; line-height: 1.35; }
.center .content-meta { display: flex; align-items: center; gap: 0.4rem; padding-bottom: 1.1rem; margin-bottom: 1.4rem !important; border-bottom: 1px dashed var(--lightgray); }
.center .content-meta::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--text-accent); opacity: 0.8; }

/* 首頁：大標題 + 簡介 + 分類膠囊按鈕 */
body[data-slug="index"] h1.article-title {
  font-size: 3rem !important; margin: 0.5rem 0 0.3rem;
  background: linear-gradient(90deg, var(--text-accent), var(--warm));
  -webkit-background-clip: text; background-clip: text; color: transparent !important;
}
body[data-slug="index"] .center .content-meta { display: none !important; }
body[data-slug="index"] article .el-p:first-child p {
  font-size: 1.15rem; color: var(--gray); margin: 0.4rem 0 1.4rem;
}
body[data-slug="index"] article ul.home-chips {
  display: flex !important; flex-wrap: wrap; gap: 0.6rem; padding: 0 !important; margin: 0 0 2.2rem !important; list-style: none !important;
}
body[data-slug="index"] article ul.home-chips > li {
  margin: 0 !important; padding: 0.4rem 1rem !important; border: 1px solid var(--lightgray) !important; border-radius: 999px !important; list-style: none !important;
  font-size: 0.9rem; color: var(--gray); background: color-mix(in srgb, var(--lightgray) 18%, transparent) !important;
  transition: border-color 0.25s ease, transform 0.25s ease, background-color 0.25s ease;
}
body[data-slug="index"] article ul.home-chips > li::marker, body[data-slug="index"] article ul.home-chips > li::before { content: none !important; display: none !important; }
body[data-slug="index"] article ul.home-chips > li:hover {
  border-color: var(--text-accent) !important; transform: translateY(-2px);
  background: color-mix(in srgb, var(--text-accent) 8%, transparent) !important;
}
body[data-slug="index"] article ul.home-chips > li a { font-weight: 600; }
body[data-slug="index"] article ul.home-chips .list-bullet { display: none !important; }

/* 首頁「學習歷程」時間軸 */
body[data-slug="index"] .timeline-heading h2, body[data-slug="index"] h2.timeline-heading {
  font-size: 1.3rem !important; letter-spacing: 0.08em; margin: 0.5rem 0 1rem !important;
}
body[data-slug="index"] article ul.timeline {
  list-style: none !important; padding: 1.2rem 1.4rem 1.2rem 1rem !important; margin: 0 0 2.5rem !important;
  isolation: isolate !important;
  border: 1px solid var(--lightgray) !important; border-radius: 14px !important;
  background: color-mix(in srgb, var(--lightgray) 14%, transparent) !important;
}
body[data-slug="index"] article ul.timeline > li {
  display: grid !important; grid-template-columns: 5.6rem 1.75rem minmax(0, 1fr) !important; align-items: start !important;
  position: relative; margin: 0 !important; padding: 0 0 1.15rem !important; list-style: none !important;
}
body[data-slug="index"] article ul.timeline > li:last-child { padding-bottom: 0 !important; }
body[data-slug="index"] article ul.timeline > li::marker { content: none; }
/* 直線：每個項目從圓點往下畫到下一個圓點 */
body[data-slug="index"] article ul.timeline > li:not(:last-child)::after {
  content: ""; position: absolute; left: calc(5.6rem + 0.875rem - 1px); top: 1.1rem; bottom: -0.2rem;
  width: 2px; background: color-mix(in srgb, var(--text-accent) 35%, var(--lightgray));
}
.timeline .tl-date {
  font-family: var(--headerFont); font-weight: 700; font-size: 0.95rem; color: var(--text-accent);
  text-align: right; padding-top: 0.1rem; white-space: nowrap;
}
.timeline .tl-dot {
  justify-self: center; margin-top: 0.42rem; width: 12px; height: 12px; border-radius: 50%;
  background: var(--light); border: 2px solid var(--text-accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--text-accent) 15%, transparent);
  position: relative; z-index: 1; transition: transform 0.25s ease, background-color 0.25s ease;
}
.timeline > li:hover .tl-dot { transform: scale(1.25); background: var(--text-accent); }
.timeline .tl-body { line-height: 1.75; color: var(--darkgray); font-size: 0.95rem; }
.timeline .tl-cat {
  display: inline-block; margin-right: 0.5rem; padding: 0.05rem 0.6rem; border-radius: 999px;
  font-size: 0.75rem; font-weight: 600; vertical-align: 0.1em;
  color: var(--text-accent); background: color-mix(in srgb, var(--text-accent) 14%, transparent);
}
.timeline > li.tl-future .tl-dot { border-style: dashed; box-shadow: none; }
.timeline > li.tl-future .tl-date, .timeline > li.tl-future .tl-body { color: var(--gray); opacity: 0.75; }
.timeline > li.tl-future .tl-cat { color: var(--gray); background: color-mix(in srgb, var(--lightgray) 50%, transparent); }
@media (max-width: 600px) {
  body[data-slug="index"] article ul.timeline > li { grid-template-columns: 4.6rem 1.4rem minmax(0, 1fr) !important; }
  body[data-slug="index"] article ul.timeline > li:not(:last-child)::after { left: calc(4.6rem + 0.7rem - 1px); }
}

/* 文章列表：標題下面多一行摘要、日期放在摘要下面 */
.recent-notes .recent-excerpt {
  margin: 0.2rem 0 0.35rem; font-size: 0.9rem; line-height: 1.7; color: var(--gray);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.recent-notes li.recent-li h3 { font-family: var(--headerFont); font-size: 1.25rem; }
.recent-notes > h3 { font-family: var(--headerFont); font-size: 1.3rem !important; letter-spacing: 0.08em; }

/* 頁尾：置中、上面一條細線 */
footer[data-quartz-component="Footer"] {
  text-align: center; margin-top: 4rem !important; padding-top: 1.6rem !important; padding-bottom: 2rem !important;
  border-top: 1px solid var(--lightgray); color: var(--gray); font-size: 0.85rem;
}
footer[data-quartz-component="Footer"]::before {
  content: "網工班學習歷程 · 記錄學習的每一步"; display: block; margin-bottom: 0.4rem;
  font-family: var(--headerFont); font-size: 1rem; color: var(--darkgray); letter-spacing: 0.06em;
}
footer[data-quartz-component="Footer"] ul { justify-content: center; padding: 0; }

/* 下拉選單統一效果：文章資訊和目錄展開／收合時高度順順地滑開、滑回（純 CSS，瀏覽器自己算高度，不會卡）
   漢堡裡的分類資料夾本來就有 0.3 秒的滑動，這裡把時間和曲線調成一樣 */
details.note-properties { interpolate-size: allow-keywords !important; }
aside.left .toc ul.toc-content { interpolate-size: allow-keywords !important; }
details.note-properties::details-content {
  height: 0; overflow: hidden; opacity: 0;
  transition: height 0.32s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.25s ease, content-visibility 0.32s allow-discrete;
}
details.note-properties[open]::details-content { height: auto; opacity: 1; }
details.note-properties > summary { transition: margin-bottom 0.32s cubic-bezier(0.2, 0.8, 0.2, 1); }
aside.left .toc ul.toc-content.overflow {
  transition: height 0.32s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.25s ease, visibility 0.32s allow-discrete, margin 0.32s ease !important;
}
aside.left .toc ul.toc-content.overflow.collapsed { opacity: 0; }
.explorer .folder-outer { transition: grid-template-rows 0.32s cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0.32s ease !important; }
/* 文章資訊、目錄的標題：字更清楚；文章資訊的箭頭跟目錄同款、放在標題右邊；數字推到最右邊並對齊，展開時隱藏 */
aside.left .toc > .toc-header h3, .note-properties-title::before {
  font-size: 0.88rem !important; font-weight: 600 !important; letter-spacing: 0.12em !important; color: color-mix(in srgb, var(--darkgray) 55%, var(--gray)) !important;
}
aside.left .toc > .toc-header svg.fold { margin-left: 0.5rem !important; opacity: 1 !important; color: color-mix(in srgb, var(--darkgray) 55%, var(--gray)) !important; }
details.note-properties > summary { gap: 0 !important; line-height: 1.2 !important; }
details.note-properties > summary .note-properties-title { order: 1 !important; }
details.note-properties > summary .collapse-indicator { order: 2 !important; opacity: 1 !important; margin-left: 0.5rem !important; }
details.note-properties .collapse-indicator svg { width: 16px !important; height: 16px !important; color: color-mix(in srgb, var(--darkgray) 55%, var(--gray)) !important; }
/* 點了不要出現外框和反白；用鍵盤 Tab 切過來時才顯示淡淡的提示 */
details.note-properties > summary, aside.left .toc > .toc-header { user-select: none; -webkit-tap-highlight-color: transparent; }
details.note-properties > summary:focus, aside.left .toc > .toc-header:focus { outline: none !important; box-shadow: none !important; }
details.note-properties > summary:focus-visible, aside.left .toc > .toc-header:focus-visible { outline: 1px dashed color-mix(in srgb, var(--gray) 50%, transparent) !important; outline-offset: 4px; border-radius: 6px; }
details.note-properties > summary .note-properties-count {
  order: 3 !important; margin-left: auto !important; margin-right: 0.15rem;
  display: inline-flex !important; align-items: center !important; justify-content: center !important; min-width: 1.4rem !important; height: 1.25rem !important;
  transition: opacity 0.25s ease, transform 0.25s ease !important;
}
details.note-properties[open] > summary .note-properties-count { opacity: 0 !important; transform: scale(0.6) !important; pointer-events: none; }
/* 漢堡抽屜的分類項目：資料夾列跟文章列一樣高，hover 底色改淡、圓角改小，不會像一個粗框 */
.explorer .folder-container > div, .explorer .folder-container .folder-button, .explorer .folder-container .folder-title {
  height: auto !important; line-height: 1.3 !important; min-height: 0 !important;
}
.explorer .folder-container, .explorer a.nav-file-title { border-radius: 4px !important; }
.explorer .folder-container:hover, .explorer a.nav-file-title:hover {
  background-color: color-mix(in srgb, var(--lightgray) 35%, transparent) !important;
}
/* 首頁最新文章：維持原本的上下框線 hover，整個區塊都能點進文章；tag 可以單獨點 */
.recent-notes li.recent-li { cursor: pointer; }
.recent-notes li.recent-li ul.tags a.tag-link { position: relative; z-index: 1; cursor: pointer; }
.recent-notes li.recent-li ul.tags a.tag-link:hover { transform: translateY(-1px); }
.recent-notes li.recent-li ul.tags a.tag-link:active { transform: scale(0.93) !important; }
/* ===== 配色：科技風（終端機綠）。主色終端機綠、輔色青綠只用在漸層；深色底接近終端機的深藍黑，日期和標籤用等寬字 ===== */
:root, body {
  --accent-h: 137 !important; --accent-s: 66% !important; --accent-l: 30% !important;
  --secondary: #1a7f37 !important; --tertiary: #0e7490 !important;
  --warm: #0e7490; --gold: #1a7f37;
  --light: #f6f8fa !important; --lightgray: #d8dee4 !important;
  --gray: #6e7781 !important; --darkgray: #3d444d !important; --dark: #1f2328 !important;
  --highlight: rgba(26, 127, 55, 0.08) !important; --textHighlight: #3fb95044 !important;
}
:root[saved-theme="dark"], :root[saved-theme="dark"] body {
  --accent-l: 55% !important;
  --secondary: #3fb950 !important; --tertiary: #2dd4bf !important;
  --warm: #2dd4bf; --gold: #3fb950;
  --light: #0d1117 !important; --lightgray: #232a33 !important;
  --gray: #7d8590 !important; --darkgray: #c9d1d9 !important; --dark: #e6edf3 !important;
  --highlight: rgba(63, 185, 80, 0.08) !important; --textHighlight: #3fb95033 !important;
}
:root, body { --text-accent: var(--secondary) !important; --interactive-accent: var(--secondary) !important; --color-accent: var(--secondary) !important; --background-primary: var(--light) !important; }
h2.page-title > a, body[data-slug="index"] h1.article-title { background-image: linear-gradient(90deg, var(--secondary) 0%, var(--tertiary) 100%) !important; }
/* 背景淡淡的網格線，像電路板／終端機 */
body {
  background-image:
    linear-gradient(color-mix(in srgb, var(--secondary) 5%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in srgb, var(--secondary) 5%, transparent) 1px, transparent 1px) !important;
  background-size: 32px 32px !important; background-attachment: fixed;
}
/* 日期、標籤、時間軸分類用等寬字，看起來像程式碼 */
.timeline .tl-date, .timeline .tl-cat, a.tag-link, .recent-notes li.recent-li .meta, .content-meta, .note-properties-count {
  font-family: var(--codeFont), "IBM Plex Mono", monospace !important;
}
.timeline .tl-date { color: var(--secondary) !important; letter-spacing: 0.02em; }
.timeline .tl-cat { border: 1px solid color-mix(in srgb, var(--secondary) 35%, transparent); background: transparent !important; border-radius: 4px !important; }
a.tag-link { border-radius: 4px !important; }
/* 主色的發光感（只在深色模式） */
:root[saved-theme="dark"] .timeline > li:hover .tl-dot { box-shadow: 0 0 0 4px color-mix(in srgb, var(--secondary) 20%, transparent), 0 0 12px var(--secondary) !important; }
:root[saved-theme="dark"] h2.page-title > a, :root[saved-theme="dark"] body[data-slug="index"] h1.article-title { filter: drop-shadow(0 0 14px color-mix(in srgb, var(--secondary) 35%, transparent)); }
::selection { background: color-mix(in srgb, var(--secondary) 30%, transparent); }
/* 淺色模式文字對比：摘要、日期、次要文字加深，看得比較清楚 */
:root:not([saved-theme="dark"]) body { --text-faint: #6e7781 !important; --text-muted: #57606a !important; }
:root:not([saved-theme="dark"]) .recent-notes .recent-excerpt { color: #4b535c !important; }
:root:not([saved-theme="dark"]) .recent-notes li.recent-li .meta, :root:not([saved-theme="dark"]) .content-meta { color: #6e7781 !important; opacity: 1 !important; }
/* 文章資訊整塊拿掉；標籤改放在標題下面日期那一行的右邊 */
details.note-properties { display: none !important; }
.meta-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
.meta-row > .content-meta { margin: 0 !important; padding-bottom: 0 !important; border-bottom: none !important; }
.meta-row { padding-bottom: 1.1rem; margin-bottom: 1rem; border-bottom: 1px dashed var(--lightgray); }
.meta-row > .meta-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; justify-content: flex-end; margin-left: auto; }
.meta-row > .meta-tags a.tag-link { font-size: 0.8rem; padding: 0.15rem 0.6rem; }
/* 目錄常駐展開、不能收起；固定高度，太長就出現捲軸 */
aside.left .toc > .toc-header { pointer-events: none; cursor: default; }
aside.left .toc > .toc-header svg.fold { display: none !important; }
aside.left .toc ul.toc-content, aside.left .toc ul.toc-content.collapsed {
  visibility: visible !important; opacity: 1 !important; height: auto !important;
  max-height: min(72vh, 40rem) !important; overflow-y: auto !important; overscroll-behavior: contain;
  margin: 0 !important; padding-right: 0.3rem !important;
  mask-image: none !important; -webkit-mask-image: none !important;
  scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--secondary) 45%, transparent) transparent;
}
aside.left .toc ul.toc-content::after { display: none !important; }
aside.left .toc ul.toc-content::-webkit-scrollbar { width: 6px; }
aside.left .toc ul.toc-content::-webkit-scrollbar-thumb { background: color-mix(in srgb, var(--secondary) 45%, transparent); border-radius: 3px; }
aside.left .toc ul.toc-content::-webkit-scrollbar-track { background: transparent; }
/* 目錄拿掉卡片底色和外框 */
aside.left .toc { background: none !important; border: none !important; padding: 0.4rem 0 0 0.2rem !important; border-radius: 0 !important; }
/* 漢堡裡的分類：展開／收合改成跟原本下拉選單一樣的滑動＋淡入淡出 */
html body .explorer .explorer-content .folder-outer, html body .explorer .explorer-content .folder-outer:not(.open) { display: grid !important; }
html body .explorer .explorer-content .folder-outer > ul { opacity: 1; transition: opacity 0.25s ease, transform 0.32s cubic-bezier(0.2, 0.8, 0.2, 1); }
html body .explorer .explorer-content .folder-outer:not(.open) > ul { opacity: 0; transform: translateY(-6px); }
/* 漢堡目錄樣式：層級用淡綠色引導線、資料夾粗體、文章前加小圓點、目前所在頁面亮起來、最下面的頁面用分隔線隔開 */
.explorer-content ul.nav-folder-children {
  border-left: 1px solid color-mix(in srgb, var(--text-accent) 22%, transparent) !important;
  margin-left: 0.45rem !important; padding-left: 0.5rem !important;
}
.explorer-content .nav-folder-title .folder-icon { color: var(--text-accent) !important; opacity: 0.7; }
.explorer-content .nav-folder-title .folder-title { font-weight: 600 !important; letter-spacing: 0.02em; }
.explorer-content .explorer-ul > li.nav-folder > .nav-folder-title .folder-title { font-size: 1rem !important; }
.explorer-content li.nav-folder { margin-top: 0.1rem; }
.explorer-content a.nav-file-title {
  display: flex !important; align-items: center !important; font-size: 0.9rem !important;
  padding: 0.22rem 0.45rem !important; color: color-mix(in srgb, var(--darkgray) 80%, var(--gray)) !important;
}
.explorer-content a.nav-file-title::before {
  content: ""; flex: none; width: 5px; height: 5px; margin-right: 0.55rem; border-radius: 50%;
  background: currentColor; opacity: 0.35; transition: opacity 0.2s ease, box-shadow 0.2s ease;
}
.explorer-content a.nav-file-title:hover { padding-left: 0.7rem !important; color: var(--text-accent) !important; }
.explorer-content a.nav-file-title:hover::before { opacity: 0.9; }
.explorer-content a.nav-file-title.ham-current {
  color: var(--text-accent) !important; font-weight: 600;
  background-color: color-mix(in srgb, var(--text-accent) 12%, transparent) !important;
}
.explorer-content a.nav-file-title.ham-current::before { opacity: 1; box-shadow: 0 0 6px var(--text-accent); }
.explorer-content .nav-folder-title.ham-current .folder-title { color: var(--text-accent) !important; }
.explorer-content .explorer-ul > li.nav-folder + li.nav-file {
  margin-top: 0.7rem; padding-top: 0.7rem; border-top: 1px solid var(--lightgray);
}
/* ===== 手機、平板排版 ===== */
@media (max-width: 800px) {
  /* 右上角工具列：搜尋只留放大鏡，圖示間距縮小，全部擠得進一行 */
  aside .flex-component:has(button.darkmode) { gap: 0.55rem !important; }
  aside .flex-component:has(button.darkmode) > :first-child { margin-right: 0 !important; }
  .search > .search-button { width: auto !important; min-width: 0 !important; padding: 0.35rem !important; border: none !important; background: none !important; }
  .search > .search-button > p { display: none !important; }
  .search > .search-button svg { width: 20px; height: 20px; }
  h2.page-title { font-size: 1.2rem !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  /* 網格背景改成跟著捲動，手機上捲動和切換外觀比較不卡 */
  body { background-attachment: scroll !important; }
  /* 標籤那一行：太窄時標籤換到下一行靠左 */
  .meta-row > .meta-tags { margin-left: 0; justify-content: flex-start; }
  /* 文章內容：圖表、表格、程式碼可以左右滑，不撐破版面 */
  article pre, article table, article .mermaid, article svg { max-width: 100%; }
  article table { display: block; overflow-x: auto; }
  article pre { overflow-x: auto; }
  body[data-slug="index"] h1.article-title { font-size: 2.2rem !important; }
}
@media (max-width: 480px) {
  .center { padding-left: 1rem !important; padding-right: 1rem !important; }
  body[data-slug="index"] h1.article-title { font-size: 1.9rem !important; }
  .timeline .tl-body { font-size: 0.9rem; }
}
/* 觸控裝置沒有滑鼠：切換外觀按鈕不做旋轉的 hover 效果，避免點完卡在轉一半 */
@media (hover: none) {
  aside .flex-component button.darkmode:hover svg, button.darkmode:hover svg { transform: none !important; }
  :root[saved-theme="dark"] button.darkmode:hover .nightIcon, :root:not([saved-theme="dark"]) button.darkmode:hover .dayIcon { opacity: 1 !important; }
  :root[saved-theme="dark"] button.darkmode:hover .dayIcon, :root:not([saved-theme="dark"]) button.darkmode:hover .nightIcon { opacity: 0 !important; }
}
/* 滑鼠游標的綠色亂碼雨：游標經過的地方掉下一串字元，往下掉並淡出 */
.code-rain { position: fixed; inset: 0; pointer-events: none; z-index: 9999; overflow: hidden; }
.code-rain > span {
  position: absolute; top: 0; left: 0; pointer-events: none; user-select: none;
  font-family: var(--codeFont), "IBM Plex Mono", monospace; font-size: 14px; font-weight: 600; line-height: 1;
  color: var(--secondary); will-change: transform, opacity;
  animation: code-fall var(--dur, 900ms) linear forwards;
}
.code-rain > span.head { --op: 0.45; color: color-mix(in srgb, var(--secondary) 70%, #fff); }
:root[saved-theme="dark"] .code-rain > span { text-shadow: 0 0 3px color-mix(in srgb, var(--secondary) 40%, transparent); }
@keyframes code-fall {
  0% { opacity: var(--op, 0.3); translate: 0 0; }
  100% { opacity: 0; translate: 0 var(--fall, 70px); }
}
@media (hover: none), (prefers-reduced-motion: reduce) { .code-rain { display: none; } }
/* 左側欄是透明的一長條，會蓋住資料夾頁、標籤頁的文章列表：讓空白處點得穿，只有裡面的東西（標題、目錄、漢堡）可以點 */
aside.left { pointer-events: none !important; }
aside.left > *:not(.ham-backdrop) { pointer-events: auto; }
html.ham-open aside.left > .ham-backdrop { pointer-events: auto !important; }
/* HackMD 筆記裡拼錯的 <sytle> 區塊會被當成文字顯示：藏起來（不改原本的 md 檔） */
article sytle { display: none !important; }
/* 標籤：字放大、中文改用黑體（等寬字沒有中文，會退回細明體看不清楚），拿掉列表圓點 */
a.tag-link {
  font-family: "IBM Plex Mono", "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", sans-serif !important;
  font-size: 0.9rem !important; font-weight: 600 !important;
  padding: 0.22rem 0.7rem !important; letter-spacing: 0.02em;
}
ul.tags > li { list-style: none !important; }
ul.tags > li::marker { content: none; }

/* 文章列表右邊的標籤：橫著排、排滿才換行，字小一點 */
ul.section-ul > li.section-li > .section > ul.tags {
  display: flex !important; flex-wrap: wrap; gap: 0.3rem; align-content: flex-start;
}
ul.section-ul > li.section-li > .section > ul.tags > li { margin: 0 !important; }
ul.section-ul > li.section-li > .section > ul.tags a.tag-link { font-size: 0.8rem !important; padding: 0.15rem 0.5rem !important; }

/* 開機畫面：每次瀏覽第一次進站跑一下終端機訊息（約 3 秒，點一下或按鍵可略過） */
html.boot-pending body > *:not(.boot-screen) { visibility: hidden; }
.boot-screen {
  position: fixed; inset: 0; z-index: 10000; display: flex; align-items: center; justify-content: center;
  background: var(--light); cursor: pointer; transition: opacity 0.35s ease;
}
.boot-screen.out { opacity: 0; pointer-events: none; }
.boot-screen pre {
  margin: 0; padding: 0; background: none !important; border: none !important; box-shadow: none !important;
  font-family: "IBM Plex Mono", "Microsoft JhengHei", monospace; font-size: 15px; line-height: 1.8;
  color: var(--darkgray); white-space: pre; min-width: min(30rem, 90vw);
}
.boot-screen .ok { color: var(--secondary); font-weight: 700; }
.boot-screen .hi { color: var(--secondary); font-weight: 700; }
.boot-screen .cur { display: inline-block; width: 0.6em; height: 1.1em; vertical-align: -0.2em; background: var(--secondary); animation: boot-blink 0.8s steps(1) infinite; }
.boot-screen .skip { position: absolute; bottom: 1.5rem; font-size: 12px; color: var(--gray); font-family: "IBM Plex Mono", monospace; }
@keyframes boot-blink { 50% { opacity: 0; } }
@media (max-width: 600px) { .boot-screen pre { font-size: 13px; } }

/* 首頁打字機標題：一個字一個字打出來，後面跟著閃爍的方塊游標 */
h1.article-title .tw-cursor {
  display: inline-block; width: 0.5em; height: 0.95em; margin-left: 0.12em; vertical-align: -0.08em;
  background: var(--secondary); -webkit-text-fill-color: initial; animation: tw-blink 1s steps(1) infinite;
}
@keyframes tw-blink { 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { h1.article-title .tw-cursor { animation: none; } }

/* 搜尋改成終端機視窗：上方標題列、$ grep 提示、等寬字、結果像指令輸出 */
.search-prompt, .search-preview {
  border: 1px solid color-mix(in srgb, var(--secondary) 35%, transparent) !important;
  border-radius: 8px !important; overflow: hidden;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(0, 0, 0, 0.2) !important;
}
.term-bar {
  display: flex; align-items: center; gap: 0.4rem; padding: 0.5rem 0.75rem;
  background: color-mix(in srgb, var(--secondary) 8%, var(--light));
  border-bottom: 1px solid color-mix(in srgb, var(--secondary) 20%, transparent);
  font-family: "IBM Plex Mono", monospace; font-size: 12px; color: var(--gray); user-select: none;
}
.term-bar i { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
.term-bar i:nth-child(1) { background: #ff5f56; } .term-bar i:nth-child(2) { background: #ffbd2e; } .term-bar i:nth-child(3) { background: #27c93f; }
.term-bar span { flex: 1; text-align: center; margin-right: 3rem; }
.term-line { display: flex; align-items: center; gap: 0.6rem; padding: 0 0.9rem; }
.term-ps { font-family: "IBM Plex Mono", monospace; font-size: 15px; font-weight: 600; color: var(--secondary); white-space: nowrap; user-select: none; }
.term-ps b { color: var(--gray); font-weight: 400; }
.term-line .search-bar {
  flex: 1; border: none !important; background: transparent !important; box-shadow: none !important; padding-left: 0 !important;
  font-family: "IBM Plex Mono", "Microsoft JhengHei", monospace !important; font-size: 15px !important;
  color: var(--dark) !important; caret-color: var(--secondary); caret-shape: block;
}
.term-line .search-bar::placeholder { color: var(--gray); opacity: 0.7; }
.search-prompt .results-container { font-family: "IBM Plex Mono", "Microsoft JhengHei", monospace; }
.search-prompt .result-card {
  border-radius: 0 !important; border-left: 2px solid transparent !important; padding-left: 0.9rem !important;
}
.search-prompt .result-card .card-title::before { content: "./"; color: var(--gray); font-weight: 400; }
.search-prompt .result-card .card-title { font-size: 14px !important; }
.search-prompt .result-card .card-description { font-size: 12px !important; color: var(--gray) !important; }
.search-prompt .result-card.focus, .search-prompt .result-card:hover {
  background: color-mix(in srgb, var(--secondary) 10%, transparent) !important;
  border-left-color: var(--secondary) !important;
}
.search-prompt .result-card.focus .card-title::before { content: "> "; color: var(--secondary); font-weight: 700; }
.search-prompt .highlight { background: color-mix(in srgb, var(--secondary) 28%, transparent) !important; color: inherit !important; border-radius: 2px; }

/* 圖片點開放大 */
article img { cursor: zoom-in; }
.img-zoom { position: fixed; inset: 0; z-index: 3000; display: flex; align-items: center; justify-content: center; overflow: auto; background: color-mix(in srgb, var(--light) 96%, transparent); backdrop-filter: blur(6px); opacity: 0; transition: opacity 0.2s; cursor: zoom-out; }
.img-zoom.show { opacity: 1; }
.img-zoom img { max-width: 96vw; max-height: 90vh; border-radius: 8px; box-shadow: 0 8px 40px rgba(0,0,0,0.45); cursor: zoom-in; }
.img-zoom.full { align-items: flex-start; justify-content: flex-start; }
.img-zoom.full img { max-width: none; max-height: none; width: min(2600px, 220vw); margin: 2rem; cursor: zoom-out; }
.img-zoom .zoom-hint { position: fixed; bottom: 1rem; left: 50%; transform: translateX(-50%); font-family: "IBM Plex Mono", "Microsoft JhengHei", sans-serif; font-size: 0.8rem; color: var(--darkgray); background: var(--light); border: 1px solid var(--lightgray); border-radius: 999px; padding: 0.25rem 0.8rem; pointer-events: none; }
.img-zoom .zoom-close { position: fixed; top: 0.8rem; right: 1rem; width: 2.4rem; height: 2.4rem; border-radius: 50%; border: 1px solid var(--lightgray); background: var(--light); color: var(--dark); font-size: 1.3rem; cursor: pointer; }
/* 網站標題 hover：漸層流動＋游標閃爍；按下：像按鍵一樣往下壓並閃一下 */
h2.page-title > a {
  background-size: 200% 100% !important;
  background-position: 0% 50%;
  transition: background-position 0.6s ease, filter 0.25s ease, transform 0.12s ease;
  display: inline-block;
}
h2.page-title > a::after {
  content: ""; display: inline-block; width: 0.5em; height: 0.95em; margin-left: 0.18em;
  vertical-align: -0.1em; background: var(--secondary); opacity: 0; border-radius: 1px;
}
h2.page-title > a:hover { background-position: 100% 50%; filter: brightness(1.2) drop-shadow(0 0 8px color-mix(in srgb, var(--secondary) 55%, transparent)) !important; }
h2.page-title > a:hover::after { animation: title-cursor 1s steps(1) infinite; }
h2.page-title > a:active { transform: translateY(2px) scale(0.97); filter: brightness(1.6) drop-shadow(0 0 16px color-mix(in srgb, var(--secondary) 85%, transparent)) !important; transition-duration: 0.05s; }
h2.page-title > a:active::after { opacity: 1; animation: none; }
h2.page-title > a:focus-visible { outline: 1px dashed var(--secondary); outline-offset: 4px; }
@keyframes title-cursor { 0% { opacity: 1; } 50% { opacity: 0; } }
@media (hover: none) { h2.page-title > a:hover::after { animation: none; } }
/* 切換外觀的整頁轉場：關掉預設的淡入淡出，改由 JS 做上下刷過 */
::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
::view-transition-new(root) { z-index: 2; }
::view-transition-old(root) { z-index: 1; }

/* 右下角「回到最上層」按鈕（hover 參考按鈕特效 3：漸層底消失，四邊的線依序畫出來） */
.to-top {
  position: fixed; right: 1.5rem; bottom: 1.5rem; z-index: 900;
  width: 48px; height: 48px; padding: 0; border: none; border-radius: 10px;
  color: #fff; cursor: pointer;
  background: linear-gradient(0deg, var(--text-accent), var(--warm));
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.3);
  opacity: 0; visibility: hidden; transform: translateY(16px);
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0s linear 0.3s, background 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
}
.to-top.show {
  opacity: 1; visibility: visible; transform: translateY(0);
  transition: opacity 0.3s ease, transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
}
.to-top > span { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
.to-top svg { width: 22px; height: 22px; transition: transform 0.3s ease; }
.to-top::before, .to-top::after, .to-top > span::before, .to-top > span::after {
  content: ""; position: absolute; background: var(--text-accent); transition: all 0.3s ease;
}
.to-top::before { right: 0; top: 0; width: 2px; height: 0; }
.to-top::after { right: 0; top: 0; height: 2px; width: 0; }
.to-top > span::before { left: 0; bottom: 0; width: 2px; height: 0; }
.to-top > span::after { left: 0; bottom: 0; height: 2px; width: 0; }
.to-top:hover {
  background: color-mix(in srgb, var(--light) 85%, transparent); color: var(--text-accent);
  box-shadow: none; border-radius: 0;
}
.to-top:hover::before, .to-top:hover > span::before { height: 100%; }
.to-top:hover::after, .to-top:hover > span::after { width: 100%; }
.to-top:hover svg { transform: translateY(-3px); }
`


// 開機畫面：還沒跑過、而且沒開「減少動態效果」才跑；先把頁面藏起來，避免閃一下
HamburgerMenu.beforeDOMLoaded = `
try {
  if (!sessionStorage.getItem("booted") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("boot-pending")
    setTimeout(() => document.documentElement.classList.remove("boot-pending"), 4000)
  }
} catch (e) {}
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

// 關係圖譜：右上角按鈕，點了跳出小視窗；反向連結移到文章最下面
function graphClose() { document.documentElement.classList.remove("graph-open") }
// 「文章資訊」卡片：有左側欄時移到目錄下面，手機（沒有左側欄）放回文章裡
function propsPlace() {
  const card = document.querySelector("details.note-properties")
  if (!card) return
  if (!card.__home) card.__home = { parent: card.parentElement, next: card.nextSibling }
  const toc = document.querySelector("aside.left .toc")
  const sideVisible = toc && toc.offsetParent !== null && window.innerWidth > 800
  if (sideVisible) {
    const holder = toc.closest("aside.left > *") || toc
    if (card.nextElementSibling !== holder) holder.before(card)
    card.classList.add("props-in-side")
  } else if (card.classList.contains("props-in-side")) {
    card.__home.parent.insertBefore(card, card.__home.next)
    card.classList.remove("props-in-side")
  }
}
// 文章資訊的箭頭換成跟目錄一樣的線條箭頭
function propsArrow() {
  const ind = document.querySelector("details.note-properties > summary .collapse-indicator")
  if (!ind || ind.dataset.tocArrow) return
  ind.dataset.tocArrow = "1"
  ind.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="fold"><polyline points="6 9 12 15 18 9"></polyline></svg>'
}
document.addEventListener("nav", propsArrow)
// 滑鼠游標的綠色亂碼雨（只在有滑鼠的裝置、沒有開「減少動態效果」時）
function codeRainSetup() {
  if (window.__codeRain) return
  window.__codeRain = true
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789ABCDEF<>/{}$#"
  const box = document.createElement("div")
  box.className = "code-rain"
  box.setAttribute("aria-hidden", "true")
  document.body.appendChild(box)
  let lastT = 0, lastX = -99, lastY = -99
  const drop = (x, y, head) => {
    if (box.childElementCount > 70) box.firstElementChild.remove()
    const s = document.createElement("span")
    s.textContent = chars[Math.floor(Math.random() * chars.length)]
    if (head) s.className = "head"
    s.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)"
    s.style.setProperty("--fall", Math.round(45 + Math.random() * 60) + "px")
    s.style.setProperty("--dur", Math.round(650 + Math.random() * 500) + "ms")
    s.addEventListener("animationend", () => s.remove())
    box.appendChild(s)
  }
  document.addEventListener("mousemove", (e) => {
    const now = performance.now()
    const d = Math.hypot(e.clientX - lastX, e.clientY - lastY)
    if (now - lastT < 75 || d < 24) return
    lastT = now; lastX = e.clientX; lastY = e.clientY
    const x = e.clientX + 8 + (Math.random() * 10 - 5), y = e.clientY + 10
    drop(x, y, true)
    // 偶爾在旁邊多掉一顆，看起來比較像一串雨
    if (Math.random() < 0.15) setTimeout(() => drop(x, y + 14, false), 60)
    idleStart()
  }, { passive: true })
  // 滑鼠停下來之後，原地繼續掉亂碼約 2.5 秒，越後面越稀疏
  let moveAt = 0, idleTimer = 0
  const idleStart = () => {
    moveAt = performance.now()
    if (idleTimer) return
    idleTimer = setInterval(() => {
      const t = performance.now() - moveAt
      if (t < 120) return // 還在移動中，交給 mousemove
      if (t > 2600 || document.hidden) { clearInterval(idleTimer); idleTimer = 0; return }
      if (Math.random() > 1 - t / 3200) return
      drop(lastX + 8 + (Math.random() * 16 - 8), lastY + 10, Math.random() < 0.5)
    }, 110)
  }
  // 頁面切換時 body 內容會換掉，確保亂碼容器還在
  document.addEventListener("nav", () => { if (!box.isConnected) document.body.appendChild(box) })
}
codeRainSetup()
function bootScreen() {
  const html = document.documentElement
  if (!html.classList.contains("boot-pending")) return
  try { sessionStorage.setItem("booted", "1") } catch (e) {}
  const box = document.createElement("div")
  box.className = "boot-screen"
  box.setAttribute("aria-hidden", "true")
  const pre = document.createElement("pre")
  const skip = document.createElement("div")
  skip.className = "skip"
  skip.textContent = "click / 按任意鍵略過"
  box.append(pre, skip)
  document.body.appendChild(box)
  html.classList.remove("boot-pending")
  const notes = document.querySelectorAll(".explorer a.nav-file-title").length
  const lines = [
    ["OK", "Booting study-blog kernel v5"],
    ["OK", "Checking network interfaces (eth0, lo)"],
    ["OK", "Acquiring IP via DHCP ... 192.168.2.86/24"],
    ["OK", "Resolving tt22279738.github.io"],
    ["OK", "Mounting /content"],
    ["OK", "Loading notes" + (notes ? " (" + notes + ")" : "")],
    ["OK", "Indexing tags"],
    ["OK", "Linking wiki graph"],
    ["OK", "Starting Wireshark capture ... skipped"],
    ["OK", "Applying terminal-green theme"],
    ["OK", "Spawning code rain"],
  ]
  let i = 0, done = false
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c])
  const render = (last) => {
    pre.innerHTML = lines.slice(0, i).map((l) => '[ <span class="ok">' + l[0] + "</span> ] " + esc(l[1])).join("\\n") +
      (last ? '\\n\\n<span class="hi">&gt; welcome to 網工班學習歷程</span> ' : "\\n") + '<span class="cur"></span>'
  }
  const finish = () => {
    if (done) return
    done = true
    box.classList.add("out")
    document.dispatchEvent(new Event("boot-done"))
    setTimeout(() => box.remove(), 400)
    document.removeEventListener("keydown", finish)
  }
  box.addEventListener("click", finish)
  document.addEventListener("keydown", finish)
  render(false)
  const tick = setInterval(() => {
    if (done) return clearInterval(tick)
    i++
    render(i >= lines.length)
    if (i >= lines.length) { clearInterval(tick); setTimeout(finish, 900) }
  }, 220)
}
function typewriterTitle() {
  if (document.body.dataset.slug !== "index") return
  const h = document.querySelector("h1.article-title")
  if (!h || h.dataset.tw) return
  const text = h.textContent
  h.dataset.tw = "1"
  h.setAttribute("aria-label", text)
  const span = document.createElement("span")
  span.setAttribute("aria-hidden", "true")
  const cur = document.createElement("span")
  cur.className = "tw-cursor"
  cur.setAttribute("aria-hidden", "true")
  h.textContent = ""
  h.append(span, cur)
  const chars = [...text]
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { span.textContent = text; return }
  let i = 0
  const type = () => {
    span.textContent = chars.slice(0, ++i).join("")
    if (i < chars.length) setTimeout(type, 110 + Math.random() * 80)
  }
  const start = () => setTimeout(type, 300)
  if (document.querySelector(".boot-screen")) document.addEventListener("boot-done", start, { once: true })
  else start()
}
document.addEventListener("nav", typewriterTitle)
function terminalSearch() {
  const p = document.querySelector(".search-prompt")
  const inp = p && p.querySelector(":scope > .search-bar")
  if (!p || !inp || p.querySelector(".term-line")) return
  const bar = document.createElement("div")
  bar.className = "term-bar"
  bar.innerHTML = "<i></i><i></i><i></i><span>search — bash</span>"
  const line = document.createElement("div")
  line.className = "term-line"
  const ps = document.createElement("span")
  ps.className = "term-ps"
  ps.innerHTML = "$ grep <b>-i</b>"
  p.insertBefore(bar, inp)
  p.insertBefore(line, inp)
  line.append(ps, inp)
  inp.placeholder = "要找的關鍵字..."
}
document.addEventListener("nav", terminalSearch)
// 有淺色版的圖（檔名後面加 -light），切換外觀時跟著換
function themeImages() {
  const light = document.documentElement.getAttribute("saved-theme") !== "dark"
  for (const img of document.querySelectorAll("article img")) {
    const src = img.getAttribute("src") || ""
    const name = ["docker-overview", "docker-cicd", "docker-journey"].find((k) => src.includes(k + ".png") || src.includes(k + "-light.png"))
    if (!name) continue
    const dark = src.replace(name + "-light.png", name + ".png")
    const want = light ? dark.replace(name + ".png", name + "-light.png") : dark
    if (src !== want) img.setAttribute("src", want)
  }
}
document.addEventListener("nav", themeImages)
new MutationObserver(themeImages).observe(document.documentElement, { attributes: true, attributeFilter: ["saved-theme"] })
// 圖片點開放大：點一下看整張，再點圖片放到原尺寸可拖動捲動，點背景、X 或按 Esc 關閉
function imgZoomClose() {
  const z = document.querySelector(".img-zoom")
  if (!z) return
  z.classList.remove("show")
  document.documentElement.style.overflow = ""
  setTimeout(() => z.remove(), 200)
}
function imgZoomOpen(src, alt) {
  imgZoomClose()
  const z = document.createElement("div")
  z.className = "img-zoom"
  z.innerHTML = '<button type="button" class="zoom-close" aria-label="關閉">×</button><img><span class="zoom-hint">點圖片放大／縮回・點背景或按 Esc 關閉</span>'
  const img = z.querySelector("img")
  img.src = src
  img.alt = alt || ""
  img.addEventListener("click", (e) => { e.stopPropagation(); z.classList.toggle("full") })
  z.addEventListener("click", imgZoomClose)
  document.body.appendChild(z)
  document.documentElement.style.overflow = "hidden"
  requestAnimationFrame(() => z.classList.add("show"))
}
document.addEventListener("click", (e) => {
  const img = e.target.closest && e.target.closest("article img")
  if (!img || img.closest("a")) return
  e.preventDefault()
  imgZoomOpen(img.currentSrc || img.src, img.alt)
})
document.addEventListener("keydown", (e) => { if (e.key === "Escape") imgZoomClose() })
document.addEventListener("nav", imgZoomClose)
bootScreen()
// 標籤放到日期那一行的右邊（從文章資訊裡複製出來）；目錄一律保持展開
function metaTags() {
  const cm = document.querySelector(".center .content-meta")
  if (!cm || cm.parentElement.classList.contains("meta-row")) return
  const tags = document.querySelectorAll("details.note-properties a.tag-link")
  if (!tags.length) return
  const row = document.createElement("div")
  row.className = "meta-row"
  cm.before(row)
  row.appendChild(cm)
  const box = document.createElement("div")
  box.className = "meta-tags"
  tags.forEach((t) => {
    const a = t.cloneNode(true)
    a.classList.remove("note-properties-tag")
    a.textContent = t.textContent.replace(/^#/, "")
    box.appendChild(a)
  })
  row.appendChild(box)
}
function tocAlwaysOpen() {
  document.querySelectorAll("aside .toc").forEach((t) => {
    t.querySelectorAll(".collapsed").forEach((e) => e.classList.remove("collapsed"))
    const b = t.querySelector(".toc-header")
    if (b) { b.setAttribute("aria-expanded", "true"); b.tabIndex = -1 }
  })
}
document.addEventListener("nav", metaTags)
document.addEventListener("nav", tocAlwaysOpen)
// 最新文章卡片：點卡片空白處也會進文章（點 tag 或其他連結時照原本的連結走）
document.addEventListener("click", (e) => {
  const li = e.target.closest && e.target.closest(".recent-notes li.recent-li")
  if (!li || e.target.closest("a") || String(getSelection()).length) return
  const a = li.querySelector("h3 a")
  if (a) a.click()
})
// 用滑鼠點文章資訊、目錄的標題時不要拿到焦點（就不會出現外框，也不會反白選到數字）；鍵盤 Tab 照常可以用
document.addEventListener("mousedown", (e) => {
  if (e.target.closest && e.target.closest("details.note-properties > summary, aside.left .toc > .toc-header")) e.preventDefault()
})
document.addEventListener("nav", propsPlace)

window.addEventListener("resize", propsPlace)

// 部落格風格：首頁分類變成膠囊按鈕；文章列表加上摘要
function homeChips() {
  if (document.body.getAttribute("data-slug") !== "index") return
  const ul = document.querySelector("article .el-ul > ul")
  if (!ul || ul.classList.contains("home-chips")) return
  ul.querySelectorAll(":scope > li ul > li").forEach((li) => ul.appendChild(li))
  ul.querySelectorAll(":scope > li > ul").forEach((u) => u.remove())
  ul.classList.add("home-chips")
}
let contentIndexCache = null
async function recentExcerpts() {
  const items = document.querySelectorAll(".recent-notes li.recent-li")
  if (!items.length) return
  try {
    if (!contentIndexCache) {
      const css = document.querySelector('link[href*="index.css"]')
      const base = css ? new URL(css.getAttribute("href"), location.href) : new URL("./", location.href)
      contentIndexCache = await (await fetch(new URL("static/contentIndex.json", base))).json()
    }
  } catch (e) { return }
  items.forEach((li) => {
    if (li.querySelector(".recent-excerpt")) return
    const a = li.querySelector("h3 a")
    if (!a) return
    const slug = decodeURIComponent(new URL(a.href).pathname).replace(/^\\/+/, "").replace(/\\/$/, "")
    const key = Object.keys(contentIndexCache).find((k) => slug === k || slug.endsWith("/" + k) || slug.endsWith(k))
    const entry = key && contentIndexCache[key]
    if (!entry || !entry.content) return
    const text = entry.content.split("\\n").find((l) => l.trim().length > 15 && !/[{};<>]|^(flowchart|gitGraph|graph) /.test(l)) || ""
    if (!text) return
    const p = document.createElement("p")
    p.className = "recent-excerpt"
    p.textContent = text.trim()
    li.querySelector(".desc").after(p)
  })
}
// 首頁「學習歷程」：把 index.md 裡那份清單（**日期** 類別｜內容）排成時間軸
function homeTimeline() {
  if (document.body.getAttribute("data-slug") !== "index") return
  const h = [...document.querySelectorAll("article h2")].find((x) => x.textContent.trim().startsWith("學習歷程"))
  if (!h) return
  let el = h.closest(".el-h2") || h
  let ul = null
  while ((el = el.nextElementSibling)) {
    ul = el.matches("ul") ? el : el.querySelector(":scope > ul")
    if (ul) break
  }
  if (!ul || ul.classList.contains("timeline")) return
  ul.classList.add("timeline")
  ;(h.closest(".el-h2") || h).classList.add("timeline-heading")
  ul.querySelectorAll(":scope > li").forEach((li) => {
    li.querySelectorAll(":scope > .list-bullet").forEach((b) => b.remove())
    const strong = li.querySelector(":scope > strong")
    const date = document.createElement("div")
    date.className = "tl-date"
    date.textContent = strong ? strong.textContent : ""
    if (strong) strong.remove()
    const body = document.createElement("div")
    body.className = "tl-body"
    while (li.firstChild) body.appendChild(li.firstChild)
    const first = [...body.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim())
    if (first && first.textContent.includes("｜")) {
      const [cat, ...rest] = first.textContent.split("｜")
      const c = document.createElement("span")
      c.className = "tl-cat"
      c.textContent = cat.trim()
      li.dataset.cat = cat.trim()
      first.textContent = rest.join("｜")
      body.insertBefore(c, first)
    }
    const dot = document.createElement("div")
    dot.className = "tl-dot"
    li.append(date, dot, body)
    if (date.textContent.trim() === "之後") li.classList.add("tl-future")
  })
}
// 漢堡裡的目錄：用短標題、照學習順序排，子資料夾放最後；滑上去會顯示完整標題
const explorerShort = {
  "2026-12-18 DevOps 課程總覽": [0, "課程總覽"],
  "2026-12-14 用 Obsidian + Quartz + GitHub Pages 架部落格": [1, "架部落格的框架"],
  "2026-12-14 Git 使用指令與概念": [2, "Git 指令與概念"],
  "2026-12-16 本機版控與安全撤回": [3, "本機版控與撤回"],
  "2026-12-16 推上 GitHub 與雲端同步": [4, "推上 GitHub 與同步"],
  "2026-12-16 GitHub Actions 自動部署與看 Log 除錯": [5, "自動部署與看 Log"],
  "2026-12-16 加上 test 關卡防止漏寫的文章上線": [6, "test 關卡"],
  "2026-12-16 Branch 與 PR 學習歷程": [7, "Branch 與 PR"],
  "2026-12-16 不小心推出敏感檔案的補救": [8, "敏感檔案補救"],
  "2026-12-16 團隊協作與合併衝突": [9, "團隊協作與衝突"],
  "2026-12-17 Git 多人協作與 Docker 應用封裝": [10, "多人協作與 Docker"],
  "2026-12-17 Docker 容器指令實作": [11, "Docker 指令實作"],
  "2026-12-17 用 GitHub Actions 自動推上 Docker Hub": [12, "Actions 自動推 Docker Hub"],
  "2026-12-17 Docker 總結：專案從建立到容器運行": [13, "Docker 總結"],
  "2026-12-17 Docker 程式檔逐行解說": [14, "程式檔逐行解說"],
  "2026-12-18 Dockerfile 與 compose 語法": [15, "Dockerfile 與 compose"],
  "2026-12-18 Prometheus 介紹": [1, "Prometheus 介紹"],
  "2026-12-18 Prometheus 監控實作": [2, "Prometheus 實作"],
  "2026-12-19 Linux 簡介與環境準備": [1, "簡介與環境"],
  "2026-12-19 終端機、目錄結構與基本指令": [2, "終端機與基本指令"],
  "2026-12-19 文字處理、轉向與管線": [3, "轉向與管線"],
  "2026-12-19 vim 與網路設定": [4, "vim 與網路設定"],
  "2026-12-19 套件安裝與更新": [5, "套件安裝"],
  "2026-12-19 Linux 四種權限": [6, "四種權限"],
  "2026-12-19 帳號、群組與身分切換": [7, "帳號與群組"],
  "2026-12-19 磁碟、檔案系統、掛載與 LVM": [8, "磁碟與 LVM"],
  "2026-12-19 開機流程與 systemd": [9, "開機與 systemd"],
  "2026-12-19 系統查詢、日誌與程序管理": [10, "日誌與程序"],
  "2026-12-19 PAM、Shell、別名與連結": [11, "PAM 與 Shell"],
  "2026-12-19 網路工具": [12, "網路工具"],
  "2026-12-19 排程與資料同步": [13, "排程與同步"],
  "2026-12-19 SSH、時間同步與 NFS": [14, "SSH、時間與 NFS"],
  "2026-12-19 認識 bash 與操作環境": [1, "bash 與操作環境"],
  "2026-12-19 輸入輸出、引號與第一支 Script": [2, "輸入輸出與引號"],
  "2026-12-19 變數的操作與陣列": [3, "變數與陣列"],
  "2026-12-19 條件判斷與迴圈": [4, "判斷與迴圈"],
  "2026-12-19 函式與參數傳遞": [5, "函式與參數"],
  "2026-12-19 常用指令與排程應用": [6, "常用指令與排程"],
  "2026-12-19 Shell Script 作業 2-1": [7, "作業 2-1"],
  "2026-12-19 Shell Script 作業 2-2": [8, "作業 2-2"],
  "2026-12-19 Shell Script 作業 3-1": [9, "作業 3-1"],
  "2026-12-19 Shell Script 作業 3-2": [10, "作業 3-2"],
  "部落格架設觀念整理": [1, "觀念整理"],
  "Introduction": [1, "Introduction"],
  "OSI": [2, "OSI"],
  "Ethernet": [3, "Ethernet"],
  "IP,TCP,UDP": [4, "IP,TCP,UDP"],
  "IOS 基本操作": [1, "IOS 基本操作"],
  "Switch": [2, "Switch"],
  "VLAN 與 Trunk": [3, "VLAN 與 Trunk"],
  "路由基礎": [4, "路由基礎"],
  "靜態路由": [4, "靜態路由"],
  "OSPF": [5, "OSPF"],
  "ACL": [6, "ACL"],
  "NAT": [7, "NAT"],
  "Wireshark 與封包擷取": [1, "Wireshark 與擷取"],
  "封包過濾": [2, "封包過濾"],
  "Ping 與 ARP": [3, "Ping 與 ARP"],
  "DNS 與 UDP": [4, "DNS 與 UDP"],
  "FTP 與 TCP": [5, "FTP 與 TCP"],
  "HTTP": [6, "HTTP"],
  "封包實作與發送": [7, "封包實作與發送"],
}
// 漢堡裡的分類：照第一次上課的日期排
const folderOrder = {
  "網路概論": 1, // 10/2
  "網路封包分析實務": 2, // 10/8
  "Linux": 3, // 11/2
  "資安網路技術": 4, // 12/7
  "DevOps 學習": 5, // 12/14
  "Linux Base": 1,
  "Shell Script": 2,
  "Linux Server": 3,
  "Kali Linux": 4,
}
// HackMD 的 ++底線++ 語法 Quartz 不認得，顯示時換成底線（不改原本的 md 檔）
function hackmdUnderline() {
  const article = document.querySelector("article")
  if (!article) return
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) {
    const n = walker.currentNode
    if (n.parentElement.closest("pre, code")) continue
    if (/\\+\\+[^+\\n]+\\+\\+/.test(n.textContent)) nodes.push(n)
  }
  nodes.forEach((n) => {
    const frag = document.createDocumentFragment()
    const parts = n.textContent.split(/\\+\\+([^+\\n]+)\\+\\+/)
    parts.forEach((p, i) => {
      if (i % 2) {
        const u = document.createElement("u")
        u.textContent = p
        frag.appendChild(u)
      } else if (p) frag.appendChild(document.createTextNode(p))
    })
    n.replaceWith(frag)
  })
}
function explorerTidy() {
  // 漢堡目錄預設全部收合（只留最上層「文章」展開），點了才打開；每次換頁重新收合
  document.querySelectorAll(".explorer-content .folder-outer").forEach((outer) => {
    if (outer.dataset.hamInit) return
    outer.dataset.hamInit = "1"
    const box = outer.previousElementSibling
    const top = box && box.getAttribute("data-path") === "文章"
    if (top) return
    outer.classList.remove("open")
    if (box) {
      box.parentElement?.classList.add("is-collapsed")
      box.querySelector(".folder-icon")?.classList.add("is-collapsed")
    }
  })
  const here = decodeURI(location.pathname).replace(/\\/$/, "").toLowerCase()
  document.querySelectorAll(".explorer-content a.nav-file-title, .explorer-content .nav-folder-title").forEach((el) => {
    const a = el.matches("a") ? el : el.querySelector("a.folder-button")
    const p = a ? decodeURI(new URL(a.href, location.href).pathname).replace(/\\/$/, "").toLowerCase() : ""
    el.classList.toggle("ham-current", !!p && p === here)
  })
  const root = document.querySelector(".explorer-content")
  if (!root) return
  const lists = new Set()
  root.querySelectorAll("a.nav-file-title[data-path]").forEach((a) => {
    const name = a.getAttribute("data-path").split("/").pop().replace(/\\.md$/, "")
    const info = explorerShort[name]
    if (!info) return
    const span = a.querySelector(".nav-file-title-content")
    if (span && span.textContent !== info[1]) {
      a.title = span.textContent
      span.textContent = info[1]
    }
    a.parentElement.dataset.order = String(info[0])
    lists.add(a.parentElement.parentElement)
  })
  // 分類資料夾照上課先後排（越早的課越上面）
  root.querySelectorAll("li.nav-folder").forEach((li) => {
    const t = li.querySelector(":scope > .nav-folder-title[data-path]")
    if (!t) return
    const n = folderOrder[t.getAttribute("data-path").split("/").pop()]
    if (n === undefined) return
    li.dataset.forder = String(n)
    lists.add(li.parentElement)
  })
  lists.forEach((ul) => {
    const items = [...ul.children].filter((li) => li.matches("li.tree-item"))
    const files = items.filter((li) => li.dataset.order).sort((x, y) => x.dataset.order - y.dataset.order)
    const others = items.filter((li) => !li.dataset.order)
    const folders = others.filter((li) => li.classList.contains("nav-folder"))
    const fo = (li) => (li.dataset.forder ? Number(li.dataset.forder) : 999)
    folders.sort((x, y) => fo(x) - fo(y))
    const want = [...files, ...others.filter((li) => !li.classList.contains("nav-folder")), ...folders]
    if (want.every((li, i) => items[i] === li)) return
    want.forEach((li) => ul.appendChild(li))
  })
}
let explorerObserver = null
function explorerWatch() {
  explorerTidy()
  const root = document.querySelector(".explorer-content")
  if (!root || root.dataset.tidyWatch) return
  root.dataset.tidyWatch = "1"
  explorerObserver = new MutationObserver(() => explorerTidy())
  explorerObserver.observe(root, { childList: true, subtree: true })
}
document.addEventListener("nav", () => { homeTimeline(); recentExcerpts(); explorerWatch(); hackmdUnderline() })

function graphSetup() {
  graphClose()
  const graph = document.querySelector(".graph")
  const bar = document.querySelector("aside .flex-component")
  if (graph) graph.classList.add("graph-pop")
  if (graph && bar && !bar.querySelector(".graph-btn")) {
    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "graph-btn"
    btn.setAttribute("aria-label", "關係圖譜")
    btn.title = "關係圖譜"
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18.5" cy="18" r="2"/><path d="M6.5 6.5l3.8 3.8M17.3 7.2l-3.6 3.3M7.5 17.5l2.8-3.6M16.8 16.6l-3-2.6"/></svg>'
    btn.addEventListener("click", (e) => {
      e.stopPropagation()
      document.documentElement.classList.toggle("graph-open")
    })
    bar.appendChild(btn)
  }
  const center = document.querySelector(".center")
  const back = document.querySelector("aside .backlinks")
  if (center && back) { back.classList.add("backlinks-moved"); center.appendChild(back) }
}
document.addEventListener("nav", graphSetup)

// 切換外觀的整頁轉場：亮→暗 新外觀從上往下刷過，暗→亮 從下往上刷（瀏覽器不支援就直接切換）
let themeWipeBusy = false
document.addEventListener("click", (e) => {
  const btn = e.target && e.target.closest ? e.target.closest("button.darkmode") : null
  if (!btn || themeWipeBusy || !document.startViewTransition) return
  // 手機、平板（觸控或窄螢幕）直接切換，不做整頁刷過的動畫，避免卡頓
  if (window.matchMedia("(hover: none), (max-width: 800px)").matches) return
  e.stopImmediatePropagation()
  e.preventDefault()
  const toDark = document.documentElement.getAttribute("saved-theme") !== "dark"
  const t = document.startViewTransition(() => {
    themeWipeBusy = true
    btn.click() // 交給 Quartz 原本的切換程式
    themeWipeBusy = false
  })
  t.ready.then(() => {
    document.documentElement.animate(
      { clipPath: toDark ? ["inset(0 0 100% 0)", "inset(0 0 0 0)"] : ["inset(100% 0 0 0)", "inset(0 0 0 0)"] },
      { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    )
  })
}, true)

// 右下角「回到最上層」：往下捲超過 400px 才出現，點了平滑捲回頂端
function toTopUpdate() {
  const b = document.querySelector(".to-top")
  if (b) b.classList.toggle("show", window.scrollY > 400)
}
function toTopSetup() {
  if (!document.querySelector(".to-top")) {
    const b = document.createElement("button")
    b.type = "button"
    b.className = "to-top"
    b.setAttribute("aria-label", "回到最上層")
    b.title = "回到最上層"
    b.innerHTML = '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></span>'
    b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }))
    document.body.appendChild(b)
  }
  toTopUpdate()
}
document.addEventListener("nav", toTopSetup)
window.addEventListener("scroll", toTopUpdate, { passive: true })
document.addEventListener("click", (e) => {
  if (!document.documentElement.classList.contains("graph-open")) return
  const t = e.target
  if (t instanceof Element && (t.closest(".graph.graph-pop") || t.closest(".graph-btn"))) return
  graphClose()
})
document.addEventListener("keydown", (e) => { if (e.key === "Escape") graphClose() })
toolbarWide.addEventListener("change", toolbarPlace)
document.addEventListener("nav", toolbarPlace)
window.addEventListener("resize", hamPlace)
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hamClose() })
`

export default HamburgerMenu
