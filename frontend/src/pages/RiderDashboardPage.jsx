
import { useEffect, useState } from 'react'
import { EmptyState } from '../components/common/EmptyState'
import { LoadingState } from '../components/common/LoadingState'
import { MetricCard } from '../components/common/MetricCard'
import { StatusBadge } from '../components/common/StatusBadge'
import { getRiderDashboard, getRiders, updateOrderStatus } from '../services/pastryApi'
import { formatCurrency, formatDateTime, formatStatus } from '../utils/formatters'
import { riderActions } from '../utils/orderFlow'

export function RiderDashboardPage() {
  const [riders, setRiders] = useState([])
  const [selectedRider, setSelectedRider] = useState(window.localStorage.getItem('pastry-point-rider-id') || '')
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busyOrderId, setBusyOrderId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getRiders().then((res) => {
      setRiders(res)
      if (!selectedRider && res[0]) setSelectedRider(String(res[0].id))
    }).catch(() => setError('Unable to load riders.'))
  }, [])

  useEffect(() => {
    if (!selectedRider) return
    let intervalId
    async function loadDashboard() {
      try {
        setLoading(true)
        setDashboard(await getRiderDashboard(Number(selectedRider)))
        setError('')
      } catch (err) {
        setError(err.response?.data?.message ?? 'Unable to load rider dashboard.')
      } finally {
        setLoading(false)
      }
    }
    window.localStorage.setItem('pastry-point-rider-id', selectedRider)
    loadDashboard()
    intervalId = window.setInterval(loadDashboard, 10000)
    return () => window.clearInterval(intervalId)
  }, [selectedRider])

  async function runRiderAction(orderId, status) {
    try {
      setBusyOrderId(orderId)
      await updateOrderStatus(orderId, status)
      setDashboard(await getRiderDashboard(Number(selectedRider)))
    } catch (err) {
      setError(err.response?.data?.message ?? 'Unable to update status.')
    } finally {
      setBusyOrderId(null)
    }
  }

  if (loading) return <LoadingState label="Loading rider dashboard…" />
  if (error && !dashboard) return <EmptyState title="Dashboard unavailable" description={error} icon="🚫" />

  return (
    <section className="page-grid">
      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Delivery operations</p>
            <h2>Rider dashboard</h2>
          </div>
          <label className="inline-field">
            <span>Rider</span>
            <select value={selectedRider} onChange={(e) => setSelectedRider(e.target.value)}>
              {riders.map((r) => <option key={r.id} value={r.id}>{r.fullName}</option>)}
            </select>
          </label>
        </div>
        <div className="metric-grid">
          <MetricCard label="Assigned"  value={dashboard?.assignedOrders  ?? 0} hint="Total orders" />
          <MetricCard label="Active"    value={dashboard?.activeOrders    ?? 0} hint="In progress" />
          <MetricCard label="Completed" value={dashboard?.completedOrders ?? 0} hint="Delivered" />
        </div>
      </div>

      {error && <p className="form-error" style={{ margin: 0 }}>{error}</p>}

      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">My deliveries</p>
            <h3>Assigned orders</h3>
          </div>
          <span className="muted-text">{dashboard?.deliveries?.length ?? 0} orders</span>
        </div>

        {(!dashboard?.deliveries || dashboard.deliveries.length === 0) ? (
          <EmptyState icon="🛵" title="No deliveries yet" description="Orders assigned to you will appear here." />
        ) : (
          <div className="order-list" style={{ gridTemplateColumns: '1fr' }}>
            {dashboard.deliveries.map((order) => (
              <article key={order.id} className="order-card order-card-detail">
                <div className="order-card-header">
                  <div>
                    <p className="eyebrow">{order.orderCode}</p>
                    <h3>{order.customerName}</h3>
                    <p>{order.storeName}</p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                <div className="order-detail-grid">
                  <div><p className="muted-text">Placed</p><strong>{formatDateTime(order.placedAt)}</strong></div>
                  <div><p className="muted-text">Phone</p><strong>{order.customerPhone}</strong></div>
                  <div><p className="muted-text">Drop-off</p><strong>{order.deliveryAddress || '—'}</strong></div>
                  <div><p className="muted-text">Amount</p><strong style={{ color: 'var(--accent-deep)' }}>{formatCurrency(order.totalAmount)}</strong></div>
                </div>

                {order.deliveryInstructions && (
                  <div style={{ padding: '0.65rem 0.875rem', background: 'var(--warning-soft)', borderRadius: 'var(--r-md)', border: '1px solid rgba(184,116,11,0.2)', fontSize: '0.82rem', color: 'var(--warning)' }}>
                    💬 {order.deliveryInstructions}
                  </div>
                )}

                <div className="action-strip">
                  {riderActions(order).map((status) => (
                    <button
                      key={`${order.id}-${status}`}
                      type="button" className="primary-button"
                      style={{ fontSize: '0.82rem', padding: '0.6rem 1.1rem' }}
                      disabled={busyOrderId === order.id}
                      onClick={() => runRiderAction(order.id, status)}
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
