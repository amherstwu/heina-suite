/**
 * Rebuild V50 團務 (GroupBuyGroup[]) from the browser daigou mirror.
 * Used when cloud「訂單明細」was wiped but localStorage still has synced orders.
 */
import type { GroupBuyGroup, GroupBuyOrder } from '../../api/types'
import type { Customer, Group, Order, PaymentStatus } from '../../daigou/types'
import { extractV50CustomerName } from './customerNameKey'
import { parseV50Refs } from './v50OrderLookup'
import { normalizeGroupStatus, type V50GroupStatus } from './v50Utils'

function daigouPaymentToV50(o: Order): string {
  if (`${o.internalNote || ''} ${o.notes || ''}`.includes('v50Payment:貨到付款')) return '貨到付款'
  const map: Record<PaymentStatus, string> = {
    unpaid: '未付款',
    deposit_paid: '已付訂金',
    balance_due: '未付款',
    fully_paid: '已結清',
    refunded: '已結清',
    overpaid: '已結清',
    partial_refund: '已付訂金',
    bad_debt: '未付款',
  }
  return map[o.paymentStatus] || '未付款'
}

function extractV50OrderId(o: Order): string | null {
  const fromNote = parseV50Refs(o.internalNote).v50OrderId || parseV50Refs(o.notes).v50OrderId
  if (fromNote) return fromNote
  const m = String(o.id || '').match(/^o_v50_(.+)$/)
  return m?.[1] || null
}

function extractV50GroupIdFromDaigouGroup(g: Group): string | null {
  const fromNotes = parseV50Refs(g.internalNotes).v50GroupId
  if (fromNotes) return fromNotes
  const m = String(g.id || '').match(/^g_v50_(.+)$/)
  return m?.[1] || null
}

function parseV50Status(internalNotes?: string): V50GroupStatus {
  const m = String(internalNotes || '').match(/v50Status:([^\s]+)/)
  return normalizeGroupStatus(m?.[1] || '已登記')
}

function resolveCustomerName(o: Order, customers: Customer[]): string {
  const fromTag = extractV50CustomerName(o)
  if (fromTag) return fromTag
  const c = customers.find((x) => x.id === o.customerId)
  const name = (c?.lineDisplayName || c?.name || '').trim()
  if (name) return name
  return o.customerId || '未知客人'
}

function orderToV50(o: Order, customers: Customer[]): GroupBuyOrder | null {
  const id = extractV50OrderId(o)
  if (!id) return null
  return {
    id,
    customerName: resolveCustomerName(o, customers),
    totalTwd: Number(o.totalAmount) || 0,
    deposit: Number(o.deposit) || 0,
    domesticShip: Number(o.domesticShipping) || 0,
    intlShip: Number(o.internationalShipping) || 0,
    balance: Number(o.balance) || 0,
    paymentStatus: daigouPaymentToV50(o),
    paymentInfo: o.notes || '',
    items: (o.items || []).map((it) => ({
      name: it.name,
      qty: Number(it.qty) || 1,
      jpy: Number(it.jpyUnit) || 0,
      twd: Number(it.twdUnit) || 0,
    })),
  }
}

export type RecoveredGroupSummary = {
  id: string
  name: string
  status: string
  orderCount: number
  depositSum: number
  balanceSum: number
}

export type RecoverGroupsResult = {
  groups: GroupBuyGroup[]
  summaries: RecoveredGroupSummary[]
  orphanOrderCount: number
}

