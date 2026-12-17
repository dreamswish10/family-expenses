# 家庭支出

家庭月度支出表的瀏覽網頁（GitHub Pages）。資料以 AES-256-GCM 加密存放在 `data.enc.json`，需輸入家庭共用密碼才能在瀏覽器內解密顯示。

## 更新資料

1. 從試算表匯出最新資料成 `data.json`（不要放進 repo）。
2. `node encrypt.mjs /path/to/data.json /path/to/password.txt data.enc.json`
3. commit 並 push `data.enc.json`。
