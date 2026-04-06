
import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { EmptyState } from '../components/common/EmptyState'
import { LoadingState } from '../components/common/LoadingState'
import { StatusBadge } from '../components/common/StatusBadge'
import { createOrder, getStore } from '../services/pastryApi'
import { formatCurrency } from '../utils/formatters'

export function KioskOrderPage() {
  const { storeId } = useParams()
  const [store, setStore] = useState(null)
  const [cart, setCart] = useState([])
  const [successOrder, setSuccessOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    orderType: 'DINE_IN',
    paymentMethod: 'MANUAL_UPI',
    deliveryInstructions: '',
    notes: '',
  })

  useEffect(() => {
    getStore(storeId)
      .then(setStore)
      .catch((err) => setError(err.response?.data?.message ?? 'Unable to open kiosk menu.'))
      .finally(() => setLoading(false))
  }, [storeId])

  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.quantity, 0), [cart])

  function addItem(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id)
      if (existing) return prev.map((i) => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      return [...prev, { productId: product.id, name: product.name, quantity: 1, price: product.price }]
    })
  }

  function updateQuantity(productId, quantity) {
    setCart((prev) => prev.map((i) => i.productId === productId ? { ...i, quantity } : i).filter((i) => i.quantity > 0))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!store || cart.length === 0) return
    try {
      setSubmitting(true)
      const created = await createOrder({
        storeId: store.id,
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        customerEmail: null,
        deliveryAddress: '',
        deliveryInstructions: form.deliveryInstructions,
        notes: form.notes,
        orderType: form.orderType,
        orderSource: 'KIOSK',
        paymentMethod: form.paymentMethod,
        items: cart.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      })
      setSuccessOrder(created)
      setCart([])
      setError('')
    } catch (err) {
      setError(err.response?.data?.message ?? 'Unable to place kiosk order.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingState label="Opening kiosk menu…" />
  if (error && !store) return <EmptyState title="Kiosk unavailable" description={error} icon="📵" />

  return (
    <section className="page-grid store-layout">
      <div className="store-main">
        <div className="section-card store-hero" style={{ borderTopColor: store.accentColor }}>
          <div className="store-hero-copy">
            <div className="card-topline">
              <p className="eyebrow">📱 Scan & order — no account needed</p>
              <StatusBadge status="KIOSK" />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', letterSpacing: '-0.03em', margin: 0 }}>
              {store.name} — Kiosk Mode
            </h2>
            <p className="store-hero-text">
              In-store guests can scan the QR code, browse the menu, and place an order on their phone.
              No queue. No login. Just name and number.
            </p>
          </div>
        </div>

        {store.categories.map((category) => (
          <div key={category.id} className="section-card">
            <div className="section-head">
              <h3>{category.name}</h3>
              <span className="muted-text">{category.products.length} items</span>
            </div>
            <div className="menu-grid">
              {category.products.map((product) => {
                const inCart = cart.find((i) => i.productId === product.id)
                return (
                  <article key={product.id} className="menu-card premium-menu-card">
                    <div className="menu-card-top">
                      <span className="menu-tag">
                        <span className={product.veg ? 'veg-dot' : 'veg-dot nonveg-dot'} />
                        {product.veg ? 'Veg' : 'Non-veg'}
                      </span>
                      {product.bestseller && <span className="feature-chip">⭐ Popular</span>}
                    </div>
                    <div className="menu-card-body">
                      <h4>{product.name}</h4>
                      <p>{product.description}</p>
                    </div>
                    <div className="menu-footer">
                      <strong>{formatCurrency(product.price)}</strong>
                      {inCart ? (
                        <div className="quantity-picker">
                          <button type="button" onClick={() => updateQuantity(product.id, inCart.quantity - 1)}>−</button>
                          <span>{inCart.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(product.id, inCart.quantity + 1)}>+</button>
                        </div>
                      ) : (
                        <button type="button" className="secondary-button" style={{ padding: '0.42rem 0.95rem', fontSize: '0.82rem' }} onClick={() => addItem(product)}>
                          + Add
                        </button>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <aside className="section-card cart-panel">
        <div className="section-head">
          <div>
            <p className="eyebrow">Guest checkout</p>
            <h3>Your order</h3>
          </div>
          <span className="muted-text">No account needed</span>
        </div>

        {successOrder && (
          <div className="success-card" style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '2rem' }}>🎉</span>
            <p className="eyebrow" style={{ color: 'var(--success)' }}>Order placed!</p>
            <h4>{successOrder.orderCode}</h4>
            <p>Show this code at the counter to collect your order.</p>
          </div>
        )}

        <form className="kiosk-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              value={form.customerName}
              onChange={(e) => setForm((p) => ({ ...p, customerName: e.target.value }))}
              placeholder="e.g. Rahul"
              required
            />
          </label>
          <label>
            Phone number
            <input
              value={form.customerPhone}
              onChange={(e) => setForm((p) => ({ ...p, customerPhone: e.target.value }))}
              placeholder="10-digit mobile number"
              required
            />
          </label>
          <label>
            Order type
            <select value={form.orderType} onChange={(e) => setForm((p) => ({ ...p, orderType: e.target.value }))}>
              <option value="DINE_IN">🪑 Dine in</option>
              <option value="PICKUP">🎒 Takeaway</option>
            </select>
          </label>
          <label>
            Payment
            <select value={form.paymentMethod} onChange={(e) => setForm((p) => ({ ...p, paymentMethod: e.target.value }))}>
              <option value="MANUAL_UPI">📱 Manual UPI</option>
              <option value="COD">💵 Pay at counter</option>
            </select>
          </label>
          <label>
            Notes
            <textarea
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
              placeholder="Table number, parcel request, etc."
              style={{ minHeight: 60 }}
            />
          </label>

          {cart.length > 0 && (
            <div className="order-items-block">
              {cart.map((item) => (
                <div key={item.productId} className="summary-row">
                  <span>{item.name} × {item.quantity}</span>
                  <strong>{formatCurrency(item.quantity * item.price)}</strong>
                </div>
              ))}
              <div className="summary-row total-row">
                <span>Total</span>
                <strong style={{ color: 'var(--accent-deep)' }}>{formatCurrency(subtotal)}</strong>
              </div>
            </div>
          )}

          {error && <p className="form-error">{error}</p>}

          <button
            type="submit"
            className="primary-button full-width-button"
            disabled={submitting || cart.length === 0}
          >
            {submitting ? 'Placing order…' : cart.length === 0 ? 'Add items first' : `Place order · ${formatCurrency(subtotal)}`}
          </button>
        </form>
      </aside>
    </section>
  )
}
