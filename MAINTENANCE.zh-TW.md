# 網站維護說明

這個網站放在 GitHub 上，由 GitHub Pages 免費代管。日常更新只需要在 GitHub 網頁上修改文字檔，不需要安裝任何軟體。存檔後，GitHub 會在幾分鐘內自動重建網站。

## 一、最常用的操作：在 GitHub 網頁上修改檔案

1. 打開這個 repository，點進要修改的檔案（例如 `_data/news.yml`）。
2. 點右上角的鉛筆圖示（Edit this file）。
3. 修改內容後，點右上角的 **Commit changes**，再點一次確認。
4. 等幾分鐘，重新整理網站就會看到更新。

每個資料檔的最上方都有英文註解，說明每個欄位的意思，照著既有的格式複製一段再改即可。

## 二、內容放在哪裡

| 想修改的內容 | 檔案 |
| --- | --- |
| 姓名、職稱、Email、個人簡介、外部連結 | `_data/profile.yml` |
| 首頁的最新消息 | `_data/news.yml` |
| 著作目錄 | `_data/publications.yml` |
| 研究主題、研究成果圖與進行中的方向 | `_data/research.yml`，圖檔放在 `assets/img/research/` |
| 研究室成員與畢業生 | `_data/people.yml`，照片放在 `assets/img/people/` |
| 研究室活動相簿（Lab life） | `_data/gallery.yml`，照片放在 `assets/img/lab-life/` |
| 課程、課程專題影片、教學工具、推廣活動 | `_data/teaching.yml`，影片放在 `assets/video/` |
| 學歷、經歷、獎項、服務、演講、計畫 | `_data/cv.yml` |
| 上方選單 | `_data/navigation.yml` |
| 頁尾的造訪次數與世界地圖 | 自動更新，不用手動改（見「三、常見工作」最後一項） |

## 三、常見工作

### 新增一篇論文

打開 `_data/publications.yml`，複製 `journal:` 底下的一整段（從 `- key:` 到 `short:`），貼在 `journal:` 的最上面，再改內容。

```yaml
  - key: hwang-etal-2027-xxxx        # 自訂的代號，小寫、不要有空格、不可重複
    year: 2027
    authors: ["Hwang, Y.-W.", "Lastname, F.-M."]   # 自己請寫成 "Hwang, Y.-W."，網站會自動加粗
    title: "Title of the paper"
    venue: "Journal name"
    volume: "123"
    pages: "456789"
    doi: "10.xxxx/xxxxx"             # 只填 DOI，不要加 https://doi.org/
    corresponding: true              # 通訊作者填 true，姓名後會出現 *
    lead: true                       # 第一作者或通訊作者填 true
    selected: true                   # 填 true 會同時出現在首頁
    short: "Hwang & Lastname (2027), Journal"
```

頁面會自動依年份排序，首頁的論文篇數也會自動更新。

### 新增或更換研究成果圖

Research 頁面每個主題的示意圖下方，會列出 `_data/research.yml` 裡該主題 `figures:` 底下的圖。

1. 先確認出版社允許把圖放在個人網站上（見本節最後的說明），再把圖檔上傳到 `assets/img/research/`。圖寬約 1000 到 1400 像素即可，檔名請用英文小寫與連字號。
2. 在該主題的 `figures:` 底下加一段：

```yaml
      - file: "my-figure.jpg"
        width: 1400                # 圖檔的寬與高（像素）
        height: 900
        number: "Fig. 7"           # 論文中的圖號；只取一部分時寫成 "Fig. 7 (upper part)"
        pub: hwang-yang-2026-sdee  # publications.yml 裡該論文的代號，會自動產生 DOI 連結
        manuscript: 2025           # 圖取自作者的接受稿（Elsevier）；填論文首頁 © 後面的年份
        caption: "One or two sentences that say what the figure shows."
        alt: "A short description of the picture for screen readers."
```

如果圖是用論文中已發表的數值重新畫的，把 `manuscript: 2025` 換成 `redrawn: true`。要移除一張圖，刪掉那一段和對應的圖檔即可。

圖的使用規定（2026 年 12 月查閱，日後請以出版社網站為準）：

- **Elsevier（SDEE、Ocean Engineering 等）**：作者可以把接受稿（accepted manuscript，自己的 Word 或 LaTeX 版本）放在個人、非商業的網站上，並附上 DOI 連結與 CC BY-NC-ND 4.0 授權標示。網站上的圖就是依這一條，取自接受稿、不做修改。請不要使用出版社排版後 PDF 裡的圖。
- **ASCE（JGGE 等）**：放單張圖需要先向出版社申請許可。
- **Springer（Acta Geotechnica、Natural Hazards 等）**：規定不夠明確，建議先詢問出版社，或用已發表的數值重新畫圖。
- 圖中如果有別人的照片、地圖或圖表，要另外取得對方同意。尚未發表的結果請不要放。

### 新增一則消息

打開 `_data/news.yml`，在最上面加兩行：

