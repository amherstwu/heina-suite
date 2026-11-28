import { useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  ArrowRight,
  Gift,
  MessageCircle,
  Package,
  Plane,
  Search,
  Shield,
  Sparkles,
  Truck,
} from 'lucide-react'
import { HEINA_OFFICIAL_LINE_URL } from '../../daigou/heinaPublicCopy'
import { APP_BRAND_SHOP } from '../../daigou/constants'
import { brand, brandCoupons } from '../../brand'
import { PORTAL_MARKETING_IMAGES } from '../customer-portal/portalMarketingImages'
import { usePortalLayoutMode } from '../customer-portal/portalLayoutPreference'
import { usePublicCatalog } from '../../storefront/usePublicCatalog'
import { PublicProductCard } from './PublicProductCard'
import './marketing-home.css'
import './marketing-home.layout.css'

const isMc = brand.id === 'mcurator'

const STATS = isMc
  ? ([
      { value: '€1=48', label: '歐元參考' },
      { value: 'US$1=43', label: '美金參考' },
      { value: '¥1=0.30', label: '日圓固定' },
      { value: 'LINE', label: '私訊詢價' },
    ] as const)
  : ([
      { value: '8,000+', label: '累積跟團' },
      { value: '0.29', label: '常態匯率' },
      { value: '<24h', label: '客服回覆' },
      { value: '72%', label: '回購率' },
    ] as const)

const BENTO = isMc
  ? ([
      {
        icon: Plane,
        tone: 'teal',
        title: '化石標本代購 · 代尋',
        desc: '傳商品連結、照片或標本名稱即可詢價；可一併說明預算、尺寸與產地偏好。',
        className: 'wide',
        image: PORTAL_MARKETING_IMAGES.shipping,
      },
      {
        icon: Package,
        tone: 'pink',
        title: '標本品相核對',
        desc: '下單前可要求正反面、比例尺與修補處近照；未提供資料會標註待確認。',
        className: 'tall',
        image: PORTAL_MARKETING_IMAGES.goods,
      },
      {
        icon: Truck,
        tone: 'violet',
        title: '運費二補透明',
        desc: '美國 NT$400／kg、歐洲 NT$380／kg、日本 NT$200／kg（包裝後計費重量）。',
        className: '',
        image: null as string | null,
      },
      {
        icon: Shield,
        tone: 'violet',
        title: '交易須知',
        desc: '確認訂單前請核對 LINE 報價中的照片、金額與是否可能需補運費。',
        className: 'wide',
        image: null as string | null,
      },
    ] as const)
  : ([
      {
        icon: Plane,
        tone: 'teal',
        title: '日本連線 · 預購跟團',
        desc: '駿河屋、安美與當期行程同步更新，許願版＋記事本喊單，回國後統一通知結帳。',
        className: 'wide',
        image: PORTAL_MARKETING_IMAGES.shipping,
      },
      {
        icon: Package,
        tone: 'pink',
        title: '現貨商城',
        desc: '台灣已到貨品項，官網下單、賣貨便出貨，庫存與後台同步。',
        className: 'tall',
        image: PORTAL_MARKETING_IMAGES.goods,
      },
      {
        icon: Truck,
        tone: 'violet',
        title: '物流透明可查',
        desc: '輸入暱稱或訂單編號，即時看付款、出貨與抵台進度。',
        className: '',
        image: null as string | null,
      },
      {
        icon: Shield,
        tone: 'violet',
        title: '安心代購規則',
        desc: '首次交易身份確認、明確匯率公告，代購不適用七天鑑賞期。',
        className: 'wide',
        image: null as string | null,
      },
    ] as const)

const STEPS = isMc
  ? ([
      { n: 1, title: 'LINE 私訊詢價', desc: '提供標本資訊與偏好' },
      { n: 2, title: '確認報價', desc: '新臺幣報價與運費說明' },
      { n: 3, title: '付款採購', desc: '依通知付款，異動先聯絡' },
      { n: 4, title: '到貨通知', desc: '寄送或取件資訊' },
    ] as const)
  : ([
      { n: 1, title: '加入官方 LINE', desc: '完成留資料與身份確認' },
      { n: 2, title: '跟團喊單', desc: '連線記事本或預購留言' },
      { n: 3, title: '回國結帳', desc: '統一通知付款與運費' },
      { n: 4, title: '查單取貨', desc: '賣貨便或面交取貨' },
    ] as const)

