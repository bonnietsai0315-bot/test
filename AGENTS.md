# AGENTS.md

## 專案概述

這是一個 **一頁式視差滾動個人網站**，採用純靜態技術（HTML / CSS / JavaScript），無任何框架依賴，可直接在瀏覽器開啟使用。

- **技術堆疊**：HTML5、Vanilla CSS、Vanilla JavaScript (ES6+)
- **字體**：Google Fonts（Outfit、Space Grotesk）
- **目標**：展示個人經歷與作品集，風格為現代藝術設計感

---

## 專案結構

```
練習/
├── AGENTS.md           ← 本檔案，AI 代理指引
├── index.html          ← 主頁面（所有 Section 皆在此）
├── style.css           ← 全域樣式與設計系統（CSS 變數）
├── script.js           ← 視差邏輯與所有互動模組
├── 網頁執行計畫         ← 原始需求文字檔
└── assets/
    ├── images/         ← 頭像、作品縮圖（請自行建立）
    └── icons/          ← 技能 icon、社群圖示（請自行建立）
```

---

## 頁面 Section 對照表

| Section ID | 說明 | script.js 對應函式 |
|---|---|---|
| `#hero` | 主視覺（名字、職稱打字、視差背景）| `initTyping()`, `initHeroReveal()`, `initParallax()` |
| `#about` | 自我介紹（頭像、數字計數）| `initStatCounters()` |
| `#experience` | 時間軸（工作 / 學歷）| `initScrollAnimations()` |
| `#works` | 作品集（Grid 卡片 + Modal + 過濾器）| `initWorks()` |
| `#skills` | 技能（進度條 + 標籤雲）| `initSkillBars()` |
| `#contact` | 聯絡表單 + Footer | `initContact()` |

---

## 開發環境

這是純靜態網站，**不需要任何建置步驟或套件管理工具**。

### 在本機預覽

直接用瀏覽器開啟：
```
file:///c:/Users/s/Desktop/antigravity開發/練習/index.html
```

或使用 VS Code Live Server 擴充套件：
```
右鍵 index.html → Open with Live Server
```

或用 Python 快速啟動本地伺服器：
```bash
python -m http.server 3000
# 開啟 http://localhost:3000
```

---

## 設計系統

所有設計 token 定義在 `style.css` 頂端的 `:root` 中：

```css
:root {
  --bg, --bg-2, --bg-3    /* 背景層次 */
  --surface               /* 卡片背景 */
  --accent                /* 主強調色：#6366f1（靛紫）*/
  --accent-2              /* 副強調色：#f59e0b（琥珀）*/
  --text, --text-muted    /* 文字層次 */
  --font-main, --font-sub /* 字體 */
  --radius, --trans       /* 圓角、動畫曲線 */
}
```

修改色彩或字體時，只需更動 `:root` 變數，不需逐一修改各元素。

---

## 內容客製化指引

> 修改個人資訊時，請對應修改以下位置：

### 名字
`index.html` 的 Hero Section：
```html
<span class="name-line">Your</span>
<span class="name-line accent-text">Name</span>
```

### 職稱打字動畫
`script.js` 的 `initTyping()` 函式：
```js
const titles = [
  'UI/UX 設計師',
  '前端開發者',
  // 新增或修改職稱
];
```

### 頭像
`index.html` 的 About Section，將 SVG 替換為：
```html
<img src="assets/images/avatar.jpg" alt="頭像" style="width:100%;height:100%;object-fit:cover;" />
```

### 作品 Modal 內容
`script.js` 的 `worksData` 陣列，每個物件對應一張作品卡片：
```js
const worksData = [
  {
    title: '作品名稱',
    cat: '分類',
    desc: '詳細說明',
    bg: 'linear-gradient(...)',   // 卡片顏色
    tags: ['技術1', '技術2']
  },
  // ...
];
```

### 技能進度條
`index.html` 中各 `.skill-fill` 的 `data-width` 屬性（0–100）：
```html
<div class="skill-fill" data-width="95"></div>
```

---

## 程式碼規範

- **縮排**：2 空格
- **CSS**：優先使用 CSS 變數，避免 magic number
- **JavaScript**：ES6+ 語法（`const`/`let`、箭頭函式、模板字串）
- **動畫**：使用 `IntersectionObserver` 觸發滾動動畫（不使用 `scroll` 事件計算位移，除視差外）
- **無障礙**：互動元素需有 `aria-label`，裝飾性元素加 `aria-hidden="true"`

---

## 新增 Section 的步驟

1. **HTML**：在 `index.html` 中加入 `<section id="new-section">` 結構
2. **CSS**：在 `style.css` 中加入對應樣式，使用 `var(--...)` 變數
3. **JS**：在 `script.js` 的 `DOMContentLoaded` 中呼叫新的 `initXxx()` 函式
4. **Nav**：在 `<nav>` 的 `.nav-links` 中加入對應錨點連結

---

## 注意事項

- **視差層**：`parallax-layer` 使用 `data-speed` 屬性控制視差速度（0.1 最慢 / 0.8 最快），修改時注意效能
- **Modal**：`worksData` 陣列索引必須與 HTML 中 `.work-view-btn` 的 `data-work` 屬性對應（從 0 開始）
- **字體**：依賴 Google Fonts CDN，離線環境需將字體下載至本地
- **不使用任何外部 JS 函式庫**，保持零依賴
