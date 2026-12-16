# 🔮 每日可愛貓咪占卜 Daily Cat Oracle

純前端的抽牌小遊戲：洗牌 → 選一張蓋牌 → 翻牌 → 看今日運勢、幸運色與貓咪的建議。
不需要後端、不呼叫任何 API、沒有外部圖片或字型，可直接免費部署在 GitHub Pages。

## 檔案結構

```
cat-tarot/
├── index.html        # 頁面結構
├── css/
│   └── style.css     # 星空主題、卡片翻轉、洗牌與出場動畫
├── js/
│   ├── cards.js      # 12 張卡片的資料（名稱、運勢、幸運色、建議）← 改文案改這裡
│   ├── art.js        # 用 SVG 程式繪製的原創貓咪插圖與牌背
│   └── app.js        # 洗牌、選牌、翻牌、每日一抽、複製結果
└── README.md
```

## 功能

- 12 張原創神秘風格貓咪卡（月光、星塵、水晶球、魔法書⋯⋯），插圖全部由 SVG 即時繪製
- 洗牌動畫：收攏成一疊 → 左右切牌三回合 → 依序發牌
- 3D 翻牌動畫，抽中的牌放大發光
- 每天只能抽一張，結果存在瀏覽器的 localStorage，重新整理不會變；過了午夜自動可以重抽
- 同一張牌有三句建議輪替，增加每天的新鮮感
- 一鍵複製結果分享給朋友
- 支援手機版面、鍵盤操作，以及「減少動態效果」的系統設定

## 本機預覽

直接用瀏覽器打開 `index.html` 即可。
或在資料夾中執行 `python3 -m http.server` 後開啟 http://localhost:8000

測試時想重抽：在網址後面加上 `?reset`，例如 `index.html?reset`。

## 部署到 GitHub Pages

1. 在 GitHub 建立一個新的 repository（例如 `cat-oracle`）。
2. 把這個資料夾裡的所有檔案上傳到 repository 根目錄（`index.html` 要在最外層）。
3. 進入 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
4. 等一兩分鐘，網址會是 `https://你的帳號.github.io/cat-oracle/`。

## 自訂

- **改文案／幸運色**：編輯 `js/cards.js`，每張卡的 `fortune`、`color`、`advice` 都可以改。
- **改卡片配色**：`fur`（貓毛色）、`accent`（主題色）、`bg`（背景漸層兩色）。
- **換符號**：`symbol` 可用 `moon`、`star`、`crystal`、`book`、`sun`、`wheel`、`cloud`、`key`、`candle`、`constellation`、`fish`、`hourglass`，或在 `js/art.js` 的 `SYMBOLS` 裡新增。

本作品僅供娛樂。
