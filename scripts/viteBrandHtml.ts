/**
 * Vite plugin：依 VITE_BRAND / mode 改寫 index.html、gas-app-entry.html 的 <title>／favicon／字體。
 */
type BrandTitles = {
  documentTitle: string
  gasDocumentTitle: string
  themeColor: string
  fontsHref: string
}

const HEINA_FONTS =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Zen+Maru+Gothic:wght@500;700;900&display=swap'

const MCURATOR_FONTS =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700;800&family=Noto+Sans+TC:wght@400;500;600;700;800&family=Noto+Serif+TC:wght@500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&display=swap'

const BRANDS: Record<string, BrandTitles> = {
  heina: {
    documentTitle: 'Heina Shop — 官網現貨 · 查物流 · HelpMeBuy Pro',
    gasDocumentTitle: 'HelpMeBuy Pro Heina shop — 團務後台',
    themeColor: '#4f46e5',
    fontsHref: HEINA_FONTS,
  },
  mcurator: {
    documentTitle: '跡錄 MCurator — 化石標本代購 · 代尋 · HelpMeBuy Pro',
    gasDocumentTitle: 'HelpMeBuy Pro 跡錄 MCurator — 團務後台',
    themeColor: '#2e4d48',
    fontsHref: MCURATOR_FONTS,
  },
}

export function resolveBrandIdFromEnv(
  mode: string | undefined,
  env: NodeJS.ProcessEnv | undefined,
): string {
  const raw = String(env?.VITE_BRAND || mode || '')
    .trim()
    .toLowerCase()
  if (raw === 'mcurator' || raw === 'mc') return 'mcurator'
  return 'heina'
}

export function brandHtmlPlugin(mode: string) {
  const brandId = resolveBrandIdFromEnv(mode, process.env)
  const titles = BRANDS[brandId] || BRANDS.heina
  const favicon =
    brandId === 'mcurator' ? '%BASE_URL%favicon-mcurator.png' : '%BASE_URL%favicon.svg'
  return {
    name: 'brand-html-title',
    transformIndexHtml(html: string, ctx: { filename?: string; path?: string }) {
      const isGas = String(ctx?.filename || ctx?.path || '').includes('gas-app-entry')
      const title = isGas ? titles.gasDocumentTitle : titles.documentTitle
      const faviconHref = favicon.replace('%BASE_URL%', '/')
      const faviconAbs = faviconHref.startsWith('/') ? faviconHref : `/${faviconHref}`
      const faviconType = brandId === 'mcurator' ? 'image/png' : 'image/svg+xml'
      return html
        .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
        .replace(
          /<link rel="icon"[^>]*>/,
          `<link rel="icon" type="${faviconType}" href="${faviconAbs}" />`,
        )
        .replace(
          /<meta name="theme-color" content="[^"]*"\s*\/>/,
          `<meta name="theme-color" content="${titles.themeColor}" />`,
        )
        .replace(
          /href="https:\/\/fonts\.googleapis\.com\/css2\?[^"]+"/,
          `href="${titles.fontsHref}"`,
        )
        .replace(/<html\b([^>]*)>/, (_m, attrs: string) => {
          const cleaned = String(attrs).replace(/\sdata-brand="[^"]*"/, '')
          return `<html${cleaned} data-brand="${brandId}">`
        })
    },
  }
}