```yaml
- date: "2027-03"
  text: "What happened. *Italics* and [links](https://example.org) are allowed."
```

首頁只顯示最前面的 8 則。

### 新增研究室成員

打開 `_data/people.yml`，在 `phd:`、`ms:` 或 `undergrad:`（專題生）底下加一段：

```yaml
  - name: "Firstname Lastname"
    role: "M.S. student"
    photo: "firstname-lastname.jpg"   # 沒有照片就刪掉這一行，網站會顯示姓名縮寫
```

照片請先裁成正方形（建議 480 × 480 像素左右、JPG 檔），上傳到 `assets/img/people/`。上傳方式：在 GitHub 進入該資料夾，點 **Add file**，再點 **Upload files**。檔名請用英文小寫與連字號。

把同學的姓名和照片放上公開網站之前，請先取得本人同意。

### 成員畢業

把那一段從 `phd:` 或 `ms:` 剪下，貼到 `alumni:` 底下，並改成：

```yaml
  - name: "Firstname Lastname"
    degree: "M.S."
    year: 2027
    note: "NTU"
    photo: "firstname-lastname.jpg"   # 可留可刪
```

### 更換個人照片

個人照片共有五個檔案，都在 `assets/img/`：`yu-wei-hwang-640.jpg`、`yu-wei-hwang-640.webp`、`yu-wei-hwang-1000.jpg`、`yu-wei-hwang-1000.webp`（直式，寬 640 與 1000 像素）以及 `yu-wei-hwang-square-480.jpg`（正方形）。用相同檔名的新檔案覆蓋即可。分享連結時顯示的預覽圖 `assets/img/social-card.png`（1200 × 630）也含有這張照片，更換照片時請一併重做。

### 職稱或單位變更

職稱寫在幾個地方，變更時請一併修改：`_data/profile.yml`（`title`、`bio`、`bio_short`）、`_config.yml` 的 `description`、`cv.html` 最上方的 `description`，以及預覽圖 `assets/img/social-card.png`（圖上印有姓名與職稱，需要重做）。

### 新增研究室活動照片

Lab Members 頁面的「Lab life」相簿由 `_data/gallery.yml` 控制，照片放在 `assets/img/lab-life/`。

1. 每張照片準備兩個檔案：大圖（長邊約 1600 像素）和縮圖（長邊約 800 像素，檔名加上 `-800`），例如 `spring-trip.jpg` 與 `spring-trip-800.jpg`。手機原始檔通常帶有拍攝時間與地點等資訊，上傳前請先另存或匯出成不含這些資訊的檔案。
2. 把兩個檔案上傳到 `assets/img/lab-life/`。
3. 在 `_data/gallery.yml` 的 `photos:` 底下加一段：

```yaml
  - file: "spring-trip.jpg"
    thumb: "spring-trip-800.jpg"
    alt: "A short description of the picture for screen readers."
    caption: "Spring trip"
    featured: true        # 可省略；填 true 的照片會以大格顯示
    focus: "50% 40%"      # 可省略；裁切時要保留的位置（左右 上下）
```

要移除照片時，刪掉那一段，並刪除 `assets/img/lab-life/` 裡對應的兩個檔案。把 `photos:` 底下全部刪掉，整個相簿區塊就會自動隱藏。放上照片前，請確認照片中的人同意公開。照片裡如果有認得出來的路人，請在第一次上傳之前就先把臉模糊掉，因為 GitHub 會保留舊版本，事後才換檔案，原本的照片仍然找得到。

### 新增或更換課程影片

Teaching 頁面的「Soil Dynamics final project」區塊由 `_data/teaching.yml` 的 `project:` 控制，影片放在 `assets/video/`。

1. 每段影片準備兩個檔案：MP4 影片（H.264 編碼，建議寬 1280 像素以內、每個檔案 10 MB 以下）和一張靜態封面圖（JPG）。手機原始檔帶有拍攝時間與地點，也可能錄到現場的談話，上傳前請先轉檔，並移除聲音（網站會在每段影片下方標示「no sound」）。
2. 把兩個檔案上傳到 `assets/video/`。
3. 在 `project:` 的 `videos:` 底下加一段：

```yaml
    - file: "my-video.mp4"
      poster: "my-video.jpg"
      width: 1280           # 影片的寬與高（像素），直式影片就填直式的數字
      height: 720
      length: "30 s"
      alt: "Video: one sentence that says what the video shows."
      caption: "Short caption."
```

區塊的標題和說明文字是同一段裡的 `title` 和 `text`。把 `videos:` 底下全部刪掉，整個區塊就會自動隱藏。GitHub 單一檔案上限是 100 MB，影片請盡量短。

### 修改課程、獎項、演講

`_data/teaching.yml` 和 `_data/cv.yml` 的做法相同：複製一段、貼上、修改。

### 頁尾的造訪次數與世界地圖

