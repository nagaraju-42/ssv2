import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth, useCart } from '../../app/AppProviders'
import { BottomNav } from './BottomNav'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Track', to: '/orders' },
  { label: 'Owner', to: '/owner' },
  { label: 'Rider', to: '/rider' },
  { label: 'Admin', to: '/admin' },
]

export function AppShell() {
  const { currentUser, logout } = useAuth()
  const { itemCount } = useCart()

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <Link to="/" className="brand-link">
            <span className="brand-mark">PP</span>
            <div className="brand-copy">
              <h1>Pastry Point</h1>
              <p className="brand-subtitle">Order · kiosk · delivery</p>
            </div>
          </Link>
        </div>

        <div className="header-actions">
          <nav className="topnav" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={`${item.to}-${item.label}`}
                to={item.to}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="toolbar-chips">
            <Link to="/checkout" className="toolbar-chip">
              🛒 Cart {itemCount > 0 ? `(${itemCount})` : ''}
            </Link>
            {currentUser ? (
              <>
                <span className="toolbar-chip current-user-chip">
                  {currentUser.fullName} · {currentUser.role}
                </span>
                <button type="button" className="toolbar-chip button-chip" onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="toolbar-chip">
                Demo login
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="page-body">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  )
}
