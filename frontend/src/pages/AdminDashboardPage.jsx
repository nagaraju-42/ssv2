
import { useEffect, useState } from 'react'
import { EmptyState } from '../components/common/EmptyState'
import { LoadingState } from '../components/common/LoadingState'
import { MetricCard } from '../components/common/MetricCard'
import { StatusBadge } from '../components/common/StatusBadge'
import { getAdminDashboard } from '../services/pastryApi'
import { formatCurrency, formatDateTime } from '../utils/formatters'

export function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let intervalId
    async function loadDashboard() {
      try {
        setLoading(true)
        setDashboard(await getAdminDashboard())
        setError('')
      } catch (err) {
        setError(err.response?.data?.message ?? 'Unable to load admin dashboard.')
      } finally {
        setLoading(false)
      }
    }
    loadDashboard()
    intervalId = window.setInterval(loadDashboard, 10000)
    return () => window.clearInterval(intervalId)
  }, [])

  if (loading) return <LoadingState label="Loading admin dashboard…" />
  if (error) return <EmptyState title="Admin dashboard unavailable" description={error} icon="🚫" />

  const roleColors = { ADMIN: '#7c3aed', OWNER: '#d97706', RIDER: '#0891b2', CUSTOMER: '#16a34a' }

  return (
    <section className="page-grid">
      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Platform control</p>
            <h2>Admin dashboard</h2>
          </div>
          <StatusBadge status="LIVE_DEMO" />
        </div>
        <div className="metric-grid">
          <MetricCard label="Stores"           value={dashboard.totalStores}          hint="Registered" />
          <MetricCard label="Products"         value={dashboard.totalProducts}        hint="In catalog" />
          <MetricCard label="Total orders"     value={dashboard.totalOrders}          hint="All time" />
          <MetricCard label="Active deliveries" value={dashboard.activeDeliveryOrders} hint="In transit" />
        </div>
      </div>

      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Team members</p>
            <h3>Demo accounts</h3>
          </div>
          <span className="muted-text">Password: <code style={{ background: 'var(--surface-tint)', padding: '0.12rem 0.4rem', borderRadius: 6, fontSize: '0.82rem' }}>pastry123</code></span>
        </div>
        <div className="account-grid">
          {dashboard.demoAccounts.map((account) => (
            <article key={account.id} className="account-card" style={{ borderTop: `3px solid ${roleColors[account.role] ?? 'var(--accent)'}` }}>
              <p className="eyebrow" style={{ color: roleColors[account.role] ?? 'var(--accent)' }}>{account.role}</p>
              <h4>{account.fullName}</h4>
              <p>{account.email}</p>
              <span>{account.badgeLabel}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Order activity</p>
            <h3>Recent orders</h3>
          </div>
          <span className="muted-text">Latest 8 across all stores</span>
        </div>
        <div className="order-list" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {dashboard.recentOrders.map((order) => (
            <article key={order.id} className="order-card">
              <div className="order-card-header">
                <div>
                  <p className="eyebrow">{order.orderCode}</p>
                  <h3>{order.customerName}</h3>
                </div>
                <StatusBadge status={order.status} />
              </div>
              <p style={{ margin: '0.35rem 0 0.15rem' }}>{order.storeName}</p>
              <p style={{ fontSize: '0.77rem', color: 'var(--text-soft)' }}>{formatDateTime(order.placedAt)}</p>
              <strong style={{ color: 'var(--accent-deep)', display: 'block', marginTop: '0.4rem' }}>{formatCurrency(order.totalAmount)}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
