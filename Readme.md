# 麻將特訓班

[開啟網站](https://marumaro1010.github.io/mahjong-training/) · [直接練習](https://marumaro1010.github.io/mahjong-training/#practice)

台灣十六張麻將教學網站，包含基礎、進階與逆風防守課程。目前有 69 題練習，分為 9 題基礎、30 題算台與 30 題高手挑戰。答錯後可查看解析並複習錯題。

## 在本機啟動

這是純 HTML、CSS 和 JavaScript 靜態網站，不需要安裝 npm 套件、建置前端或設定資料庫。以下指令使用 Git、Python 3 和 Node.js 24。Python 只用來啟動本機 HTTP server，Node.js 用來跑測試。

```sh
git clone https://github.com/marumaro1010/mahjong-training.git
cd mahjong-training
python3 -m http.server 8000 --bind 127.0.0.1
```

如果用 GitHub 的 **Code → Download ZIP**，解壓縮後在含有 `index.html` 的目錄開啟終端機，直接執行最後一行。Windows 可將 `python3` 換成 `py -3`。

開啟 [本機網站](http://127.0.0.1:8000/)，修改檔案後重新整理即可。按 `Ctrl+C` 停止服務。學習進度儲存在瀏覽器的 `localStorage`，鍵名為 `mj16-v1`。不同瀏覽器、主機或連接埠的紀錄各自獨立。

## 從哪裡開始改

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 導覽、輪播、課程與練習容器、共用對話框 |
| `style.css` | 桌面與手機版面、手牌、按鈕與解析表格 |
| `app.js` | 課程、題庫、答題流程、錯題複習與進度儲存 |
| `mahjong-engine.js` | `Mahjong` 處理牌張合法性、胡牌拆解、聽牌、吃碰槓及過水 |
| `mahjong-scoring.js` | `Tai.score()` 比較合法拆法，回傳最高台數、明細及原因 |
| `mahjong-engine.test.js` | 用 Node.js 內建測試工具檢查規則和題庫 |
| `assets/` | `logo.webp`、輪播圖 `banner.jpg` 和 `dogs.png`、麻將牌圖 |

瀏覽器依序載入規則引擎、算台模組、`app.js`。題庫在載入時就會驗證，若練習區空白，先看瀏覽器 Console 的第一個錯誤。

牌圖使用 `assets/mahjong/` 下的 JPG。例子包括 `wan-1.jpg`（一萬）、`tong-2.jpg`（二筒）、`tiao-3.jpg`（三條）與 `back.jpg`（牌背）。字牌和花牌的檔名對照見 `app.js` 的 `faces`，數牌見 `suits`。保留相對路徑及檔名大小寫，讓 GitHub Pages 能從專案子目錄載入圖片。

## 維護題庫

在 `app.js` 搜尋 `lessons` 可修改課程，搜尋 `games` 可找到基礎練習。基礎題依序填入題目、手牌、選項、答案與解析。直接點牌作答時，選項填 `null`。現有進度使用題目索引，新增時優先附加到同組末尾，調整順序前先考慮舊錯題紀錄的對應。

### 新增算台題

在 `examples` 末尾補上分隔逗號並加入新陣列。以下用題庫第一題示範格式，無須重複加入。

```js
// 完整牌組、前幾組已副露、胡牌張、來源、花牌、座風、連莊次數
['中 123萬 456筒 678條 345萬 88筒', 1, '5萬', '摸', '', '南', 0]
```

各組以半形空格分開。單獨的「中」在這裡代表三張紅中，`88筒` 是將眼。第一組已碰出，手牌已包含自摸的五萬，不能再補一張。這題紅中 1 台、自摸 1 台，合計 **2 台**。來源填「胡」時，`makeScore()` 會設定西家放槍。

本題庫採五組面子加一對將眼，不採嚦咕嚦咕。算台題可展開「查看本題桌規」。若調整桌規，請同步檢查 `Tai.points`、計分條件、桌規文字和測試預期值。算台題格式目前只把副露轉成吃或碰，新增槓牌題需先擴充 `publicSet()` 和牌張驗證。

### 修改高手挑戰

從 `categories` 找到題型，再對照 `addExpert()` 的呼叫位置。高手題的 `unpack()` 會將「中」解讀為一張紅中，刻子要寫「中中中」。牌河按上家、對家、下家用 `/` 分隔。正確選項放在 `options[0]`，解析要說明為何選這一手。

何切題先確認 17 張尚未胡牌，再核對每種打法的聽牌與未見張數。未見張數只扣除畫面可見的牌，無法保證這些牌仍在牌牆。修改題數時，同步檢查挑戰選單、進度分母、評級門檻與測試中的固定數量。

## 驗證變更

在專案根目錄另開終端機執行：

```sh
node --test mahjong-engine.test.js
```

確認輸出為 `fail 0`。測試涵蓋題數、答案、舊版已胡牌的何切題、非法牌張、吃碰槓及算台互斥。新增算台題時，先手算答案，再更新測試中的 `expected` 和總題數。保留舊題的回歸案例。

自動化測試使用模擬的 DOM。送出變更前，另用瀏覽器確認以下操作。

- 在 320px 手機寬度與桌面寬度開啟練習，確認牌圖、台數明細和操作按鈕可見，頁面沒有橫向溢位。
- 刻意答錯一題，核對正解和解析，再從「我的進度」複習錯題。
- 重新整理後確認進度仍在。若改了高手挑戰，跑完一回並核對首次答對數與評級。

## 貢獻與部署

沒有原專案寫入權限時，先 Fork 並 clone 自己的版本。從最新的 `main` 建立分支，例如 `git switch -c codex/add-score-question`。測試通過後，只提交本次修改的檔案，推送分支並向原專案的 `main` 開 Pull Request，附上測試結果與畫面變更。

原站由 GitHub Pages 自動部署。合併到 `main` 後，在 GitHub 的 **Actions** 檢查部署結果，再開啟正式站確認變更。若要發布自己的副本，在該 repository 的 **Settings → Pages** 選擇 **Deploy from a branch**，指定 `main` 與 `/ (root)`，儲存後使用 Pages 顯示的網址。
