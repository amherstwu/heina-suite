/**
 * Vite plugin：依 VITE_BRAND / mode 改寫 index.html、gas-app-entry.html 的 <title>。
 */
type BrandTitles = {
  documentTitle: string
  gasDocumentTitle: string
}

const BRANDS: Record<string, BrandTitles> = {
  heina: {
    documentTitle: 'Heina Shop — 官網現貨 · 查物流 · HelpMeBuy Pro',
    gasDocumentTitle: 'HelpMeBuy Pro Heina shop — 團務後台',
  },
  mcurator: {
    documentTitle: 'MCurator — 代購 · 現購商城 · 團購 · HelpMeBuy Pro',
    gasDocumentTitle: 'HelpMeBuy Pro MCurator — 團務後台',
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
    brandId === 'mcurator' ? '%BASE_URL%favicon-mcurator.svg' : '%BASE_URL%favicon.svg'
  return {
    name: 'brand-html-title',
    transformIndexHtml(html: string, ctx: { filename?: string; path?: string }) {
      const isGas = String(ctx?.filename || ctx?.path || '').includes('gas-app-entry')
      const title = isGas ? titles.gasDocumentTitle : titles.documentTitle
      return html
        .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
        .replace(/href="%BASE_URL%favicon[^"]*"/, `href="${favicon}"`)
    },
  }
}
