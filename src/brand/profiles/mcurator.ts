import { mcuratorPublicCopy } from '../copies/mcuratorCopy'
import type { BrandProfile } from '../types'

export const mcuratorBrand: BrandProfile = {
  id: 'mcurator',
  brandCore: 'HelpMeBuy Pro',
  brandShop: '跡錄 MCurator',
  appName: 'HelpMeBuy Pro 跡錄 MCurator',
  appSub: '化石標本代購 · 代尋 · 團務',
  documentTitle: '跡錄 MCurator — 化石標本代購 · 代尋 · HelpMeBuy Pro',
  gasDocumentTitle: 'HelpMeBuy Pro 跡錄 MCurator — 團務後台',
  spreadsheetMenuName: '跡錄 MCurator Suite',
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
    title: '跡錄 MCurator 訂單自助查詢',
    intro: '輸入您的社群暱稱，即可查看化石標本代購的付款與到貨進度。',
    websiteUrl: '',
    groupUrl: '',
    extraNote: '請核對 LINE 報價中的標本照片、金額與是否可能需補運費；疑問請先私訊官方 LINE。',
    lookupDesc:
      '請輸入在社群裡的名字。若有改名或無法查詢請私訊官方 LINE。查單密碼為 4 位數字，可自行修改。',
  },
  footerStats: {
    todayViews: 0,
    monthViews: 0,
    designerLine: '本網頁由 跡錄 MCurator 團務系統維護',
    taxId: '',
    copyright: '© 2026 跡錄 MCurator. All Rights Reserved.',
  },
  coupons: [
    { code: 'MC100', label: '滿千折百', type: 'fixed', value: 100, minSpend: 1000 },
    { code: 'SPOT95', label: '現貨 95 折', type: 'percent', value: 5, minSpend: 500 },
    { code: 'VIPSHIP', label: '滿 2000 運費補貼', type: 'fixed', value: 38, minSpend: 2000 },
  ],
  publicCopy: mcuratorPublicCopy,
}
