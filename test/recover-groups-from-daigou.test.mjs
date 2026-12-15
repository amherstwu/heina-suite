import assert from 'node:assert/strict'

/** Lightweight mirror of recoverGroupsFromDaigou for smoke (no TS loader). */
function parseV50Refs(text = '') {
  const order = String(text).match(/v50OrderId:([^\s]+)/)
  const group = String(text).match(/v50GroupId:([^\s]+)/)
  return { v50OrderId: order?.[1], v50GroupId: group?.[1] }
}

function recover(input) {
  const byId = new Map()
  for (const g of input.groups) {
    const m = String(g.internalNotes || '').match(/v50GroupId:([^\s]+)/)
    const id = m?.[1] || (String(g.id).startsWith('g_v50_') ? String(g.id).slice(6) : null)
    if (!id) continue
    byId.set(id, { id, name: g.name, orders: [] })
  }
  for (const o of input.orders) {
    const refs = parseV50Refs(o.internalNote)
    const gid = refs.v50GroupId
    const oid = refs.v50OrderId || (String(o.id).startsWith('o_v50_') ? String(o.id).slice(6) : null)
    if (!gid || !oid) continue
    if (!byId.has(gid)) byId.set(gid, { id: gid, name: gid, orders: [] })
    byId.get(gid).orders.push({ id: oid, deposit: o.deposit })
  }
  return [...byId.values()]
}

const out = recover({
  groups: [
    { id: 'g_v50_g_imp_1', name: '測試團', internalNotes: 'v50GroupId:g_imp_1 v50Status:已登記' },
  ],
  orders: [
    {
      id: 'o_v50_ord1',
      internalNote: 'v50OrderId:ord1 v50GroupId:g_imp_1',
      deposit: 1000,
      orderStatus: 'waiting_deposit',
    },
    {
      id: 'o_v50_ord2',
      internalNote: 'v50OrderId:ord2 v50GroupId:g_missing',
      deposit: 500,
      orderStatus: 'deposit_paid',
    },
  ],
})

assert.equal(out.length, 2)
assert.equal(out.find((g) => g.id === 'g_imp_1').orders.length, 1)
assert.equal(out.find((g) => g.id === 'g_missing').orders.length, 1)
console.log('recover-groups-from-daigou.test.mjs: ok')
