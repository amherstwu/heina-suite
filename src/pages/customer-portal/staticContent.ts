import type { PortalAnnouncement, PortalConfig, PortalFaqItem, PortalProcessStep } from '../../api/types'
import { brand, footerStats, publicCopy } from '../../brand'

export const FOOTER_STATS = footerStats

const HEINA_ANNOUNCEMENTS: PortalAnnouncement[] = [
  {
    id: 'a1',
    title: '官賴回覆延遲公告',
    date: '2026/04/04',
    category: '重要',
    description: '客服回覆可能較平常延遲，請依公告為準。',
  },
  {
    id: 'a2',
    title: '跑馬燈',
    date: '2026/03/04',
    category: '系統',
    description: '最新消息將同步於社群與此區更新。',
  },
  {
    id: 'a3',
    title: '延遲出貨公告',
    date: '2026/03/04',
    category: '延遲',
    description: '部分訂單因日本官方出貨延後，詳見各團狀態。',
  },
  {
    id: 'a4',
    title: '日本連線預購提醒',
    date: '2026/03/01',
    category: '活動',
    description: '預購商品請留意結單日與付款期限。',
  },
  {
    id: 'a5',
    title: '出貨批次更新',
    date: '2026/02/28',
    category: '出貨',
    description: '本週出貨名單已於社群公告，可由此查單確認。',
  },
]

const MCURATOR_ANNOUNCEMENTS: PortalAnnouncement[] = [
  {
    id: 'mc1',
    title: '確認訂單前請閱讀交易須知',
    date: '2026/11/28',
    category: '重要',
    description: '請核對 LINE 報價中的標本照片、品項、金額、付款方式、預計交付與是否可能需補運費。',
  },
  {
    id: 'mc2',
    title: '匯率與運費二補說明',
    date: '2026/11/28',
    category: '系統',
    description: '歐元／美金為參考換算；日圓固定 ¥1＝NT$0.30。大件包裹依出貨地計費重量二補。',
  },
  {
    id: 'mc3',
    title: '標本品相與修補核對',
    date: '2026/11/28',
    category: '提醒',
    description: '下單前可要求正反面、比例尺與修補處近照；未提供資料會標註待確認。',
  },
]

export const DEFAULT_ANNOUNCEMENTS: PortalAnnouncement[] =
  brand.id === 'mcurator' ? MCURATOR_ANNOUNCEMENTS : HEINA_ANNOUNCEMENTS

/** Brand-aware defaults (Heina vs 跡錄 MCurator). */
export const FAQ_ITEMS: { q: string; a: string }[] = publicCopy.faqItems.map((x) => ({ ...x }))

export const PROCESS_STEPS: { n: number; title: string; detail: string }[] = publicCopy.processSteps.map(
  (s) => ({ ...s }),
)

export type SocialRow = {
  id: string
  label: string
  description: string
  href: string
  icon: 'line' | 'bag' | 'insta' | 'threads' | 'box' | 'users'
}

/** 由 Portal 設定組出 6 條 SNS（缺連結時仍顯示列，href 為 # 並於 UI 標示待設定） */
export function buildSocialRows(p: PortalConfig): SocialRow[] {
  const lineFriend = p.lineFriendUrl || p.serviceUrl || ''
  const lineShop = p.lineShoppingUrl || p.groupUrl || ''
  const insta = p.instagramUrl || (p.websiteUrl?.includes('instagram') ? p.websiteUrl : '') || ''
  const threads = p.threadsUrl || ''
  const preorder = p.preorderShopUrl || ''
  const spot = p.spotShopUrl || p.linePayUrl || ''
  const isMc = brand.id === 'mcurator'

  return [
    {
      id: 'line-friend',
      label: isMc ? '官方 LINE 私訊' : '加官方賴好友',
      description: isMc ? '化石詢價、報價確認、付款與售後協助' : '訂單問題、改名、付款與客服協助',
      href: lineFriend || '#',
      icon: 'line',
    },
    {
      id: 'line-shop',
      label: isMc ? '標本代尋詢價' : 'LINE購物社群',
      description: isMc ? '傳連結、照片或標本名稱即可詢價' : '新品公告、喊單與社群更新',
      href: lineShop || '#',
      icon: 'users',
    },
    {
      id: 'ig',
      label: 'Official Instagram',
      description: isMc ? '標本分享與最新到貨' : '商品分享、開箱與最新消息',
      href: insta || '#',
      icon: 'insta',
    },
    {
      id: 'threads',
      label: 'Official Threads',
      description: isMc ? '代購公告與到貨提醒' : '日常更新與公告提醒',
      href: threads || '#',
      icon: 'threads',
    },
    {
      id: 'preorder',
      label: isMc ? '代購指南' : '預購下單賣場',
      description: isMc ? '流程、品相、匯率與運費二補' : '目前開放預購商品',
      href: preorder || (isMc ? '#guide' : '#'),
      icon: 'bag',
    },
    {
      id: 'spot',
      label: isMc ? '訂單查詢' : '現貨賣場',
      description: isMc ? '查付款狀態與到貨進度' : '可直接購買的現貨商品',
      href: spot || (isMc ? '#order-search' : '#'),
      icon: 'box',
    },
  ]
}

export function announcementsFor(p: PortalConfig): PortalAnnouncement[] {
  const a = p.announcements
  if (Array.isArray(a) && a.length > 0) return a
  return DEFAULT_ANNOUNCEMENTS
}

export function faqFor(p: PortalConfig): PortalFaqItem[] {
  const f = p.faqItems
  if (Array.isArray(f) && f.length > 0) return f
  return FAQ_ITEMS
}

export function processStepsFor(p: PortalConfig): PortalProcessStep[] {
  const s = p.processSteps
  if (Array.isArray(s) && s.length > 0) return s
  return PROCESS_STEPS
}
