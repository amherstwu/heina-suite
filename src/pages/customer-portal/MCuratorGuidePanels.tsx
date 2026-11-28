import { useState } from 'react'
import {
  Calculator,
  Camera,
  ClipboardList,
  Gem,
  MessageCircle,
  Package,
  Ruler,
  Search,
  Truck,
  Wallet,
} from 'lucide-react'
import { APP_BRAND_SHOP } from '../../daigou/constants'
import flowSpecimen from '../../assets/marketing/mcurator/gas/mcurator-guide-flow-specimen.jpg'
import noticeSpecimen from '../../assets/marketing/mcurator/gas/mcurator-guide-notice-specimen.jpg'
import fxSpecimen from '../../assets/marketing/mcurator/gas/mcurator-guide-fx-specimen.jpg'
import './mcuratorGuidePanels.css'

type Props = {
  variant?: 'lookup' | 'portal' | 'admin'
  className?: string
}

const STEPS = [
  {
    n: 1,
    title: 'LINE 私訊詢價',
    detail: '傳商品連結、照片或標本名稱。可說明預算、尺寸與產地偏好。',
    Icon: MessageCircle,
  },
  {
    n: 2,
    title: '核對標本與報價',
    detail: '確認標本資料並提供新臺幣報價，說明是否可能需補國際運費。',
    Icon: ClipboardList,
  },
  {
    n: 3,
    title: '確認付款',
    detail: '確認報價後，依 LINE 通知的方式付款。',
    Icon: Wallet,
  },
  {
    n: 4,
    title: '採購與運送',
    detail: '安排採購。若已售出或賣家調價，會先聯絡你。',
    Icon: Truck,
  },
  {
    n: 5,
    title: '到貨通知',
    detail: '標本到貨後，透過 LINE 通知寄送或取件資訊。',
    Icon: Package,
  },
] as const

const NOTICE_CARDS = [
  {
    title: '標本資料',
    detail: '核對學名、地質年代、地層與產地。未提供的欄位會標註「待確認」。',
    Icon: ClipboardList,
    tone: 'teal',
  },
  {
    title: '原件與複製品',
    detail: '確認是否為化石原件，以及是否有拼接、補配或補色。',
    Icon: Gem,
    tone: 'gold',
  },
  {
    title: '保存與修補',
    detail: '留意裂紋、缺件或修補。可要求正反面、側面與修補處近照。',
    Icon: Search,
    tone: 'coral',
  },
  {
    title: '尺寸與包裝',
    detail: '確認含母岩的整體尺寸與重量。大件／易碎會先說明加固與運送方式。',
    Icon: Ruler,
    tone: 'sky',
  },
] as const

const FX = [
  { code: 'EUR', label: '歐元', rate: '48', unit: '€1 = NT$' },
  { code: 'USD', label: '美金', rate: '43', unit: 'US$1 = NT$' },
  { code: 'JPY', label: '日圓', rate: '0.30', unit: '¥1 = NT$' },
] as const

const SHIP = [
  { region: '美國出貨', rate: '400' },
  { region: '歐洲出貨', rate: '380' },
  { region: '日本出貨', rate: '200' },
] as const

const PANELS = [
  { id: 'flow', title: '化石標本代購', kicker: '代購與代尋' },
  { id: 'notice', title: '標本與到貨須知', kicker: '購買前核對' },
  { id: 'fx', title: '匯率與運費', kicker: '換算與二補' },
] as const

