# 團務恢復包（2026-12-16）

從 Google「開團明細」重建，已上傳本 repo。

| 檔案 | 說明 |
|------|------|
| `HeinaDataPack-recovery-2026-12-16.xlsx` | 可匯入的 HeinaDataPack（訂單明細／銀行日記帳／系統設定） |
| `summary.json` | 247 團清單摘要 |

Google 恢復庫（同一份資料）：  
https://docs.google.com/spreadsheets/d/1Q9B0A0X9N6QrPoe4ygeA1MVlJICOd7Y-yPjVl3vAlu0/edit

## 寫回官網

1. 合併本 PR 後，GitHub Pages 會更新前端（含整合頁還原 UI）
2. 後台 → `#/integrations` →「上架 Ready：Sheets／Excel 資料包」上傳本目錄的 `.xlsx`（建議 merge，或只選訂單明細）
3. 若要用一鍵從恢復庫試算表寫回，需同步部署最新 `deploy/apps-script-bundle/Code.gs`
