import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EmptyState } from '../components/common/EmptyState'
import { SkeletonCard } from '../components/common/SkeletonCard'
import { StatusBadge } from '../components/common/StatusBadge'
import { useCart } from '../app/AppProviders'
import { getStore } from '../services/pastryApi'
import { formatCurrency } from '../utils/formatters'

export function StorePage() {
  const { storeId } = useParams()
  const { cart, addItem, updateQuantity, subtotal, itemCount } = useCart()
  const [store, setStore] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeCategory, setActiveCategory] = useState(null)

  useEffect(() => {
    async function loadStore() {
      try {
        setLoading(true)
        const response = await getStore(storeId)
        setStore(response)
        if (response.categories?.length) setActiveCategory(response.categories[0].id)
        setError('')
      } catch (requestError) {
        setError(requestError.response?.data?.message ?? 'Unable to load store.')
      } finally {
        setLoading(false)
      }
    }
    loadStore()
  }, [storeId])

  const cartItems = useMemo(() => {
    if (!store || cart.storeId !== store.id) return []
    return cart.items
  }, [cart, store])

  if (error || (!loading && !store)) {
    return <EmptyState title="Store not available" description={error || 'Store not found.'} />
  }

  return (
    <section className="page-grid store-layout">
      <div className="store-main">
        {/* ── Store Hero ─────────────────────────────── */}
        {loading ? (
          <div className="section-card" style={{ padding: '1.5rem' }}>
            <div className="skeleton" style={{ height: '180px', borderRadius: '16px' }} />
          </div>
        ) : (
          <div className="section-card store-hero" style={{ '--store-accent': store.accentColor }}>
            <div className="store-hero-copy">
              <div className="card-topline">
                <p className="eyebrow">📍 {store.distanceLabel}</p>
                <StatusBadge status={store.open ? 'OPEN' : 'CLOSED'} />
              </div>
              <h2>{store.name}</h2>
              <p className="store-hero-text">{store.description}</p>
              <div className="store-hero-badges">
                <span className="hero-badge">⏱ {store.etaLabel}</span>
                <span className="hero-badge">Min. {formatCurrency(store.minimumOrder)}</span>
                <span className="hero-badge">📲 {store.upiHandle}</span>
              </div>
              <div className="inline-actions">
                <Link className="primary-button" to="/checkout">
                  🛒 Checkout {itemCount > 0 && '(' + itemCount + ')'}
                </Link>
                <Link className="secondary-button" to={'/kiosk/' + store.slug}>
                  📱 Kiosk flow
                </Link>
              </div>
            </div>
            <div className="store-hero-panel">
              <div className="showcase-card showcase-primary">
                <p className="eyebrow">Store snapshot</p>
                <div className="showcase-stat-row compact-stats">
                  <div>
                    <strong>{store.rating}</strong>
                    <span>Rating</span>
                  </div>
                  <div>
                    <strong>{store.categories.length}</strong>
                    <span>Categories</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--accent)' }}>{itemCount}</strong>
                    <span>In cart</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Category Pills ─────────────────────────── */}
        {!loading && store && (
          <div className="category-pills-row">
            {store.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={'category-pill' + (activeCategory === cat.id ? ' active' : '')}
                onClick={() => {
                  setActiveCategory(cat.id)
                  document.getElementById('cat-' + cat.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* ── Menu Sections ──────────────────────────── */}
        {loading
          ? [1, 2].map((i) => (
              <div key={i} className="section-card menu-section">
                <div className="section-head">
                  <div>
                    <div className="skeleton" style={{ height: '10px', width: '80px', borderRadius: '6px' }} />
                    <div className="skeleton" style={{ height: '22px', width: '140px', borderRadius: '6px', marginTop: '6px' }} />
                  </div>
                </div>
                <div className="menu-grid">
                  <SkeletonCard type="menu" count={3} />
                </div>
              </div>
            ))
          : store.categories.map((category) => (
              <div key={category.id} id={'cat-' + category.id} className="section-card menu-section">
                <div className="section-head">
                  <div>
                    <p className="eyebrow">Fresh daily</p>
                    <h3>{category.name}</h3>
                  </div>
                  <span className="muted-text">{category.products.length} items</span>
                </div>
                <div className="menu-grid">
                  {category.products.map((product) => {
                    const itemInCart = cartItems.find((item) => item.productId === product.id)
                    return (
                      <article key={product.id} className="menu-card premium-menu-card">
                        <div className="menu-card-top">
                          <span className={'menu-tag veg-tag' + (product.veg ? '' : ' nonveg')}>
                            {product.veg ? '🟢' : '🔴'} {product.veg ? 'Veg' : 'Non-veg'}
                          </span>
                          {product.bestseller && <span className="feature-chip">🔥 Bestseller</span>}
                        </div>
                        <div className="menu-card-body">
                          <h4>{product.name}</h4>
                          <p>{product.description}</p>
                        </div>
                        <div className="menu-footer">
                          <div className="price-stack">
                            <strong>{formatCurrency(product.price)}</strong>
                          </div>
                          {itemInCart ? (
                            <div className="quantity-picker">
                              <button type="button" aria-label="Remove one" onClick={() => updateQuantity(product.id, itemInCart.quantity - 1)}>−</button>
                              <span>{itemInCart.quantity}</span>
                              <button type="button" aria-label="Add one" onClick={() => updateQuantity(product.id, itemInCart.quantity + 1)}>+</button>
                            </div>
                          ) : (
                            <button type="button" className="add-button" onClick={() => addItem(store, product)}>
                              ADD +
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

      {/* ── Cart Panel ────────────────────────────────── */}
      <aside className="section-card cart-panel premium-cart-panel">
        <div className="section-head">
          <div>
            <p className="eyebrow">Live cart</p>
            <h3>Your order</h3>
          </div>
          <span className="cart-count-chip">{itemCount} items</span>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <span style={{ fontSize: '2.5rem' }}>🛒</span>
            <p>Your cart is empty</p>
            <p className="muted-text">Add items from the menu</p>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {cartItems.map((item) => (
                <article key={item.productId} className="cart-item">
                  <div>
                    <h4>{item.name}</h4>
                    <p className="muted-text">{item.categoryName}</p>
                  </div>
                  <div className="cart-item-meta">
                    <strong>{formatCurrency(item.price * item.quantity)}</strong>
                    <div className="quantity-picker">
                      <button type="button" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="summary-block">
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{formatCurrency(subtotal)}</strong>
              </div>
              <p className="muted-text" style={{ fontSize: '0.82rem' }}>
                Delivery charge added at checkout
              </p>
            </div>
            <Link className="primary-button full-width-button" to="/checkout">
              Proceed to Checkout →
            </Link>
          </>
        )}
      </aside>
    </section>
  )
}
