/** 可切換的套件品牌（同架構：代購／現購商城／團購） */
export type BrandId = 'heina' | 'mcurator'

export type BrandLineInvite = {
  label: string
  href: string
}

export type BrandProcessStep = {
  n: number
  title: string
  detail: string
}

export type BrandFaqItem = {
  q: string
  a: string
}

export type BrandRulesSection = {
  title: string
  bullets: string[]
}

export type BrandCoupon = {
  code: string
  label: string
  type: 'fixed' | 'percent'
  value: number
  minSpend: number
}

export type BrandPublicCopy = {
  officialLineUrl: string
  threadsUrl: string
  instagramUrl: string
  communityLineUrl: string
  lineOpenChatInvites: BrandLineInvite[]
  portalOfficialInfoDefault: string
  portalAboutDefault: string
  processSteps: BrandProcessStep[]
  faqItems: BrandFaqItem[]
  portalHeroSubtitleDefault: string
  portalHeroIntroDefault: string
  portalMembershipLead: string
  rulesBodySections: BrandRulesSection[]
}

export type BrandPortalFallback = {
  title: string
  intro: string
  websiteUrl: string
  groupUrl: string
  extraNote: string
  lookupDesc: string
}

export type BrandFooterStats = {
  todayViews: number
  monthViews: number
  designerLine: string
  taxId: string
  copyright: string
}

export type BrandStorageKeys = {
  groupbuy: string
  ledger: string
  preorder: string
  storefrontCatalog: string
  storefrontCart: string
  adminSessUntil: string
  adminSessMark: string
  adminToken: string
  adminPepper: string
  adminLoginFails: string
  adminLoginLockUntil: string
  adminLayoutMode: string
  portalLayoutMode: string
  ledgerClientId: string
}

export type BrandProfile = {
  id: BrandId
  /** 產品線核心名（後台頂欄左側） */
  brandCore: string
  /** 賣場／店家品牌 */
  brandShop: string
  /** 單行完整主標 */
  appName: string
  /** 副標 */
  appSub: string
  /** HTML &lt;title&gt; */
  documentTitle: string
  /** GAS 後台 HTML title */
  gasDocumentTitle: string
  /** 試算表選單名稱 */
  spreadsheetMenuName: string
  /** Apps Script 指令碼屬性前綴（HEINA_ / MCURATOR_） */
  secretsPrefix: string
  /** 預設 GitHub Pages 網址（可被指令碼屬性覆寫） */
  defaultPagesUrl: string
  /** JSONP callback 前綴 */
  jsonpCallbackPrefix: string
  storage: BrandStorageKeys
  portalFallback: BrandPortalFallback
  footerStats: BrandFooterStats
  coupons: BrandCoupon[]
  publicCopy: BrandPublicCopy
}
