
import { useEffect, useMemo, useState } from 'react'
import { EmptyState } from '../components/common/EmptyState'
import { LoadingState } from '../components/common/LoadingState'
import { MetricCard } from '../components/common/MetricCard'
import { StatusBadge } from '../components/common/StatusBadge'
import { assignRider, getOwnerDashboard, getStores, updateOrderStatus } from '../services/pastryApi'
import { formatCurrency, formatDateTime, formatStatus } from '../utils/formatters'
import { ownerActions } from '../utils/orderFlow'

export function OwnerDashboardPage() {
  const [stores, setStores] = useState([])
  const [selectedStore, setSelectedStore] = useState(
    window.localStorage.getItem('pastry-point-owner-store') || 'sweet-crust'
  )
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busyOrderId, setBusyOrderId] = useState(null)
  const [assignments, setAssignments] = useState({})
  const [error, setError] = useState('')

  useEffect(() => {
    getStores().then(setStores).catch(() => {})
  }, [])

  useEffect(() => {
    let intervalId
    async function loadDashboard() {
      try {
        setLoading(true)
        setDashboard(await getOwnerDashboard(selectedStore))
        setError('')
      } catch (err) {
        setError(err.response?.data?.message ?? 'Unable to load owner dashboard.')
      } finally {
        setLoading(false)
      }
    }
    window.localStorage.setItem('pastry-point-owner-store', selectedStore)
    loadDashboard()
    intervalId = window.setInterval(loadDashboard, 10000)
    return () => window.clearInterval(intervalId)
  }, [selectedStore])

  const metrics = useMemo(() => {
    if (!dashboard) return []
    return [
      { label: 'Total orders',   value: dashboard.totalOrders,     hint: 'All time' },
      { label: 'Placed',         value: dashboard.placedOrders,     hint: 'Awaiting action' },
      { label: 'Preparing',      value: dashboard.preparingOrders,  hint: 'In kitchen' },
      { label: 'Ready',          value: dashboard.readyOrders,      hint: 'Pickup stage' },
      { label: 'Delivered',      value: dashboard.deliveredOrders,  hint: 'Completed' },
    ]
  }, [dashboard])

  async function runStatusAction(orderId, status) {
    try {
      setBusyOrderId(orderId)
      await updateOrderStatus(orderId, status)
      setDashboard(await getOwnerDashboard(selectedStore))
    } catch (err) {
      setError(err.response?.data?.message ?? 'Unable to update order.')
    } finally {
      setBusyOrderId(null)
    }
  }

  async function handleAssign(orderId) {
    const riderId = assignments[orderId]
    if (!riderId) return
    try {
      setBusyOrderId(orderId)
      await assignRider(orderId, Number(riderId))
      setDashboard(await getOwnerDashboard(selectedStore))
    } catch (err) {
      setError(err.response?.data?.message ?? 'Unable to assign rider.')
    } finally {
      setBusyOrderId(null)
    }
  }

  if (loading) return <LoadingState label="Loading owner dashboard…" />
  if (error && !dashboard) return <EmptyState title="Dashboard unavailable" description={error} icon="🚫" />

  return (
    <section className="page-grid">
      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Store operations</p>
            <h2>Owner dashboard</h2>
          </div>
          <label className="inline-field">
            <span>Store</span>
            <select value={selectedStore} onChange={(e) => setSelectedStore(e.target.value)}>
              {stores.map((s) => <option key={s.id} value={s.slug}>{s.name}</option>)}
            </select>
          </label>
        </div>
        <div className="metric-grid">
          {metrics.map((m) => <MetricCard key={m.label} label={m.label} value={m.value} hint={m.hint} />)}
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Live queue</p>
            <h3>Active orders</h3>
          </div>
          <span className="muted-text">{dashboard?.activeOrders?.length ?? 0} orders</span>
        </div>

        {(!dashboard?.activeOrders || dashboard.activeOrders.length === 0) ? (
          <EmptyState icon="✅" title="All clear!" description="No active orders right now. New orders will appear here automatically." />
        ) : (
          <div className="order-list" style={{ gridTemplateColumns: '1fr' }}>
            {dashboard.activeOrders.map((order) => (
              <article key={order.id} className="order-card order-card-detail">
                <div className="order-card-header">
                  <div>
                    <p className="eyebrow">{order.orderCode}</p>
                    <h3>{order.customerName}</h3>
                    <p>{formatDateTime(order.placedAt)}</p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                <div className="order-detail-grid">
                  <div><p className="muted-text">Mode</p><strong>{formatStatus(order.orderType)}</strong></div>
                  <div><p className="muted-text">Payment</p><strong>{formatStatus(order.paymentMethod)}</strong></div>
                  <div><p className="muted-text">Rider</p><strong>{order.riderName ?? '—'}</strong></div>
                  <div><p className="muted-text">Value</p><strong style={{ color: 'var(--accent-deep)' }}>{formatCurrency(order.totalAmount)}</strong></div>
                </div>

                <div className="order-items-block">
                  {order.items.map((item) => (
                    <div key={`${order.id}-${item.productId}`} className="summary-row">
                      <span>{item.productName} × {item.quantity}</span>
                      <strong>{formatCurrency(item.lineTotal)}</strong>
                    </div>
                  ))}
                </div>

                {order.orderType === 'DELIVERY' && !order.riderName && (
                  <div className="assign-strip">
                    <select
                      value={assignments[order.id] ?? ''}
                      onChange={(e) => setAssignments((prev) => ({ ...prev, [order.id]: e.target.value }))}
                    >
                      <option value="">Choose rider…</option>
                      {dashboard.riders.map((r) => <option key={r.id} value={r.id}>{r.fullName}</option>)}
                    </select>
                    <button
                      type="button" className="secondary-button"
                      disabled={busyOrderId === order.id || !assignments[order.id]}
                      onClick={() => handleAssign(order.id)}
                    >
                      🛵 Assign rider
                    </button>
                  </div>
                )}

                <div className="action-strip">
                  {ownerActions(order).map((status) => (
                    <button
                      key={`${order.id}-${status}`}
                      type="button" className="secondary-button"
                      disabled={busyOrderId === order.id}
                      onClick={() => runStatusAction(order.id, status)}
                    >
                      Mark {formatStatus(status)}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
