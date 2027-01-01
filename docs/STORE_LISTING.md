# Chrome Web Store 上架手冊 (STORE_LISTING)

更新日期：2027-01-01  
狀態：**2027-01-01 已送審，待審查**（套件版本：v2027.1.1.0；發布者：HandyTools Lab；商品 ID：`nibaipgmabmbodnflcgenikepgampmno`；通過後自動發布）  
開源溯源：本專案是 [`nightmode/sprucemarks`](https://github.com/nightmode/sprucemarks)（原作者 Kai Nightmode，CC0 1.0，repo 已不存在，見 [`NOTICE.md`](../NOTICE.md)）的獨立維護 Fork。

登入 Google 帳號、付註冊費、同意條款、按「提交審查」只能由維護者本人操作，其餘材料都在這裡。

---

## 1. 要上傳的檔案

| 用途 | 檔案 |
|---|---|
| 套件 | GitHub Release 的 `sprucemarks-2027.1.1.0.zip`，或自己執行 `pwsh -NoProfile -File tools\pack_extension.ps1`，產出在 `dist/` |
| 商店圖示（128×128） | `deploy/images/icon/icon-default-128.png` |
| 截圖（1280×800） | `docs/store/1-options.png` 到 `docs/store/5-options-dark.png`，共 5 張，書籤都是假資料 |
| 小型宣傳圖（440×280，選填） | `docs/store/promo-440x280.png` |

商品名稱與簡短說明由套件自動帶入，不用貼：

- 英文：`Sprucemarks Fork - Bookmark Sorter`
- 中文：`Sprucemarks Fork - 自動書籤排序`

名稱保留「Fork」，是為了不讓人誤以為這是原作者的版本。

---

## 2. Store listing（商店資訊）

類別：`Workflow & Planning`。語言：`English`；再用頁面上方的語言選單切到中文（台灣）貼中文說明。

### 詳細說明（English）

```text
Sprucemarks Fork automatically sorts your bookmarks by title, date added, or URL. It keeps working in the background whenever you add, move, rename, or import bookmarks.

This is an independent fork of Sprucemarks by Kai Nightmode, who placed the original in the public domain (CC0 1.0) and no longer maintains it. The fork is maintained by SanHsien and is not endorsed by the original author.

What it does
• Sort by title (A–Z, Z–A), date added, or URL.
• Use one sort order for the bookmarks bar or other bookmarks, and a different one for their sub folders. Anything you do not turn on is left alone.
• Optionally list folders first.
• Find duplicate bookmarks, similar bookmarks, and empty folders. Nothing is removed until you select it and press the remove button.
• Review bookmarks added, modified, or removed in the last few days.
• Light and dark themes.

Good to know
• Sorting changes the real order of your bookmarks and cannot be undone. Export your bookmarks first if you want to keep the current order.
• Sorting is off until you turn it on.
• Do not use it together with another bookmark sorting extension. They may keep undoing each other's work.
• The interface is in English.

Privacy
• Everything runs on your device. The extension has no server, makes no network requests, and contains no analytics or ads.

Source code: https://github.com/SanHsien/sprucemarks
Support: https://github.com/SanHsien/sprucemarks/issues
```

### 詳細說明（中文）

```text
Sprucemarks Fork 會自動依標題、新增日期或網址排序書籤。新增、移動、改名或匯入書籤時，會在背景自動整理。

這是 Kai Nightmode 所作 Sprucemarks 的獨立維護版（Fork）。原作者已將作品釋出到公眾領域（CC0 1.0）並停止維護；本版由 SanHsien 維護，未經原作者背書。

功能
• 依標題（A–Z、Z–A）、新增日期或網址排序。
• 書籤列與其他書籤可各自設定，它們的子資料夾也能用另一種排序。沒開啟的部分不會動。
• 可選擇資料夾排在前面。
• 找出重複書籤、相似書籤與空資料夾。要你勾選並按下移除按鈕才會刪除。
• 查看最近幾天新增、修改、移除的書籤。
• 淺色與深色主題。

使用前請注意
• 排序會改變書籤的實際順序，無法復原。想保留原本順序，請先匯出書籤。
• 安裝後預設不排序，要自己開啟。
• 不要和其他書籤排序擴充功能一起使用，可能會互相覆蓋。
• 操作介面為英文。

隱私
• 全部在你的裝置上執行，沒有伺服器、不連線、沒有分析或廣告。

原始碼：https://github.com/SanHsien/sprucemarks
問題回報：https://github.com/SanHsien/sprucemarks/issues
```

首頁網址：`https://github.com/SanHsien/sprucemarks`  
支援網址：`https://github.com/SanHsien/sprucemarks/issues`

---

## 3. Privacy（隱私權）

### Single purpose

```text
Automatically sort the user's bookmarks by title, date added, or URL, and help the user keep them tidy.
```

### 權限理由

| 權限 | 貼上的內容 |
|---|---|
| `bookmarks` | `Reads bookmark titles, URLs, dates, and folders to sort them, and moves bookmarks into the order the user chose. Removes a duplicate bookmark, similar bookmark, or empty folder only after the user selects it and presses the remove button.` |
| `storage` | `Saves the user's sort options and theme, and a short history of recently added, modified, and removed bookmarks (title, URL, folder, time) shown on the Tools page. The history is kept only on the device, for about four days and at most 1,000 entries.` |

### Remote code

選「否，我沒有使用遠端程式碼」。

### Data usage

Google 規定，只在本機處理或儲存的使用者資料也要揭露（[User Data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq)）。

- 勾選 **Website content（網站內容）**：書籤的標題與網址。其他類別不勾。
- 下方三項聲明都符合，全部勾選：不賣給或轉給第三方、不用於與單一用途無關的目的、不用於信用評估或放貸。

### 隱私權政策網址

```text
https://sanhsien.github.io/sprucemarks/privacy.html
```

---

## 4. 送審步驟

1. 開啟 [Chrome Web Store 開發人員資訊主頁](https://chrome.google.com/webstore/devconsole)，用要公開的帳號登入。第一次要同意條款並付一次性註冊費。
   帳號的 email 建立後不能改，Google 建議為上架另開專用帳號。
2. 按「新增項目」，上傳 ZIP。
3. 依第 2 節填商店資訊，依第 3 節填隱私權。
4. 「發布」分頁維持免費、公開、所有地區。
5. 按「提交審查」。審查通過後，把本檔的狀態行改成已上架，並補上商店網址。

## 5. Microsoft Edge Add-ons

同一個 ZIP 與文案可用在 [Partner Center](https://partner.microsoft.com/dashboard/microsoftedge/overview)，帳號要另外註冊。
