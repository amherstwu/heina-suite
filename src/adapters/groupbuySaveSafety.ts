/** Shared guards so empty in-memory state cannot wipe cloud 訂單明細. */

export const EMPTY_GROUPBUY_OVERWRITE_MSG =
  '拒絕以空白訂單覆蓋現有團務資料。請先成功讀取後再同步；若確定要清空，請在畫面上再次確認。'

export const CLOUD_LOAD_REQUIRED_MSG = '讀取未成功，已停止同步，避免覆蓋雲端訂單'

type NamedGroup = { id?: string }

export function filterDemoGroups<T extends NamedGroup>(groups: T[], demoIds: string[] = ['demo-123']): T[] {
  const skip = new Set(demoIds)
  return groups.filter((g) => !skip.has(String(g.id || '')))
}

/**
 * Call before every saveAppData that rewrites groups.
 * Requires a successful getAppData in this page session.
 */
export function resolveGroupBuySaveGate(opts: {
  loadedFromCloud: boolean
  groups: NamedGroup[]
  demoGroupIds?: string[]
  /** When false, empty groups are refused without a confirm dialog (e.g. auto-saves). */
  allowConfirmEmpty?: boolean
}): { ok: true; groups: NamedGroup[]; confirmEmptyOverwrite: boolean } | { ok: false; message: string } {
  if (!opts.loadedFromCloud) {
    return { ok: false, message: CLOUD_LOAD_REQUIRED_MSG }
  }
  const groups = filterDemoGroups(opts.groups, opts.demoGroupIds)
  if (groups.length > 0) {
    return { ok: true, groups, confirmEmptyOverwrite: false }
  }
  if (opts.allowConfirmEmpty === false) {
    return { ok: false, message: EMPTY_GROUPBUY_OVERWRITE_MSG }
  }
  const ok =
    typeof window !== 'undefined' &&
    window.confirm('目前沒有可同步的團務訂單。確定要用空白資料覆蓋雲端訂單表嗎？')
  if (!ok) {
    return { ok: false, message: '已取消同步' }
  }
  return { ok: true, groups, confirmEmptyOverwrite: true }
}
