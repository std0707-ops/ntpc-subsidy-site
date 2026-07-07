# 新北市補助資訊專區｜靜態網站範本

這是一個只使用 HTML、CSS、JavaScript 製作的靜態網站範本。

## 檔案說明

- `index.html`：網站內容與區塊架構
- `style.css`：網站版面、顏色、手機版響應式設計
- `script.js`：手機選單、常見問題展開、回到頂端按鈕

## 如何在電腦打開

1. 解壓縮檔案。
2. 打開 `ntpc_subsidy_site` 資料夾。
3. 直接用瀏覽器開啟 `index.html`。

## 如何修改文字

用 VS Code、記事本或其他文字編輯器打開 `index.html`，搜尋你要修改的文字後直接替換。

例如：

- 網站名稱：搜尋「新北市補助資訊專區」
- 聯絡電話：搜尋「02-0000-0000」
- Email：搜尋「service@example.gov.tw」

## 如何修改顏色

打開 `style.css`，最上方的 `:root` 區塊可以調整主色：

```css
--primary: #0f5f8f;
--primary-dark: #0a4264;
--accent: #29a37a;
```

## 如何新增下載檔案

把 PDF、Word、Excel 放進同一個資料夾，然後在 `index.html` 修改下載連結，例如：

```html
<a href="補助申請表.docx" class="download-item">
```

## 如何上架

這種靜態網站可以放到：

- GitHub Pages
- Netlify
- Vercel
- 一般網頁主機
- 機關伺服器

若網站會收集姓名、電話、車牌、身分證字號等個資，建議不要只做靜態網站，應由資訊單位或工程師協助處理資安、資料庫與個資保護。
