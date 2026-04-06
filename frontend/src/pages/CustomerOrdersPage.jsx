import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EmptyState } from '../components/common/EmptyState'
import { LoadingState } from '../components/common/LoadingState'
import { StatusBadge } from '../components/common/StatusBadge'
import { getOrders } from '../services/pastryApi'
import { formatCurrency, formatDateTime, formatStatus } from '../utils/formatters'

export function CustomerOrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [phone, setPhone] = useState(
    searchParams.get('phone') || window.localStorage.getItem('pastry-point-last-phone') || '',
  )
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!phone) return
    let intervalId
    async function loadOrders() {
      try {
        setLoading(true)
        const response = await getOrders({ phone })
        setOrders(response)
        setError('')
      } catch (requestError) {
        setError(requestError.response?.data?.message ?? 'Unable to load your orders.')
      } finally {
        setLoading(false)
      }
    }
    loadOrders()
    intervalId = window.setInterval(loadOrders, 10000)
    return () => window.clearInterval(intervalId)
  }, [phone])

  function handleSearch(e) {
    e.preventDefault()
    const trimmed = phone.trim()
    if (!trimmed) return
    window.localStorage.setItem('pastry-point-last-phone', trimmed)
    setSearchParams({ phone: trimmed })
    setPhone(trimmed)
  }

  return (
    <section className="page-grid orders-page">
      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Your orders</p>
            <h2>Track orders</h2>
          </div>
          <span className="muted-text">Updates every 10 sec</span>
        </div>
        <form className="search-row" onSubmit={handleSearch}>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            inputMode="tel"
          />
          <button type="submit" className="primary-button">Search</button>
        </form>
      </div>

      {loading && <LoadingState label="Fetching your orders…" />}
      {error && <EmptyState title="Could not fetch orders" description={error} />}
      {!loading && !error && orders.length === 0 && phone && (
        <EmptyState title="No orders found" description="Place an order first, then track it here using your phone number." />
      )}

      <div className="order-list">
        {orders.map((order) => (
          <article key={order.id} className="order-card order-card-detail">
            <div className="order-card-header">
              <div>
                <p className="eyebrow">{order.orderCode}</p>
                <h3>{order.storeName}</h3>
                <p className="muted-text">{formatDateTime(order.placedAt)}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <div className="order-progress-bar">
              {['PLACED','CONFIRMED','PREPARING','READY_FOR_PICKUP','DELIVERED'].map((s, i, arr) => {
                const idx = arr.indexOf(order.status)
                const filled = i <= idx
                return (
                  <div key={s} className={'progress-step' + (filled ? ' filled' : '')}>
                    <div className="progress-dot" />
                    <span className="progress-label">{formatStatus(s)}</span>
                  </div>
                )
              })}
            </div>

            <div className="order-detail-grid">
              <div>
                <p className="muted-text">Order type</p>
                <strong>{formatStatus(order.orderType)}</strong>
              </div>
              <div>
                <p className="muted-text">Payment</p>
                <strong>{formatStatus(order.paymentMethod)} · {formatStatus(order.paymentStatus)}</strong>
              </div>
              <div>
                <p className="muted-text">Rider</p>
                <strong>{order.riderName ?? '—'}</strong>
              </div>
              <div>
                <p className="muted-text">Destination</p>
                <strong>{order.deliveryAddress || '—'}</strong>
              </div>
            </div>

            <div className="order-items-block">
              {order.items.map((item) => (
                <div key={item.productId + '-' + order.id} className="summary-row">
                  <span>{item.productName} × {item.quantity}</span>
                  <strong>{formatCurrency(item.lineTotal)}</strong>
                </div>
              ))}
            </div>

            <div className="summary-block">
              <div className="summary-row"><span>Subtotal</span><strong>{formatCurrency(order.subtotal)}</strong></div>
              <div className="summary-row"><span>Delivery</span><strong>{formatCurrency(order.deliveryFee)}</strong></div>
              <div className="summary-row total-row"><span>Total</span><strong>{formatCurrency(order.totalAmount)}</strong></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
