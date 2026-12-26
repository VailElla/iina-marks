<p align="center">
  <a href="./README.md">English</a> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <strong>繁體中文</strong> &nbsp;·&nbsp; <a href="./README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="./README.ko.md">한국어</a><br>
  <a href="./README.es.md">Español</a> &nbsp;·&nbsp; <a href="./README.fr.md">Français</a> &nbsp;·&nbsp; <a href="./README.de.md">Deutsch</a> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <a href="./README.pt-BR.md">Português</a>
</p>

# IINA Marks

在 [IINA](https://iina.io/) 播放本地影片時，按 **B** 打點，或按 **I** 和 **O** 標記片段的起止位置。之後可以補充備註，並將該影片的 JSON 或 CSV 檔案交給剪輯人員或處理指令碼。

[下載外掛](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## 安裝

在 IINA 設定 → 外掛中，使用 `VailElla/iina-marks` 從 GitHub 安裝。或者，使用 IINA 開啟下載的 `.iinaplgz` 檔案。啟用 **IINA Marks**，然後重新開啟您的影片。已在 Apple 晶片上的 IINA 1.5.2 版本上測試。無需其他工具。

| 鍵 | 操作 |
| --- | --- |
| B | 立即打點 |
| I | 開始一個範圍 |
| O | 在稍後的位置結束該範圍 |
| J / K | 前往上一個或下一個標記點，在兩端迴圈 |
| Control + M | 開啟標記側邊欄 |

無需使用 Shift 鍵按字母鍵。所有操作均可在外掛選單中進行。為避免與其他外掛衝突，請在外掛偏好設定中更改 mpv 鍵名，或輸入 `none`，然後重啟 IINA。

## 檢視與匯出

在側邊欄中點選時間即可跳轉至該時間。**備註**會替換該行上的備註。確認後使用**×**移除標記。可以在範圍內新增單點標記。匯出前完成或取消已開啟的範圍。

在側邊欄底部點選 **JSON** 或 **CSV**。對於 `Interview.mp4`，外掛會在原始檔旁建立 `Interview.json` 或 `Interview.csv`。現有檔名會新增數字字尾。目錄必須可寫。每次匯出都會包含檔名，且僅包含該影片的標記，並按時間順序排列。使用 JSON 可精確保留註釋文字。CSV 會在類似公式的文字前新增撇號，以便 電子表格軟體識別。

```json
{
  "version": 1,
  "video": "Interview.mp4",
  "unit": "seconds",
  "marks": [
    {"id":"a","type":"point","start":18.25,"end":null,"note":"Check spelling"},
    {"id":"b","type":"range","start":42.3,"end":69.8,"note":"Opening answer"}
  ]
}
```

## 儲存與隱私

標記和未完成範圍會自動儲存在外掛的本地資料目錄中，以絕對檔案路徑為鍵。移動或重新命名影片會破壞關聯。請先匯出。在同一路徑替換影片會複用其標記。匯出時會省略父路徑。它們是交接檔案，在此版本中無法匯入。

該外掛利用 IINA 的螢幕顯示和檔案訪問功能進行本地儲存和匯出。它不會發起網路請求，不執行外部命令，也絕不會寫入影片。筆記和檔名可能包含私人資訊。分享前請仔細檢視。

## 開發

使用 Node.js 22 或更高版本執行 `node --test test.js`。在 macOS 上執行 `./package.sh` 以構建釋出歸檔。該外掛本身使用純 JavaScript 和 HTML。若要進行播放檢查，請使用測試影片，在全屏模式下標記兩個點和一段範圍，新增備註，重新開啟，跳轉，並比較這兩個匯出結果。

J/K導航約定靈感來源於 [Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro)。該外掛是獨立開發的，使用了 OpenAI Codex。採用 [MIT 許可證](LICENSE) 授權。
