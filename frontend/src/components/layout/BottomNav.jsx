import { Link, useLocation } from 'react-router-dom'
import { useCart, useAuth } from '../../app/AppProviders'

export function BottomNav() {
  const location = useLocation()
  const { itemCount } = useCart()
  const { currentUser } = useAuth()

  const navItems = [
    { label: 'Home', to: '/', icon: '🏠' },
    { label: 'Track', to: '/orders', icon: '📦' },
    { label: 'Cart', to: '/checkout', icon: '🛒', badge: itemCount > 0 ? (itemCount > 9 ? '9+' : String(itemCount)) : null },
    { label: currentUser ? currentUser.role.charAt(0) + currentUser.role.slice(1).toLowerCase() : 'Login', to: currentUser ? '/owner' : '/login', icon: currentUser ? '👤' : '🔑' },
  ]

  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      <div className="bottom-nav-inner">
        {navItems.map((item) => (
          <div key={item.to} className="bottom-nav-item-wrapper">
            <Link
              to={item.to}
              className={`bottom-nav-item${location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to)) ? ' active' : ''}`}
              aria-label={item.label}
            >
              <span className="bottom-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
            {item.badge && (
              <span className="bottom-nav-badge" aria-label={`${item.badge} items`}>
                {item.badge}
              </span>
            )}
          </div>
        ))}
      </div>
    </nav>
  )
}