export function MCuratorGuidePanels({ variant = 'lookup', className = '' }: Props) {
  const [slide, setSlide] = useState(0)
  const panel = PANELS[slide]

  return (
    <div className={`mc-guide ${className} mc-guide--${variant}`.trim()}>
      <div className="mc-guide-shell">
        <header className="mc-guide-top">
          <p className="mc-guide-brand">{APP_BRAND_SHOP}</p>
          <span className="mc-guide-page">
            {slide + 1} / {PANELS.length}
          </span>
        </header>

        <div className="mc-guide-heading">
          <div>
            <p className="mc-guide-kicker">{panel.kicker}</p>
            <h3 className="mc-guide-title">{panel.title}</h3>
            {slide === 0 ? (
              <p className="mc-guide-lead">
                看到想收藏的化石，或想找特定種類、產地的標本，歡迎透過 LINE 私訊詢價。
              </p>
            ) : null}
            {slide === 1 ? (
              <p className="mc-guide-lead">購買前先核對資料、品相與修復紀錄。</p>
            ) : null}
            {slide === 2 ? (
              <p className="mc-guide-lead">確認訂單前，請核對報價中的金額與是否可能需補運費。</p>
            ) : null}
          </div>
          <div className="mc-guide-specimen" aria-hidden>
            <img
              src={slide === 0 ? flowSpecimen : slide === 1 ? noticeSpecimen : fxSpecimen}
              alt=""
            />
          </div>
        </div>

        {slide === 0 ? (
          <div className="mc-guide-body">
            <ol className="mc-guide-steps">
              {STEPS.map((s) => (
                <li key={s.n} className="mc-guide-step">
                  <span className="mc-guide-step-num">{s.n}</span>
                  <div className="mc-guide-step-icon">
                    <s.Icon size={16} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mc-guide-example">
              <strong>私訊範例</strong>
              <p>想找菊石，直徑約 10cm，預算 NT$3,000。</p>
            </div>
          </div>
        ) : null}

        {slide === 1 ? (
          <div className="mc-guide-body">
            <div className="mc-guide-grid">
              {NOTICE_CARDS.map((c) => (
                <article key={c.title} className={`mc-guide-card mc-guide-card--${c.tone}`}>
                  <span className="mc-guide-card-icon">
                    <c.Icon size={16} strokeWidth={1.75} />
                  </span>
                  <h4>{c.title}</h4>
                  <p>{c.detail}</p>
                </article>
              ))}
            </div>
            <div className="mc-guide-cta">
              <Camera size={18} strokeWidth={1.75} />
              <div>
                <strong>收到標本後</strong>
                <p>先核對標本與訂單。若破損或品項不符，請拍照並保留外箱與包材，再透過 LINE 聯絡我們。</p>
              </div>
            </div>
          </div>
        ) : null}

        {slide === 2 ? (
          <div className="mc-guide-body">
            <section className="mc-guide-block">
              <div className="mc-guide-block-head">
                <Calculator size={16} strokeWidth={1.75} />
                <h4>商品金額換算</h4>
              </div>
              <div className="mc-guide-rates">
                {FX.map((f) => (
                  <div key={f.code} className="mc-guide-rate">
                    <span className="mc-guide-rate-code">{f.code}</span>
                    <p className="mc-guide-rate-label">{f.label}</p>
                    <p className="mc-guide-rate-value">
                      {f.unit}
                      <strong>{f.rate}</strong>
                    </p>
                  </div>
                ))}
              </div>
              <p className="mc-guide-note">歐元／美金為參考換算，以該筆訂單報價為準；日圓固定 0.30。</p>
            </section>

            <section className="mc-guide-block">
              <div className="mc-guide-block-head">
                <Package size={16} strokeWidth={1.75} />
                <h4>大件包裹運費二補</h4>
              </div>
              <p className="mc-guide-note mc-guide-note--top">
                依出貨地及物流業者確認的包裝後計費重量計算。
              </p>
              <div className="mc-guide-rates">
                {SHIP.map((s) => (
                  <div key={s.region} className="mc-guide-rate">
                    <p className="mc-guide-rate-label">{s.region}</p>
                    <p className="mc-guide-rate-value">
                      NT$<strong>{s.rate}</strong>
                      <span>／公斤</span>
                    </p>
                  </div>
                ))}
              </div>
              <p className="mc-guide-note">公式：地區費率 × 計費重量</p>
            </section>

            <div className="mc-guide-calc">
              <div>
                <span>美國包裹二補試算</span>
                <p>2kg × NT$400／kg</p>
              </div>
              <strong>NT$800</strong>
            </div>
          </div>
        ) : null}

        <footer className="mc-guide-foot">
          <span>
            <MessageCircle size={14} strokeWidth={1.75} />
            LINE 私訊
          </span>
          <em>
            {slide === 0
              ? '化石標本詢價與代尋'
              : slide === 1
                ? '可附上標本照片或商品連結'
                : '下單前可先詢問報價'}
          </em>
        </footer>
      </div>

      <div className="mc-guide-dots" role="tablist" aria-label="指南頁碼">
        {PANELS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={i === slide}
            className={i === slide ? 'is-active' : undefined}
            onClick={() => setSlide(i)}
          >
            {p.title}
          </button>
        ))}
      </div>
    </div>
  )
}
