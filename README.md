# 下冊第3章 形形色色的生物｜紙劇場島

國中自然（生物）南一版下冊第 3 章互動學習網站，屬於「生物學習網站」的一章。風格是原創的「紙片立體書＋紙劇場」：白色剪紙邊、紙片厚度、翻頁、貼紙、舞台布幕。所有角色與圖案都是原創、由程式繪製，沒有使用任何既有遊戲的角色、名稱、道具、圖片或音樂。

網址（上線後）：https://batyunching.github.io/bio2-ch3/

## 目前進度：第 6 階段完成，可以上線

| 地點 | 檔案 | 狀態 |
| --- | --- | --- |
| 紙劇場島地圖 | index.html | ✔ 樣張 |
| 3-1 化石翻頁時光廊 | unit3-1.html | ✔ 5 任務＋收工挑戰 |
| 3-2 標籤博物館 | unit3-2.html | ✔ 5 任務＋收工挑戰 |
| 3-3 顯微水滴劇場 | unit3-3.html | ✔ 5 任務＋收工挑戰 |
| 3-4 孢子霧谷 | unit3-4.html | ✔ 5 任務＋收工挑戰 |
| 3-5 摺頁植物園 | unit3-5.html | ✔ 5 任務＋收工挑戰 |
| 3-6 剪影動物大遊行 | unit3-6.html | ✔ 6 任務＋收工挑戰 |
| 紙片遊樂場 | games/index.html | ✔ |
| ① 檢索表岔路跑酷 | games/keyrun.html | ✔ |
| ② 學名糾錯工坊 | games/sticker.html | ✔ 判斷學名寫法對錯並選原因 |
| ③ 五界舞台選角大會 | games/casting.html | ✔ |
| 挑戰舞台（題庫＋錯題本） | quiz.html、data/questions.js | ✔ ★155＋★★30＋★★★18 題 |
| 補紙小舖（迷思分析） | analysis.html | ✔ |
| 分類大圖鑑 | mindmap.html | ✔ |
| 實驗台（實驗3-1 自己蓋路、實驗3-2 蕨類觀察） | lab.html | ✔ |
| 科學漫遊卷軸 | explore.html | ✔ 6 卷 |
| ④ 植物立體書闖關 | games/popup.html | ✔ |
| ⑤ 動物剪影猜猜看 | games/shadow.html | ✔ |
| 形形色色賓果（全班） | games/bingo.html、data/terms.js | ✔ Firebase bingo-b2ch3/rooms；沒登入可單機試玩 |
| 導演室（老師模式） | teacher.html | ✔ 沒登入可看示範資料 |

新完成的頁面要加進 `js/common.js` 的 `READY` 清單，地圖和選單才會開放。

## 檔案

- `js/paper.js`：原創紙片素材（清哥、籤籤、卷卷館長、亂貼怪、小泡泡與波吉博士紙偶、舞台圖示、貼紙、島嶼地圖）
- `js/common.js`：舞台、任務、貼紙、導覽列、進度、翻頁轉場（localStorage 開頭 `b2ch3.`）；教學影片 ID 填在 `VIDEO_ID`
- `js/exhibits.js`：各舞台後層「被貼錯標籤」的展示品
- `js/unit.js`：任務卡、檢核 3 題、收工挑戰、分類箱、排序（階層／步驟）、學名貼紙、檢索表岔路、是非印章
- `js/fern.js`：實驗 3-2 紙黏土風格的蕨類構造圖（地下莖、根、羽狀複葉、捲曲幼葉、葉背孢子囊堆）與放大鏡三層圖
- `data/selfcheck.js`：任務檢核題（31 個任務，每任務 5 題，共 155 題）
- `js/board.js`：班級排行榜（雲端 leaderboards/b2ch3-遊戲/班級）、遊戲清單、結束畫面
- `總入口要更新的檔案/database-rules-b2ch3.json`：要加進 Firebase 規則的排行榜與賓果規則
- `data/myths.js`：迷思概念代碼與說明（給補紙小舖、導演室）

## 帳號

每頁 `<head>` 載入總入口的共用帳號程式：
`<script src="https://batyunching.github.io/bio/js/account.js" data-chapter="b2ch3" data-prefix="b2ch3."></script>`
在自己電腦直接雙擊 `index.html` 也能使用（不需登入，進度只存在這台電腦）。

## 上線步驟（約 15 分鐘）

1. **建立網站**：在 GitHub 建立新的公開 repository，名稱 `bio2-ch3`。把這個資料夾裡的所有檔案上傳（`總入口要更新的檔案` 資料夾不用上傳）。
2. **開啟 GitHub Pages**：repository 的 **Settings → Pages**，「Source」選 **Deploy from a branch**，Branch 選 **main**、資料夾選 **/(root)**，按 **Save**。約 1～2 分鐘後網址會是 `https://batyunching.github.io/bio2-ch3/`。
3. **更新總入口（bio repository）**：用 `總入口要更新的檔案` 裡的 3 個檔案覆蓋 bio repository 的同名檔案：
   - `index.html`（新增紙劇場島風格的章節卡片樣式）
   - `js/portal-common.js`（章節清單加入「下冊 第 3 章 形形色色的生物」）
   - `database.rules.json`（新增 5 個遊戲排行榜和賓果房間的規則；其他規則不變）
4. **更新 Firebase 資料庫規則**：到 Firebase 主控台 → **Realtime Database → Rules（規則）**，把 `database.rules.json` 的全部內容貼上，按 **Publish（發布）**。
5. **教學影片**（有影片後再做）：把 YouTube 影片 ID 填進 `js/common.js` 最上方的 `VIDEO_ID`。
6. **測試**：用一個學生帳號從總入口進入第 3 章，玩一次遊戲確認排行榜有名字；再用老師帳號打開「導演室」和「形形色色賓果」開房。

## 智財自查（2026-12-01）

| 項目 | 來源 | 結果 |
| --- | --- | --- |
| 角色（清哥、籤籤、卷卷館長、亂貼怪） | 本站原創，程式繪製的 SVG | ✔ 沒有使用任天堂或其他公司的角色、名稱、道具 |
| 小泡泡、波吉博士（紙偶客串） | 老師自己網站上冊第 1 章的原創角色 | ✔ |
| 圖片、圖示、蕨類構造圖、動物剪影 | 全部用程式碼繪製的 SVG，沒有外部圖片檔 | ✔ |
| 背景音樂與音效 | Web Audio 即時合成的原創旋律，沒有外部音樂檔 | ✔ |
| 字型 | Google Fonts：Zen Maru Gothic、Noto Sans TC | ✔ SIL Open Font License，可免費用於網站 |
| 程式庫 | 沒有使用外部程式庫；帳號與資料庫沿用總入口的 Firebase | ✔ |
| 文字、題目、科學史故事 | 本站自行撰寫，依南一版課綱概念出題，沒有照抄課本 | ✔ |
| 學名、年代等科學事實 | 公開的科學知識 | ✔ |

用關鍵字搜尋全部程式碼，沒有出現 Mario、Nintendo、任天堂、寶可夢、迪士尼等名稱。
