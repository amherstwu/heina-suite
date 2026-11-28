import { brandMarketingImages } from '../../brand/assets'

export const PORTAL_MARKETING_IMAGES = brandMarketingImages

/** 畫廊牆：多張圖拼貼用 */
export const PORTAL_GALLERY_WALL = [
  { src: brandMarketingImages.hero, alt: '精選展示與開箱' },
  { src: brandMarketingImages.goods, alt: '現貨與標本精品' },
  { src: brandMarketingImages.shipping, alt: '出貨與護照卡' },
  { src: brandMarketingImages.gallery, alt: '收藏品集合' },
  { src: brandMarketingImages.service, alt: '服務與說明' },
  { src: brandMarketingImages.street, alt: '田野與現場' },
] as const