/** Build cloud groupbuy groups from local daigou mirror state. */
export function recoverGroupsFromDaigouState(input: {
  groups: Group[]
  orders: Order[]
  customers: Customer[]
}): RecoverGroupsResult {
  const byId = new Map<string, GroupBuyGroup>()

  for (const g of input.groups) {
    const v50Id = extractV50GroupIdFromDaigouGroup(g)
    if (!v50Id) continue
    byId.set(v50Id, {
      id: v50Id,
      name: g.name || v50Id,
      status: parseV50Status(g.internalNotes),
      closingDate: g.closingDate || '',
      saleEndDate: g.saleEndDate || g.closingDate || '',
      officialShipDate: g.officialShipDate || '',
      purchaseDate: g.actualOrderDate || '',
      jpyAmount: g.jpyAmountTotal || 0,
      orderId: g.orderNumber || '',
      logisticsId: g.logisticsNumber || '',
      purchaseLink: g.purchaseLink || '',
      description: g.customerAnnouncement || '',
      coverImageUrl: g.coverImageUrl || '',
      imageUrls: g.coverImageUrl ? [g.coverImageUrl] : [],
      remarks: g.notes || '',
      orders: [],
      opsActive: true,
      portalListed: true,
    })
  }

  let orphanOrderCount = 0
  for (const o of input.orders) {
    if (o.orderStatus === 'cancelled') continue
    const refs = parseV50Refs(o.internalNote)
    const noteGroupId = refs.v50GroupId
    const dg = input.groups.find((g) => g.id === o.groupId)
    const fromDg = dg ? extractV50GroupIdFromDaigouGroup(dg) : null
    const v50GroupId = noteGroupId || fromDg
    if (!v50GroupId) {
      if (extractV50OrderId(o)) orphanOrderCount += 1
      continue
    }
    const v50Order = orderToV50(o, input.customers)
    if (!v50Order) continue

    let group = byId.get(v50GroupId)
    if (!group) {
      group = {
        id: v50GroupId,
        name: dg?.name || v50GroupId,
        status: dg ? parseV50Status(dg.internalNotes) : '已登記',
        closingDate: dg?.closingDate || '',
        saleEndDate: dg?.saleEndDate || dg?.closingDate || '',
        officialShipDate: dg?.officialShipDate || '',
        purchaseDate: dg?.actualOrderDate || '',
        jpyAmount: dg?.jpyAmountTotal || 0,
        orderId: dg?.orderNumber || '',
        logisticsId: dg?.logisticsNumber || '',
        purchaseLink: dg?.purchaseLink || '',
        description: dg?.customerAnnouncement || '',
        coverImageUrl: dg?.coverImageUrl || '',
        imageUrls: dg?.coverImageUrl ? [dg.coverImageUrl] : [],
        remarks: dg?.notes || '',
        orders: [],
        opsActive: true,
        portalListed: true,
      }
      byId.set(v50GroupId, group)
    }
    if (!group.orders.some((x) => x.id === v50Order.id)) {
      group.orders.push(v50Order)
    }
  }

  const groups = [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'))
  const summaries: RecoveredGroupSummary[] = groups.map((g) => ({
    id: g.id,
    name: g.name,
    status: normalizeGroupStatus(g.status),
    orderCount: g.orders.length,
    depositSum: g.orders.reduce((s, o) => s + (Number(o.deposit) || 0), 0),
    balanceSum: g.orders.reduce((s, o) => s + (Number(o.balance) || 0), 0),
  }))

  return { groups, summaries, orphanOrderCount }
}

/** Merge recovered groups into cloud groups by id (recovered wins on conflict). */
export function mergeRecoveredGroups(
  cloudGroups: GroupBuyGroup[],
  recovered: GroupBuyGroup[],
): GroupBuyGroup[] {
  const map = new Map<string, GroupBuyGroup>()
  for (const g of cloudGroups) map.set(g.id, g)
  for (const g of recovered) {
    const existing = map.get(g.id)
    if (!existing) {
      map.set(g.id, g)
      continue
    }
    const byOrder = new Map<string, GroupBuyOrder>()
    for (const o of existing.orders || []) byOrder.set(o.id, o)
    for (const o of g.orders || []) byOrder.set(o.id, o)
    map.set(g.id, {
      ...existing,
      ...g,
      name: g.name || existing.name,
      orders: [...byOrder.values()],
      imageUrls: (g.imageUrls && g.imageUrls.length ? g.imageUrls : existing.imageUrls) || [],
      coverImageUrl: g.coverImageUrl || existing.coverImageUrl,
    })
  }
  return [...map.values()]
}
