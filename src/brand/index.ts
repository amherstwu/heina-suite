import { resolveBrand } from './resolve'

export type {
  BrandCoupon,
  BrandFaqItem,
  BrandFooterStats,
  BrandId,
  BrandLineInvite,
  BrandPortalFallback,
  BrandProcessStep,
  BrandProfile,
  BrandPublicCopy,
  BrandRulesSection,
  BrandStorageKeys,
} from './types'
export { listBrandIds, parseBrandId, resolveBrand } from './resolve'

/** 目前建置／執行中的品牌設定 */
export const brand = resolveBrand()

export const BRAND_ID = brand.id
export const APP_BRAND_CORE = brand.brandCore
export const APP_BRAND_SHOP = brand.brandShop
export const APP_NAME = brand.appName
export const APP_SUB = brand.appSub
export const publicCopy = brand.publicCopy
export const portalFallback = brand.portalFallback
export const footerStats = brand.footerStats
export const brandCoupons = brand.coupons
export const brandStorage = brand.storage
