import { heinaBrand } from './profiles/heina'
import { mcuratorBrand } from './profiles/mcurator'
import type { BrandId, BrandProfile } from './types'

const BRANDS: Record<BrandId, BrandProfile> = {
  heina: heinaBrand,
  mcurator: mcuratorBrand,
}

export function parseBrandId(raw: string | undefined | null): BrandId {
  const id = String(raw || '')
    .trim()
    .toLowerCase()
  if (id === 'mcurator' || id === 'mc') return 'mcurator'
  return 'heina'
}

/** 建置時由 VITE_BRAND（或 Vite mode=mcurator）決定；預設 Heina */
export function resolveBrand(raw?: string | null): BrandProfile {
  return BRANDS[parseBrandId(raw ?? import.meta.env.VITE_BRAND)]
}

export function listBrandIds(): BrandId[] {
  return Object.keys(BRANDS) as BrandId[]
}
