import { mcuratorPublicCopy } from '../copies/mcuratorCopy'
import type { BrandProfile } from '../types'

export const mcuratorBrand: BrandProfile = {
  id: 'mcurator',
  brandCore: 'HelpMeBuy Pro',
  brandShop: 'MCurator',
  appName: 'HelpMeBuy Pro MCurator',
  appSub: 'Daigou OS · 代購／現購／團購',
  documentTitle: 'MCurator — 代購 · 現購商城 · 團購 · HelpMeBuy Pro',
  gasDocumentTitle: 'HelpMeBuy Pro MCurator — 團務後台',
  spreadsheetMenuName: 'MCurator Suite',
  secretsPrefix: 'MCURATOR_',
  /** 部署 Pages 後可於 Apps Script 指令碼屬性 MCURATOR_PAGES_URL 覆寫 */
  defaultPagesUrl: '',
  jsonpCallbackPrefix: 'mcurator_cb_',
  storage: {
    groupbuy: 'mcurator_suite_gb_v1',
    ledger: 'mcurator_suite_ledger_v1',
    preorder: 'mcurator_suite_preorder_v1',
    storefrontCatalog: 'mcurator.storefront.catalog',
    storefrontCart: 'mcurator-storefront-cart',
    adminSessUntil: 'mcurator_suite_admin_sess_until',
    adminSessMark: 'mcurator_suite_admin_sess_v1',
    adminToken: 'mcurator_suite_admin_token',
    adminPepper: 'mcurator-suite-admin-gate-v1',
    adminLoginFails: 'mcurator.admin.loginFailCount',
    adminLoginLockUntil: 'mcurator.admin.loginLockUntil',
    adminLayoutMode: 'mcurator.admin.layoutMode',
    portalLayoutMode: 'mcurator.portal.layoutMode',
    ledgerClientId: 'mcurator_suite_ledger_cid_v1',
  },
  portalFallback: {
    title: 'MCurator 訂單自助查詢',
    intro: '輸入您的社群暱稱，即可快速查看代購、團購與現購訂單狀態。',
    websiteUrl: '',
    groupUrl: '',
    extraNote: '付款後請回傳後五碼；金額疑問請先聯絡團主再匯款。',
    lookupDesc:
      '請輸入在社群裡的名字。若有改名或無法查詢請私訊官方客服。查單密碼為 4 位數字，可自行修改。',
  },
  footerStats: {
    todayViews: 0,
    monthViews: 0,
    designerLine: '本網頁由 MCurator 團務系統維護',
    taxId: '',
    copyright: '© 2026 MCurator. All Rights Reserved.',
  },
  coupons: [
    { code: 'MC100', label: '滿千折百', type: 'fixed', value: 100, minSpend: 1000 },
    { code: 'SPOT95', label: '現貨 95 折', type: 'percent', value: 5, minSpend: 500 },
    { code: 'VIPSHIP', label: '滿 2000 運費補貼', type: 'fixed', value: 38, minSpend: 2000 },
  ],
  publicCopy: mcuratorPublicCopy,
}
