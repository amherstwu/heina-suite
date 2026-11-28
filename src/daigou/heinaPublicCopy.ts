/**
 * 對外文案相容層：實際內容依 `VITE_BRAND`（heina｜mcurator）切換。
 * 新程式請優先 `import { publicCopy } from '../brand'`。
 */
import { publicCopy } from '../brand'

export const HEINA_OFFICIAL_LINE_URL = publicCopy.officialLineUrl
export const HEINA_THREADS_URL = publicCopy.threadsUrl
export const HEINA_INSTAGRAM_URL = publicCopy.instagramUrl
export const HEINA_COMMUNITY_LINE_URL = publicCopy.communityLineUrl
export const HEINA_LINE_OPEN_CHAT_INVITES = publicCopy.lineOpenChatInvites
export const HEINA_PORTAL_OFFICIAL_INFO_DEFAULT = publicCopy.portalOfficialInfoDefault
export const HEINA_PORTAL_ABOUT_DEFAULT = publicCopy.portalAboutDefault
export const HEINA_PROCESS_STEPS = publicCopy.processSteps
export const HEINA_FAQ_ITEMS = publicCopy.faqItems
export const HEINA_PORTAL_HERO_SUBTITLE_DEFAULT = publicCopy.portalHeroSubtitleDefault
export const HEINA_PORTAL_HERO_INTRO_DEFAULT = publicCopy.portalHeroIntroDefault
export const HEINA_PORTAL_MEMBERSHIP_LEAD = publicCopy.portalMembershipLead
export const HEINA_RULES_BODY_SECTIONS = publicCopy.rulesBodySections
