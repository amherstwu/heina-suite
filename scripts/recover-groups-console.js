/**
 * Paste into the browser console on https://heinashop.github.io/ (same phone/PC
 * that still shows 待收訂金／尾款). Rebuilds V50 groups from localStorage and
 * downloads a JSON backup. Optionally pushes to cloud if window.__HEINA_RECOVER_PUSH__ = true
 * and you are logged into the admin session on that origin.
 *
 * Usage:
 *   1. Open https://heinashop.github.io/#/dashboard while logged in
 *   2. DevTools → Console → paste this whole file → Enter
 *   3. Download heina-recovered-groups.json appears
 *   4. Prefer Google Sheet version history restore first; use this JSON / push as backup
 */
;(() => {
  const STORE_KEY = 'helpmebuy-pro-v8'
  const raw = localStorage.getItem(STORE_KEY)
  if (!raw) {
    console.error('找不到本機 key', STORE_KEY)
    return
  }
  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch (e) {
    console.error('本機資料無法解析', e)
    return
  }
  const state = parsed.state || parsed
  const groups = state.groups || []
  const orders = state.orders || []
  const customers = state.customers || []

  function refs(text) {
    const t = String(text || '')
    return {
      orderId: (t.match(/v50OrderId:([^\s]+)/) || [])[1],
      groupId: (t.match(/v50GroupId:([^\s]+)/) || [])[1],
      customer: (() => {
        const m = t.match(/v50CustomerName:([^\s]+)/)
        if (!m) return null
        try {
          return decodeURIComponent(m[1])
        } catch {
          return m[1]
        }
      })(),
      cod: t.includes('v50Payment:貨到付款'),
      status: (t.match(/v50Status:([^\s]+)/) || [])[1],
    }
  }

  function payLabel(o) {
    const r = refs(o.internalNote)
    if (r.cod) return '貨到付款'
    if (o.paymentStatus === 'deposit_paid') return '已付訂金'
    if (o.paymentStatus === 'fully_paid') return '已結清'
    return '未付款'
  }

  const byId = new Map()
  for (const g of groups) {
    const r = refs(g.internalNotes)
    const id = r.groupId || (String(g.id).startsWith('g_v50_') ? String(g.id).slice(6) : null)
    if (!id) continue
    byId.set(id, {
      id,
      name: g.name || id,
      status: r.status || '已登記',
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

  for (const o of orders) {
    if (o.orderStatus === 'cancelled') continue
    const r = refs(o.internalNote)
    const oid = r.orderId || (String(o.id).startsWith('o_v50_') ? String(o.id).slice(6) : null)
    const dg = groups.find((g) => g.id === o.groupId)
    const gid =
      r.groupId ||
      (dg ? refs(dg.internalNotes).groupId : null) ||
      (dg && String(dg.id).startsWith('g_v50_') ? String(dg.id).slice(6) : null)
    if (!oid || !gid) continue
    const cust =
      r.customer ||
      (() => {
        const c = customers.find((x) => x.id === o.customerId)
        return (c && (c.lineDisplayName || c.name)) || o.customerId || '未知客人'
      })()
    if (!byId.has(gid)) {
      byId.set(gid, {
        id: gid,
        name: (dg && dg.name) || gid,
        status: (dg && refs(dg.internalNotes).status) || '已登記',
        closingDate: (dg && dg.closingDate) || '',
        saleEndDate: (dg && (dg.saleEndDate || dg.closingDate)) || '',
        officialShipDate: (dg && dg.officialShipDate) || '',
        purchaseDate: (dg && dg.actualOrderDate) || '',
        jpyAmount: (dg && dg.jpyAmountTotal) || 0,
        orderId: (dg && dg.orderNumber) || '',
        logisticsId: (dg && dg.logisticsNumber) || '',
        purchaseLink: (dg && dg.purchaseLink) || '',
        description: (dg && dg.customerAnnouncement) || '',
        coverImageUrl: (dg && dg.coverImageUrl) || '',
        imageUrls: dg && dg.coverImageUrl ? [dg.coverImageUrl] : [],
        remarks: (dg && dg.notes) || '',
        orders: [],
        opsActive: true,
        portalListed: true,
      })
    }
    const g = byId.get(gid)
    if (g.orders.some((x) => x.id === oid)) continue
    g.orders.push({
      id: oid,
      customerName: cust,
      totalTwd: Number(o.totalAmount) || 0,
      deposit: Number(o.deposit) || 0,
      domesticShip: Number(o.domesticShipping) || 0,
      intlShip: Number(o.internationalShipping) || 0,
      balance: Number(o.balance) || 0,
      paymentStatus: payLabel(o),
      paymentInfo: o.notes || '',
      items: (o.items || []).map((it) => ({
        name: it.name,
        qty: Number(it.qty) || 1,
        jpy: Number(it.jpyUnit) || 0,
        twd: Number(it.twdUnit) || 0,
      })),
    })
  }

  const recovered = [...byId.values()]
  const summary = recovered.map((g) => ({
    id: g.id,
    name: g.name,
    status: g.status,
    orders: g.orders.length,
    deposit: g.orders.reduce((a, o) => a + (Number(o.deposit) || 0), 0),
    balance: g.orders.reduce((a, o) => a + (Number(o.balance) || 0), 0),
  }))
  console.table(summary)
  console.log('可還原團數', recovered.length, '客訂', summary.reduce((a, x) => a + x.orders, 0))

  const blob = new Blob([JSON.stringify({ recoveredAt: new Date().toISOString(), groups: recovered }, null, 2)], {
    type: 'application/json',
  })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'heina-recovered-groups.json'
  a.click()
  window.__HEINA_RECOVERED_GROUPS__ = recovered
  console.log('已下載 heina-recovered-groups.json，並掛在 window.__HEINA_RECOVERED_GROUPS__')
})()
