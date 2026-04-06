
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EmptyState } from '../components/common/EmptyState'
import { LoadingState } from '../components/common/LoadingState'
import { useAuth, useCart } from '../app/AppProviders'
import { createOrder, getStore } from '../services/pastryApi'
import { formatCurrency } from '../utils/formatters'

export function CheckoutPage() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const { cart, clearCart, subtotal } = useCart()
  const [store, setStore] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    customerName: currentUser?.fullName ?? '',
    customerPhone: currentUser?.phoneNumber ?? '',
    customerEmail: currentUser?.email ?? '',
    orderType: 'DELIVERY',
    paymentMethod: 'MANUAL_UPI',
    deliveryAddress: '',
    deliveryInstructions: '',
    notes: '',
  })

  useEffect(() => {
    if (!cart.storeSlug) { setLoading(false); return }
    getStore(cart.storeSlug)
      .then(setStore)
      .catch((err) => setError(err.response?.data?.message ?? 'Unable to load checkout store.'))
      .finally(() => setLoading(false))
  }, [cart.storeSlug])

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      customerName:  currentUser?.fullName    ?? prev.customerName,
      customerPhone: currentUser?.phoneNumber ?? prev.customerPhone,
      customerEmail: currentUser?.email       ?? prev.customerEmail,
    }))
  }, [currentUser])

  const deliveryFee = useMemo(() => {
    if (!store) return 0
    return form.orderType === 'DELIVERY' ? Number(store.deliveryFee) : 0
  }, [form.orderType, store])

  const totalAmount = subtotal + deliveryFee

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!store || cart.items.length === 0) return
    try {
      setSubmitting(true)
      setError('')
      const created = await createOrder({
        storeId: store.id,
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        customerEmail: form.customerEmail || null,
        deliveryAddress: form.deliveryAddress,
        deliveryInstructions: form.deliveryInstructions,
        notes: form.notes,
        orderType: form.orderType,
        orderSource: 'APP',
        paymentMethod: form.paymentMethod,
        items: cart.items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      })
      window.localStorage.setItem('pastry-point-last-phone', form.customerPhone)
      clearCart()
      navigate(`/orders?phone=${encodeURIComponent(created.customerPhone)}`)
    } catch (err) {
      setError(err.response?.data?.message ?? 'Unable to place order right now.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingState label="Preparing checkout…" />

  if (!cart.storeSlug || cart.items.length === 0) {
    return (
      <EmptyState
        icon="🛒"
        title="Your cart is empty"
        description="Add items from a bakery first, then come back to checkout."
        action={<a className="primary-button" href="/">Browse bakeries</a>}
      />
    )
  }

  if (error && !store) return <EmptyState title="Checkout unavailable" description={error} icon="🚫" />

  return (
    <section className="page-grid checkout-layout">
      <form className="section-card checkout-form" onSubmit={handleSubmit}>
        <div className="section-head">
          <div>
            <p className="eyebrow">Final step</p>
            <h2>Checkout</h2>
          </div>
          <span className="muted-text">{store?.name}</span>
        </div>

        <div className="checkout-banner">
          <span className="hero-badge">⚡ Fast confirmation</span>
          <span className="hero-badge">📊 Dashboard sync</span>
          <span className="hero-badge">🛵 Live tracking</span>
        </div>

        <div className="form-grid">
          <label>
            Your name
            <input name="customerName" value={form.customerName} onChange={handleChange} required placeholder="Enter your full name" />
          </label>
          <label>
            Phone number
            <input name="customerPhone" value={form.customerPhone} onChange={handleChange} required placeholder="10-digit mobile number" />
          </label>
          <label className="full-span">
            Email (optional)
            <input name="customerEmail" value={form.customerEmail} onChange={handleChange} placeholder="you@example.com" />
          </label>

          <label>
            Order type
            <select name="orderType" value={form.orderType} onChange={handleChange}>
              <option value="DELIVERY">🛵 Hostel delivery</option>
              <option value="PICKUP">🏪 Store pickup</option>
              <option value="DINE_IN">🪑 Dine in</option>
            </select>
          </label>

          <label>
            Payment method
            <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
              {form.orderType === 'DELIVERY' ? (
                <>
                  <option value="MANUAL_UPI">📱 Manual UPI</option>
                  <option value="RAZORPAY">💳 Razorpay</option>
                </>
              ) : (
                <>
                  <option value="MANUAL_UPI">📱 Manual UPI</option>
                  <option value="COD">💵 Cash on delivery / counter</option>
                </>
              )}
            </select>
          </label>

          {form.orderType === 'DELIVERY' && (
            <label className="full-span">
              Hostel address
              <textarea
                name="deliveryAddress"
                value={form.deliveryAddress}
                onChange={handleChange}
                placeholder="e.g. Hostel A, Room 214, near staircase"
                required
              />
            </label>
          )}

          <label className="full-span">
            Delivery instructions
            <textarea
              name="deliveryInstructions"
              value={form.deliveryInstructions}
              onChange={handleChange}
              placeholder="Call before arrival / table number / pickup timing"
            />
          </label>

          <label className="full-span">
            Notes for store
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Less sugar, extra sauce, birthday message, etc."
            />
          </label>
        </div>

        {form.paymentMethod === 'MANUAL_UPI' && store?.upiHandle && (
          <div style={{
            padding: '0.875rem 1rem', borderRadius: 'var(--r-md)',
            background: 'var(--success-soft)', border: '1px solid rgba(26,143,84,0.2)',
            fontSize: '0.875rem', color: 'var(--text-muted)',
          }}>
            <strong style={{ color: 'var(--success)', display: 'block', marginBottom: 4 }}>📱 UPI Payment Instructions</strong>
            Pay to <strong>{store.upiHandle}</strong> and share the screenshot with the store via phone once your order is confirmed.
          </div>
        )}

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="primary-button full-width-button" disabled={submitting}>
          {submitting ? 'Placing your order…' : `Place order · ${formatCurrency(totalAmount)}`}
        </button>
      </form>

      {/* ── ORDER SUMMARY ── */}
      <aside className="section-card cart-panel premium-cart-panel">
        <div className="section-head">
          <div>
            <p className="eyebrow">Review before paying</p>
            <h3>Order summary</h3>
          </div>
          <span className="muted-text">{cart.storeName}</span>
        </div>

        <div className="cart-list">
          {cart.items.map((item) => (
            <article key={item.productId} className="cart-item">
              <div>
                <h4>{item.name}</h4>
                <p>{item.quantity} × {formatCurrency(item.price)}</p>
              </div>
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </article>
          ))}
        </div>

        <div className="summary-block">
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <div className="summary-row">
            <span>Delivery fee</span>
            <strong>{formatCurrency(deliveryFee)}</strong>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <strong style={{ color: 'var(--accent-deep)', fontSize: '1.05rem' }}>{formatCurrency(totalAmount)}</strong>
          </div>
        </div>
      </aside>
    </section>
  )
}
