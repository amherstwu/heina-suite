/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GAS_URL?: string
  /** heina（預設）｜mcurator — 同一架構的品牌／團務部署 */
  readonly VITE_BRAND?: string
  readonly VITE_BASE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
