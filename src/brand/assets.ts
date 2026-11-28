import heinaHero from '../assets/marketing/gas/heina-marketing-hero.jpg'
import heinaGoods from '../assets/marketing/gas/heina-marketing-goods.jpg'
import heinaShipping from '../assets/marketing/gas/heina-marketing-shipping.jpg'
import heinaGallery from '../assets/marketing/gas/heina-marketing-gallery.jpg'
import heinaService from '../assets/marketing/gas/heina-marketing-service.jpg'
import heinaStreet from '../assets/marketing/gas/heina-marketing-street.jpg'
import heinaGuideRules from '../assets/marketing/gas/heina-guide-rules.jpg'
import heinaGuideShopping from '../assets/marketing/gas/heina-guide-shopping-flow.jpg'
import heinaGuideFx from '../assets/marketing/gas/heina-guide-exchange-rate.jpg'

import mcHero from '../assets/marketing/mcurator/gas/mcurator-marketing-hero.jpg'
import mcGoods from '../assets/marketing/mcurator/gas/mcurator-marketing-goods.jpg'
import mcShipping from '../assets/marketing/mcurator/gas/mcurator-marketing-shipping.jpg'
import mcGallery from '../assets/marketing/mcurator/gas/mcurator-marketing-gallery.jpg'
import mcService from '../assets/marketing/mcurator/gas/mcurator-marketing-service.jpg'
import mcStreet from '../assets/marketing/mcurator/gas/mcurator-marketing-street.jpg'
import mcGuideRules from '../assets/marketing/mcurator/gas/mcurator-guide-rules.jpg'
import mcGuideShopping from '../assets/marketing/mcurator/gas/mcurator-guide-shopping-flow.jpg'
import mcGuideFx from '../assets/marketing/mcurator/gas/mcurator-guide-exchange-rate.jpg'

import { parseBrandId } from './resolve'

const BRAND_ID = parseBrandId(import.meta.env.VITE_BRAND)
const isMc = BRAND_ID === 'mcurator'

export const brandMarketingImages = isMc
  ? {
      hero: mcHero,
      goods: mcGoods,
      shipping: mcShipping,
      gallery: mcGallery,
      service: mcService,
      street: mcStreet,
    }
  : {
      hero: heinaHero,
      goods: heinaGoods,
      shipping: heinaShipping,
      gallery: heinaGallery,
      service: heinaService,
      street: heinaStreet,
    }

export const brandGuideImages = isMc
  ? {
      shoppingFlow: mcGuideShopping,
      rules: mcGuideRules,
      exchangeRate: mcGuideFx,
    }
  : {
      shoppingFlow: heinaGuideShopping,
      rules: heinaGuideRules,
      exchangeRate: heinaGuideFx,
    }

export const brandLogoUrl = isMc ? `${import.meta.env.BASE_URL}brand/mcurator-logo.svg` : ''

export const brandFaviconUrl = isMc
  ? `${import.meta.env.BASE_URL}favicon-mcurator.svg`
  : `${import.meta.env.BASE_URL}favicon.svg`

export const brandMarkLetter = isMc ? 'M' : 'H'
