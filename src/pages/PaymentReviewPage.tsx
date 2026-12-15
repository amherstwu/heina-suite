import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RefreshCw } from 'lucide-react'
import { Btn, PageHeader } from '../components/ui'
import { resolveGroupBuySaveGate } from '../adapters/groupbuySaveSafety'
import { useApi } from '../context/useApi'
import type { GroupBuyAppData, GroupBuyGroup, GroupBuySavePayload } from '../api/types'
import { V50BillingReconcile } from '../modules/groupbuy/V50BillingReconcile'
import { syncV50OrderToDaigou } from '../modules/groupbuy/v50DaigouSync'
import { createAdminReviewPaymentReport } from '../modules/groupbuy/paymentReportLogic'
import '../modules/groupbuy/groupbuy.css'

export function PaymentReviewPage() {
  const api = useApi()
  const [loading, setLoading] = useState(true)
  const [loadedFromCloud, setLoadedFromCloud] = useState(false)
  const [groups, setGroups] = useState<GroupBuyAppData['groups']>([])
  const [bankJournal, setBankJournal] = useState<GroupBuyAppData['bankJournal']>([])
  const [exchangeRate, setExchangeRate] = useState(0.22)
  const [portalConfig, setPortalConfig] = useState<GroupBuyAppData['portalConfig'] | null>(null)
  const [paymentReports, setPaymentReports] = useState<GroupBuyAppData['paymentReports']>([])
  const [statusMsg, setStatusMsg] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setLoadedFromCloud(false)
    try {
      const data = await api.call<GroupBuyAppData>({ module: 'groupbuy', action: 'getAppData' })
      setGroups(data.groups || [])
      setBankJournal(data.bankJournal || [])
      setExchangeRate(data.exchangeRate ?? 0.22)
      setPortalConfig(data.portalConfig)
      setPaymentReports(data.paymentReports || [])
      setLoadedFromCloud(true)
    } catch (e) {
      console.error(e)
      setStatusMsg('讀取失敗')
    } finally {
      setLoading(false)
    }
  }, [api])

  useEffect(() => {
    void load()
  }, [load])

  const persist = useCallback(
    async (
      nextGroups: GroupBuyAppData['groups'],
      nextJournal = bankJournal,
      nextPaymentReports = paymentReports,
    ) => {
      const gate = resolveGroupBuySaveGate({ loadedFromCloud, groups: nextGroups })
      if (!gate.ok) {
        setStatusMsg(gate.message)
        setTimeout(() => setStatusMsg(''), 2500)
        return
      }
      setStatusMsg('儲存中…')
      try {
        const groupsToSave = gate.groups as GroupBuyGroup[]
        const payload: GroupBuySavePayload = {
          groups: groupsToSave,
          bankJournal: nextJournal,
          exchangeRate,
          portalConfig: portalConfig || {
            title: '訂單自助查詢',
            intro: '',
            websiteUrl: '',
            groupUrl: '',
            extraNote: '',
          },
          paymentReports: nextPaymentReports,
          confirmEmptyOverwrite: gate.confirmEmptyOverwrite,
        }
        await api.call({ module: 'groupbuy', action: 'saveAppData', payload })
        if (nextJournal !== bankJournal) {
          const added = nextJournal.filter((j) => !bankJournal.some((x) => x.id === j.id))
          if (added.length) {
            const saved = await api.call<{ bankJournal?: GroupBuyAppData['bankJournal'] }>({
              module: 'groupbuy',
              action: 'saveBankJournal',
              payload: { bankJournal: added, mode: 'upsert' },
            })
            setBankJournal(saved?.bankJournal || nextJournal)
          } else {
            setBankJournal(nextJournal)
          }
        }
        setGroups(groupsToSave)
        setPaymentReports(nextPaymentReports)
        setStatusMsg('已儲存')
      } catch (e) {
        console.error(e)
        setStatusMsg(e instanceof Error ? e.message : '儲存失敗')
      }
      setTimeout(() => setStatusMsg(''), 2200)
    },
    [api, bankJournal, exchangeRate, loadedFromCloud, portalConfig, paymentReports],
  )

  if (loading) {
    return <div className="gb-loading">付款審核資料載入中…</div>
  }

  return (
    <div className="payment-review-page space-y-6">
      {statusMsg ? <div className="gb-toast">{statusMsg}</div> : null}

      <PageHeader
        title="付款審核"
        action={
          <Btn variant="secondary" className="payment-review-reload-btn" onClick={() => void load()}>
            <RefreshCw className="h-4 w-4" />
            重新載入
          </Btn>
        }
      />

      <V50BillingReconcile
        groups={groups}
        emptyText="目前沒有需要審核的未付款客訂。"
        onNotify={setStatusMsg}
        onConfirmBill={async ({ nextGroups, journalRow, targetOrderIds, customerName }) => {
          const nextJournal = [journalRow, ...bankJournal]
          const lastFive = journalRow.lastFive || '—'
          const adminReport = createAdminReviewPaymentReport(nextGroups, {
            customerName,
            orderIds: targetOrderIds,
            remittanceDate: journalRow.date,
            remittanceBank: journalRow.bank,
            lastFive,
            totalAmount: journalRow.amount,
            journalEntryId: journalRow.id,
          })
          const nextReports = [adminReport, ...(paymentReports || [])]
          for (const g of nextGroups) {
            for (const o of g.orders) {
              if (targetOrderIds.includes(o.id)) syncV50OrderToDaigou(g, o)
            }
          }
          await persist(nextGroups, nextJournal, nextReports)
        }}
      />

      <p className="text-meta text-ds-text-muted">
        訂單明細請至 <Link to="/orders" className="font-semibold text-ds-primary hover:underline">客單管理</Link> 或{' '}
        <Link to="/nickname-search" className="font-semibold text-ds-primary hover:underline">暱稱查單</Link>。
      </p>
    </div>
  )
}
