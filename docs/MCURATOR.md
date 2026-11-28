# MCurator 團務系統（自 Heina shop 架構複製）

同一套 **HelpMeBuy Pro** 架構，切換品牌為 **MCurator**，供：

| 能力 | 路由／模組 |
|------|------------|
| 代購／團務後台 | `#/login` → `#/dashboard`、開團、訂單、進貨… |
| 現購商城 | `#/shop`、`#/cart`、`#/checkout`；後台 `#/spot-shop` |
| 團購／預購 | `#/open-groups`、顧客查單 `#/lookup`、GAS 團購分頁 |

與 Heina 共用程式碼；以 `VITE_BRAND=mcurator`（或 `vite --mode mcurator`）建置，**本機儲存鍵、後台 session、優惠券碼、預設文案** 皆與 Heina 隔離，可同瀏覽器並存兩套預覽資料。

## 視覺（Field Curator）

MCurator 使用獨立配色與字體（`html[data-brand="mcurator"]` + `src/brand/mcuratorTheme.css`），與 Heina 粉色手帳／靛紫商城分離：

| Token | 用途 |
|-------|------|
| `#3d6b5c` / `#7ab8a4` / `#c8ebe0` | 主色、霧綠、標記漸層（對齊 logo） |
| `#1a2e28` / `#eef2ef` | 墨色字、頁面底 |
| `#a8893f` | 礦物黃銅強調（CTA／點綴） |
| Fraunces + Noto Sans TC | 標題／內文 |

後台預設殼層與 `colorPreset=default` 在 mcurator 建置下改走森林策展色，不沿用馬卡龍粉。

## 本機開發

```bash
npm install
npm run dev:mcurator
```

開啟終端機顯示的網址（預設 `http://127.0.0.1:5280/`）。未接 GAS 時資料寫入 `localStorage`（鍵名以 `mcurator_suite_*` 開頭）。

## 建置前端

```bash
npm run build:mcurator
```

產出 `dist/`，標題與品牌字樣為 MCurator。

## Apps Script 部署（獨立試算表）

1. **另建一本試算表**（不要與 Heina 共用），開啟 Apps Script。
2. 指令碼屬性設定：
   - `SUITE_BRAND` = `mcurator`
   - `MCURATOR_ADMIN_PASSWORD` 後台登入
   - `MCURATOR_LOOKUP_PIN` 四位數查單預設密碼（選用）
   - `MCURATOR_BANK_PASSWORD` 匯款帳號查詢密碼（選用）
   - `MCURATOR_PAGES_URL` 顧客前台網址（選用）
3. 本機：

```bash
npm run build:gas:mcurator
# 或
npm run deploy:mcurator
```

4. 將 `deploy/apps-script-bundle/index.html` 與 `Code.gs` 貼入該專案後**重新部署** Web App。
5. 試算表選單會顯示 **MCurator Suite → 初始化分頁**。

## GitHub Pages（建議獨立站）

Heina 正式站仍用預設 `npm run build`（`VITE_BRAND` 未設＝heina）。

MCurator 請另開倉庫或另設 workflow，建置時帶：

```yaml
env:
  VITE_BRAND: mcurator
  VITE_GAS_URL: ${{ vars.VITE_GAS_URL_MCURATOR }}
  VITE_BASE: /
```

並在對應的 Apps Script 設定 `MCURATOR_PAGES_URL`。

## 顧客／後台入口（與 Heina 相同 hash）

| Hash | 用途 |
|------|------|
| `#/lookup` | 顧客查單（代購／團購／預購） |
| `#/shop` | 現購商城 |
| `#/open-groups` | 開團目錄 |
| `#/login` | 團務後台 |

社群連結（LINE／IG 等）請於後台 **顧客專區內容** 或試算表 `系統設定` 填入；MCurator 預設文案刻意不帶 Heina 的公開連結。