/** 手機版獨立行銷頁；電腦版併入 #/lookup */
export function PublicHomePage() {
  const { effectiveLayout } = usePortalLayoutMode()
  const { products, loading } = usePublicCatalog()
  const featured = products.slice(0, 4)

  useEffect(() => {
    if (effectiveLayout === 'desktop') return
    document.documentElement.scrollTop = 0
  }, [effectiveLayout])

  if (effectiveLayout === 'desktop') {
    return <Navigate to="/lookup" replace />
  }

  return (
    <div className="mkt-page">
      <section className="mkt-hero">
        <div className="mkt-hero-glow" aria-hidden />
        <div className="mkt-hero-inner">
          <div>
            <span className="mkt-badge">
              <Sparkles size={14} />
              {isMc ? '化石標本代購 · 代尋' : '代購 · 現購 · 團購'}
            </span>
            <h1>
              {APP_BRAND_SHOP}
              <span>{isMc ? '詢價 · 報價 · 到貨一站查詢' : '連線現貨 · 預購 · 一站查物流'}</span>
            </h1>
            <p className="mkt-hero-lead">
              {isMc
                ? `看到想收藏的化石，透過 LINE 私訊即可詢價。${APP_BRAND_SHOP} 協助核對標本資料、報價與到貨進度。`
                : `從連線喊單到回國出貨，${APP_BRAND_SHOP} 把代購、現購商城與團購進度變得清楚好跟。現貨可直購，跟團訂單隨時查進度。`}
            </p>
            <div className="mkt-cta-row">
              <Link to={isMc ? '/lookup#guide' : '/shop'} className="mkt-btn-glow">
                {isMc ? <MessageCircle size={18} /> : <Gift size={18} />}
                {isMc ? '閱讀代購指南' : '逛現貨商城'}
              </Link>
              <Link to="/lookup" className="mkt-btn-outline">
                <Search size={18} />
                查訂單／物流
              </Link>
              {HEINA_OFFICIAL_LINE_URL ? (
                <a href={HEINA_OFFICIAL_LINE_URL} target="_blank" rel="noreferrer" className="mkt-btn-outline">
                  <MessageCircle size={18} />
                  官方 LINE
                </a>
              ) : null}
            </div>
          </div>
          <div className="mkt-hero-visual">
            <img
              src={PORTAL_MARKETING_IMAGES.hero}
              alt={`${APP_BRAND_SHOP} 代購與現貨示意`}
              className="mkt-hero-photo"
              loading="eager"
              decoding="async"
            />
            <div className="mkt-hero-card-stack">
              <div className="mkt-float-card a">
                <h3>{isMc ? '代購流程' : '本週開團預告'}</h3>
                <p>{isMc ? '詢價 · 報價 · 付款 · 到貨' : '代購連線 · 團購 · 現貨補貨'}</p>
                <div className="mkt-float-stat">{isMc ? 'LINE 私訊詢價' : '許願版開放中'}</div>
              </div>
              <div className="mkt-float-card b">
                <h3>{isMc ? '匯率參考' : '現貨熱銷'}</h3>
                <p>{isMc ? '€48 · US$43 · ¥0.30' : '商城上架精選'}</p>
                <div className="mkt-float-stat">
                  {isMc ? '以訂單報價為準' : loading ? '…' : `${products.length} 件`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mkt-stats">
        {STATS.map((s) => (
          <div key={s.label} className="mkt-stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <section className="mkt-section">
        <div className="mkt-section-head">
          <h2>{isMc ? `為什麼選擇 ${APP_BRAND_SHOP}？` : `為什麼跟 ${APP_BRAND_SHOP}？`}</h2>
          <p>
            {isMc
              ? '從詢價、核對品相、報價到到貨通知，標本資料與運費說明一次說清楚。'
              : '代購不只是買東西——是從喊單、付款到取貨都說清楚的一條龍服務。'}
          </p>
        </div>
        <div className="mkt-bento">
          {BENTO.map((b) => (
            <article key={b.title} className={`mkt-bento-card ${b.tone} ${b.className}`}>
              {b.image ? (
                <img src={b.image} alt="" className="mkt-bento-photo" loading="lazy" decoding="async" />
              ) : null}
              <div className="mkt-bento-icon">
                <b.icon size={22} />
              </div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-promo-row">
          {isMc ? (
            <Link to="/lookup#guide" className="mkt-promo hot">
              <span className="mkt-promo-tag">下單前必讀</span>
              <h3>化石代購指南</h3>
              <p>代購流程、標本品相、匯率換算與運費二補，確認訂單前請先核對。</p>
              <span className="mkt-promo-arrow">
                閱讀指南 <ArrowRight size={16} />
              </span>
            </Link>
          ) : (
            <Link to="/shop" className="mkt-promo hot">
              <span className="mkt-promo-tag">限時優惠</span>
              <h3>現貨滿千折百</h3>
              <p>
                官網購物車輸入優惠碼 {brandCoupons[0]?.code || 'SPOT95'}
                ，現貨商品滿門檻即可折抵。
              </p>
              <span className="mkt-promo-arrow">
                前往商城 <ArrowRight size={16} />
              </span>
            </Link>
          )}
          <Link to="/lookup" className="mkt-promo cool">
            <span className="mkt-promo-tag">{isMc ? '代購必備' : '跟團必備'}</span>
            <h3>訂單／物流查詢</h3>
            <p>
              {isMc
                ? '輸入社群暱稱或訂單編號，查看付款狀態與到貨進度。'
                : '團購與預購一次查，付款狀態、抵台進度與物流號碼一目了然。'}
            </p>
            <span className="mkt-promo-arrow">
              立即查詢 <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-section-head">
          <h2>{isMc ? '四步驟開始代購' : '四步驟輕鬆跟團'}</h2>
          <p>
            {isMc
              ? '看到想收藏的化石，透過 LINE 私訊即可詢價。'
              : '第一次交易請先私訊官方 LINE，我們會協助完成身份確認。'}
          </p>
        </div>
        <div className="mkt-steps">
          {STEPS.map((s) => (
            <div key={s.n} className="mkt-step">
              <div className="mkt-step-num">{s.n}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {!isMc ? (
        <section className="mkt-section mkt-products">
          <div className="mkt-section-head">
            <h2>現貨精選</h2>
            <p>已到台現貨，下單後請至官方 LINE 確認付款與出貨。</p>
          </div>
          {loading ? (
            <p className="text-center text-slate-500">載入商品中…</p>
          ) : featured.length === 0 ? (
            <p className="text-center text-slate-500">現貨補貨中，歡迎先至顧客專區看公告或私訊 LINE。</p>
          ) : (
            <div className="sf-grid">
              {featured.map((p) => (
                <PublicProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
          {featured.length > 0 ? (
            <div className="mkt-cta-row mkt-cta-row-center" style={{ marginTop: '2rem' }}>
              <Link to="/shop" className="mkt-btn-outline">
                查看全部現貨 <ArrowRight size={16} />
              </Link>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="mkt-cta-band">
        <h2>{isMc ? '準備開始收藏了嗎？' : '準備好了嗎？'}</h2>
        <p>
          {isMc
            ? `傳商品連結、照片或標本名稱即可詢價。訂單進度也可在顧客專區查詢。`
            : `無論是搶現貨、跟連線，或查詢手上的訂單，${APP_BRAND_SHOP} 都在這裡。`}
        </p>
        <div className="mkt-cta-row">
          <Link to="/lookup" className="mkt-btn-glow">
            進入顧客專區
          </Link>
          {HEINA_OFFICIAL_LINE_URL ? (
            <a href={HEINA_OFFICIAL_LINE_URL} target="_blank" rel="noreferrer" className="mkt-btn-outline">
              聯絡官方 LINE
            </a>
          ) : null}
        </div>
      </section>
    </div>
  )
}
