import { useEffect, useState } from 'react'
import { getSummary, getByMonth, getByRegion, getTransactions } from '../api/salesApi'
import KPICard from '../components/KPICard'
import RevenueChart from '../components/RevenueChart'
import RegionChart from '../components/RegionChart'
import TransactionsTable from '../components/TransactionsTable'

export default function Home() {
  const [summary, setSummary] = useState(null)
  const [byMonth, setByMonth] = useState([])
  const [byRegion, setByRegion] = useState([])
  const [transactions, setTransactions] = useState([])
  const [pagination, setPagination] = useState(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([getSummary(), getByMonth(), getByRegion()])
      .then(([s, m, r]) => {
        setSummary(s)
        setByMonth(m)
        setByRegion(r)
        setLoading(false)
      })
      .catch(err => {
        setError('Failed to load dashboard data.')
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    getTransactions({ page, pageSize: 10 })
      .then(res => {
        setTransactions(res.data)
        setPagination({
          page: res.page,
          total: res.total,
          totalPages: Math.ceil(res.total / res.pageSize)
        })
      })
      .catch(() => {})
  }, [page])

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '50%',
          border: '3px solid #e5e7eb', borderTopColor: '#6366f1',
          animation: 'spin 0.8s linear infinite', margin: '0 auto 16px'
        }} />
        <p style={{ color: '#6b7280', fontSize: '14px' }}>Loading dashboard…</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  )

  if (error) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <p style={{ color: '#ef4444' }}>{error}</p>
    </div>
  )

  const fmtCurrency = (v) => v != null
    ? '$' + Number(v).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : '—'

  const growthLabel = summary?.revenueGrowth != null
    ? (summary.revenueGrowth >= 0 ? `+${summary.revenueGrowth.toFixed(1)}% YoY` : `${summary.revenueGrowth.toFixed(1)}% YoY`)
    : null

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <header style={{
        background: '#fff',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        padding: '0 32px',
        display: 'flex', alignItems: 'center', height: '64px',
        position: 'sticky', top: 0, zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <span style={{ fontSize: '18px', fontWeight: 700, color: '#111827' }}>Sales Dashboard</span>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#111827' }}>Overview</h1>
          <p style={{ fontSize: '14px', color: '#9ca3af', marginTop: '4px' }}>Sales performance across all regions and categories</p>
        </div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <KPICard
            title="Total Revenue"
            value={fmtCurrency(summary?.totalRevenue)}
            subtitle={growthLabel}
            color="#6366f1"
          />
          <KPICard
            title="Total Orders"
            value={summary?.totalOrders?.toLocaleString() ?? '—'}
            subtitle="All time"
            color="#10b981"
          />
          <KPICard
            title="Avg Order Value"
            value={fmtCurrency(summary?.avgOrderValue)}
            subtitle="Per transaction"
            color="#f59e0b"
          />
          <KPICard
            title="Top Category"
            value={summary?.topCategory ?? '—'}
            subtitle={`Top region: ${summary?.topRegion ?? '—'}`}
            color="#ef4444"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
          <RevenueChart data={byMonth} />
          <RegionChart data={byRegion} />
        </div>

        {transactions.length > 0 && (
          <TransactionsTable
            data={transactions}
            pagination={pagination}
            onPageChange={setPage}
          />
        )}
      </main>
    </div>
  )
}