數字來自免費的 [GoatCounter](https://www.goatcounter.com/)，每天自動更新一次（排在凌晨，但 GitHub 常會晚幾個小時，可能到早上才更新），平常不需要做任何事。同一位訪客在 8 小時內不論看幾頁都只算一次，也不使用 cookie。GoatCounter 是用 IP 位址加上瀏覽器來判斷是不是同一位訪客，所以換裝置或換網路會重複計算，多人共用同一個對外 IP 時則可能只算一次，數字請當作概估。

第一次設定：

1. 在 [GoatCounter](https://www.goatcounter.com/signup) 註冊免費帳號，並點驗證信裡的連結。
2. 登入後點右上角的帳號，選 **API**。Name 隨意填，權限只勾 **Read statistics**，按 **Add new**，再按 **show** 顯示 token 並複製。
3. 在這個 repository 的 **Settings**，左側選 **Secrets and variables**，再選 **Actions**，按 **New repository secret**。Name 填 `GOATCOUNTER_TOKEN`，Secret 貼上剛才的 token。token 等於密碼，請不要寫進任何檔案。
4. 在 `_config.yml` 的 `goatcounter:` 填入帳號名稱（網址 `.goatcounter.com` 前面那一段）。

設定完成後，頁尾不會馬上出現數字：要先有人造訪網站，再等到下一次更新（通常是隔天早上）才會顯示。想早點確認，可以自己打開網站看一頁，過一分鐘後再依下面的方式手動更新。

其他：

- 不想把自己算進去：用自己的瀏覽器打開網站首頁，在網址最後加上 `#toggle-goatcounter` 後按 Enter，沒有跳出提示就重新整理一次。提示裡寫 **DISABLED** 才表示不再計算；如果寫 **ENABLED**，表示又恢復計算，再重新整理一次即可。完成後把網址最後這一段刪掉。每個瀏覽器各做一次。
- GoatCounter 網站上的總數會比頁尾大，這是正常的：那裡把每個頁面分開計算，再加上一個名為 `visit` 的事件；頁尾只使用 `visit` 的次數。
- 想立刻更新：到 **Actions** 分頁，左側選 **Update visitor map**，按 **Run workflow**。
- 收到 GitHub 寄來 Update visitor map 失敗的通知：點進去看紅色的錯誤訊息，會說明是帳號名稱不對，還是 token 失效。token 失效時，重做上面的第 2 步，再到第 3 步的頁面，點 `GOATCOUNTER_TOKEN` 右側的鉛筆，貼上新的 token。
- 如果 **Actions** 分頁顯示 Update visitor map 已被停用（repository 超過 60 天沒有更新時，GitHub 會自動停用），按 **Enable workflow**，再按 **Run workflow**。
- 要關閉：把 `_config.yml` 改回 `goatcounter: ""`，計數和地圖就會一起消失。

## 四、編輯 YAML 檔的注意事項

- 每一行前面的空格（縮排）有意義，請保持和上下文一致，並使用空白鍵，不要用 Tab。
- 文字請放在英文雙引號 `"..."` 裡面。文字中如果需要雙引號，請寫成 `\"`。
- 如果網站在修改後幾分鐘仍沒有更新，通常是格式有誤。到 repository 的 **Actions** 分頁可以看到錯誤訊息，或在該檔案的 **History** 中還原到上一個版本。

## 五、讓網站上線（GitHub Pages）

如果檔案還沒有放到 GitHub：先在 GitHub 建立一個新的 repository，再把這個資料夾的內容全部上傳（`_site` 資料夾是本機預覽時產生的，不需要上傳）。

1. GitHub 免費方案的 Pages 只支援公開的 repository，所以要先把 repository 改為公開：**Settings**，拉到最下方的 Danger Zone，點 **Change repository visibility**，選 **Public**。
2. **Settings**，左側選 **Pages**。在 Build and deployment 的 Source 選 **Deploy from a branch**，Branch 選 `main`，資料夾選 `/ (root)`，按 **Save**。
3. 約 10 分鐘內，網站會出現在 `https://<帳號>.github.io/<repository 名稱>/`。
4. 如果希望網址是 `https://<帳號>.github.io/`，把 repository 改名為 `<帳號>.github.io` 即可（**Settings** 最上方的 Repository name）。網站內的連結都是相對路徑，改名後不需要修改任何檔案。
5. 之後如果有自己的網域，可以在同一個 Pages 設定頁的 Custom domain 填入。

repository 公開之後，裡面所有檔案和修改紀錄都是公開的，所以請不要把不適合公開的資料放進來。

## 六、不要放上網站的資料

- 手機與辦公室電話、生日、證件號碼、住家地址、銀行資料
- 尚未公開或仍在審查中的資料
- 計畫金額與計畫編號、教學評量分數
- 尚未發表的研究數據與結果
- 學生的學號、Email，以及未經本人同意的照片
- 論文全文 PDF（請用 DOI 連結），以及出版社沒有允許放在個人網站上的論文圖（見「新增或更換研究成果圖」）
