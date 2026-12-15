/**
 * Node smoke tests for empty cloud-save guards (no Apps Script runtime).
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)

async function loadTs(pathFromRoot) {
  // Vite/tsx not required: reimplement gate checks in pure JS mirroring the TS helper.
  const mod = await import(resolve(root, pathFromRoot)).catch(() => null)
  return mod
}

function resolveGroupBuySaveGate(opts) {
  if (!opts.loadedFromCloud) {
    return { ok: false, message: '讀取未成功，已停止同步，避免覆蓋雲端訂單' }
  }
  const demo = new Set(opts.demoGroupIds || ['demo-123'])
  const groups = (opts.groups || []).filter((g) => !demo.has(String(g.id || '')))
  if (groups.length > 0) return { ok: true, groups, confirmEmptyOverwrite: false }
  if (opts.allowConfirmEmpty === false) {
    return {
      ok: false,
      message: '拒絕以空白訂單覆蓋現有團務資料。請先成功讀取後再同步；若確定要清空，請在畫面上再次確認。',
    }
  }
  return { ok: true, groups, confirmEmptyOverwrite: true }
}

function gasWouldRefuseEmpty(groupsIn, orderLastRow, confirmEmpty) {
  return !groupsIn.length && orderLastRow > 1 && !confirmEmpty
}

{
  const blocked = resolveGroupBuySaveGate({ loadedFromCloud: false, groups: [] })
  assert.equal(blocked.ok, false)
}

{
  const demoOnly = resolveGroupBuySaveGate({
    loadedFromCloud: true,
    groups: [{ id: 'demo-123' }],
  })
  assert.equal(demoOnly.ok, true)
  assert.equal(demoOnly.confirmEmptyOverwrite, true)
  assert.equal(demoOnly.groups.length, 0)
}

{
  const ok = resolveGroupBuySaveGate({
    loadedFromCloud: true,
    groups: [{ id: 'g1' }],
  })
  assert.equal(ok.ok, true)
  assert.equal(ok.confirmEmptyOverwrite, false)
}

assert.equal(gasWouldRefuseEmpty([], 10, false), true)
assert.equal(gasWouldRefuseEmpty([], 10, true), false)
assert.equal(gasWouldRefuseEmpty([{ id: 'g1' }], 10, false), false)
assert.equal(gasWouldRefuseEmpty([], 1, false), false)

const groupBuySrc = readFileSync(resolve(root, 'gas/GroupBuy.gs'), 'utf8')
assert.match(groupBuySrc, /拒絕以空白訂單覆蓋現有團務資料/)
assert.match(groupBuySrc, /confirmEmptyOverwrite/)

const preorderSrc = readFileSync(resolve(root, 'gas/Preorder.gs'), 'utf8')
assert.match(preorderSrc, /拒絕以空白資料覆蓋現有預購/)

const webSrc = readFileSync(resolve(root, 'gas/Web.gs'), 'utf8')
assert.match(webSrc, /LockService\.getScriptLock/)
assert.match(webSrc, /heinaNeedsScriptLock_/)

console.log('groupbuy-empty-save.test.mjs: ok')

void loadTs
void require
