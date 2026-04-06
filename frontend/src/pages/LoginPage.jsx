import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EmptyState } from '../components/common/EmptyState'
import { LoadingState } from '../components/common/LoadingState'
import { useAuth } from '../app/AppProviders'
import { getDemoAccounts } from '../services/pastryApi'

const roleRoutes = {
  ADMIN: '/admin',
  OWNER: '/owner',
  RIDER: '/rider',
  CUSTOMER: '/orders',
}

const roleIcons = { ADMIN: '🛡', OWNER: '🏪', RIDER: '🏍️', CUSTOMER: '👤' }

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ email: 'owner@pastrypoint.local', password: 'pastry123' })

  useEffect(() => {
    async function loadAccounts() {
      try {
        setLoading(true)
        const response = await getDemoAccounts()
        setAccounts(response)
      } catch (requestError) {
        setError(requestError.response?.data?.message ?? 'Unable to load demo accounts.')
      } finally {
        setLoading(false)
      }
    }
    loadAccounts()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      setSubmitting(true)
      setError('')
      const response = await login(form)
      navigate(roleRoutes[response.user.role] ?? '/')
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? 'Login failed.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingState label="Loading demo accounts…" />

  return (
    <section className="page-grid login-layout">
      <form className="section-card login-card" onSubmit={handleSubmit}>
        <div className="section-head">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h2>Demo login</h2>
          </div>
          <span className="muted-text">All accounts: pastry123</span>
        </div>

        <div className="form-grid">
          <label className="full-span">
            Email
            <input
              name="email"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="email@example.com"
              required
            />
          </label>
          <label className="full-span">
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              required
            />
          </label>
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="primary-button full-width-button" disabled={submitting}>
          {submitting ? <><span className="btn-spinner" />Signing in…</> : 'Sign in →'}
        </button>
      </form>

      <div className="section-card">
        <div className="section-head">
          <h3>Quick account picker</h3>
          <span className="muted-text">Tap any role</span>
        </div>
        {accounts.length === 0 ? (
          <EmptyState title="No demo accounts" description="Seed data not found." />
        ) : (
          <div className="account-grid">
            {accounts.map((account) => (
              <button
                key={account.id}
                type="button"
                className="account-card account-picker"
                onClick={() => setForm({ email: account.email, password: 'pastry123' })}
              >
                <p className="eyebrow">{roleIcons[account.role]} {account.role}</p>
                <h4>{account.fullName}</h4>
                <p style={{ fontSize: '0.82rem' }}>{account.email}</p>
                <span className="account-badge">{account.badgeLabel}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
