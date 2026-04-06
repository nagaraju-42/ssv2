import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/common/EmptyState'
import { SkeletonCard } from '../components/common/SkeletonCard'
import { StatusBadge } from '../components/common/StatusBadge'
import { getAdminDashboard, getStores } from '../services/pastryApi'
import { formatCurrency } from '../utils/formatters'

const featureHighlights = [
  { icon: '🏍️', text: 'Hostel delivery in 20 min' },
  { icon: '📱', text: 'QR kiosk — no queue' },
  { icon: '📊', text: 'Live order tracking' },
]

const proofCards = [
  {
    icon: '⚡',
    title: 'Fast checkout',
    description: 'Browse, add, and place an order in a few taps with delivery and pickup options.',
  },
  {
    icon: '📲',
    title: 'Scan & order',
    description: 'The kiosk flow lets students scan a QR and order without blocking the bakery line.',
  },
  {
    icon: '🎯',
    title: 'Operational clarity',
    description: 'Owners push statuses, assign riders, and keep kitchen and delivery aligned in real time.',
  },
]

export function LandingPage() {
  const [stores, setStores] = useState([])
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        const [storesResponse, dashboardResponse] = await Promise.all([
          getStores(),
          getAdminDashboard(),
        ])
        setStores(storesResponse)
        setDashboard(dashboardResponse)
        setError('')
      } catch (requestError) {
        setError(requestError.response?.data?.message ?? 'Unable to load bakery data.')
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (error) {
    return <EmptyState title="Could not load the homepage" description={error} />
  }

  return (
    <section className="page-grid landing-page">
      {/* ── Hero ──────────────────────────────────────── */}
      <div className="hero-card landing-hero">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">Campus bakery · premium experience</p>
          <h2>Hot bakes. Fast delivery. Zero queue.</h2>
          <p className="hero-text">
            Pastry Point brings Swiggy-style ordering to your campus bakery — hostel delivery,
            kiosk QR for in-store, and live order tracking for every role.
          </p>

          <div className="hero-actions">
            <Link className="primary-button" to="/stores/sweet-crust">
              🍰 Explore menu
            </Link>
            <Link className="secondary-button" to="/kiosk/sweet-crust">
              📱 Try kiosk
            </Link>
          </div>

          <div className="hero-badge-row">
            {featureHighlights.map((item) => (
              <span key={item.text} className="hero-badge">
                {item.icon} {item.text}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-showcase">
          <div className="showcase-card showcase-primary">
            <div className="section-head compact-head">
              <div>
                <p className="eyebrow">Live platform</p>
                <h3>Ready for real orders</h3>
              </div>
              <StatusBadge status="LIVE_DEMO" />
            </div>
            <div className="showcase-stat-row">
              <div>
                <strong>{loading ? '—' : (dashboard?.totalOrders ?? 0)}</strong>
                <span>Orders</span>
              </div>
              <div>
                <strong>{loading ? '—' : (dashboard?.activeDeliveryOrders ?? 0)}</strong>
                <span>Active</span>
              </div>
              <div>
                <strong>{loading ? '—' : (dashboard?.totalProducts ?? 0)}</strong>
                <span>Items</span>
              </div>
            </div>
          </div>

          <div className="showcase-card showcase-secondary">
            <p className="eyebrow">Bakeries live now</p>
            <div className="showcase-mini-list">
              {loading
                ? [1, 2].map((i) => (
                    <div key={i} className="showcase-mini-item">
                      <div style={{ flex: 1, display: 'grid', gap: '4px' }}>
                        <div className="skeleton" style={{ height: '14px', width: '120px', borderRadius: '6px' }} />
                        <div className="skeleton" style={{ height: '11px', width: '72px', borderRadius: '6px' }} />
                      </div>
                      <div className="skeleton" style={{ height: '14px', width: '48px', borderRadius: '6px' }} />
                    </div>
                  ))
                : stores.map((store) => (
                    <div key={store.id} className="showcase-mini-item">
                      <div>
                        <strong>{store.name}</strong>
                        <span>{store.etaLabel}</span>
                      </div>
                      <span>{formatCurrency(store.deliveryFee)}</span>
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bakery Network ────────────────────────────── */}
      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Near your campus</p>
            <h3>Pick a bakery</h3>
          </div>
          <span className="muted-text">Tap to browse menu</span>
        </div>

        <div className="store-grid">
          {loading
            ? <SkeletonCard type="store" count={2} />
            : stores.map((store) => (
                <article
                  key={store.id}
                  className="store-card premium-store-card"
                  style={{ '--store-accent': store.accentColor }}
                >
                  <div className="store-card-top">
                    <span className="store-distance">📍 {store.distanceLabel}</span>
                    <StatusBadge status={store.open ? 'OPEN' : 'CLOSED'} />
                  </div>
                  <div className="store-card-body">
                    <h4>{store.name}</h4>
                    <p>{store.subtitle}</p>
                  </div>
                  <div className="store-meta">
                    <span>⏱ {store.etaLabel}</span>
                    <span>⭐ {store.rating}</span>
                    <span>🛵 {formatCurrency(store.deliveryFee)}</span>
                  </div>
                  <div className="inline-actions">
                    <Link className="primary-button" to={'/stores/' + store.slug}>
                      View menu
                    </Link>
                    <Link className="secondary-button" to={'/kiosk/' + store.slug}>
                      Kiosk
                    </Link>
                  </div>
                </article>
              ))}
        </div>
      </div>

      {/* ── Why it's good ─────────────────────────────── */}
      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Why students love it</p>
            <h3>Built for campus life</h3>
          </div>
        </div>
        <div className="proof-grid">
          {proofCards.map((card) => (
            <article key={card.title} className="proof-card">
              <span className="proof-icon">{card.icon}</span>
              <h4>{card.title}</h4>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>

      {/* ── Demo Accounts ─────────────────────────────── */}
      <div className="section-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Demo credentials</p>
            <h3>Try every role</h3>
          </div>
          <span className="muted-text">All passwords: pastry123</span>
        </div>
        <div className="account-grid">
          {loading
            ? <SkeletonCard type="metric" count={4} />
            : dashboard?.demoAccounts?.map((account) => (
                <article key={account.id} className="account-card">
                  <p className="eyebrow">{account.role}</p>
                  <h4>{account.fullName}</h4>
                  <p>{account.email}</p>
                  <span className="account-badge">{account.badgeLabel}</span>
                </article>
              ))}
        </div>
      </div>
    </section>
  )
}
