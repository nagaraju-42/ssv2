
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { login as loginRequest } from '../services/pastryApi'

const AuthContext = createContext(null)
const CartContext = createContext(null)

function readStorage(key, fallback) {
  try {
    const v = window.localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch { return fallback }
}

function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => readStorage('pastry-point-user', null))

  useEffect(() => {
    if (currentUser) window.localStorage.setItem('pastry-point-user', JSON.stringify(currentUser))
    else window.localStorage.removeItem('pastry-point-user')
  }, [currentUser])

  async function login(credentials) {
    const response = await loginRequest(credentials)
    setCurrentUser(response.user)
    return response
  }

  const value = useMemo(() => ({
    currentUser,
    login,
    logout: () => setCurrentUser(null),
    isLoggedIn: Boolean(currentUser),
  }), [currentUser])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

function CartProvider({ children }) {
  const [cart, setCart] = useState(() =>
    readStorage('pastry-point-cart', { storeId: null, storeSlug: null, storeName: null, items: [] })
  )

  useEffect(() => {
    window.localStorage.setItem('pastry-point-cart', JSON.stringify(cart))
  }, [cart])

  function addItem(store, product) {
    setCart((prev) => {
      const next = { ...prev }
      if (next.storeId && next.storeId !== store.id) {
        if (!window.confirm('Your cart has items from another bakery. Replace them?')) return prev
        next.storeId = store.id; next.storeSlug = store.slug; next.storeName = store.name; next.items = []
      }
      if (!next.storeId) { next.storeId = store.id; next.storeSlug = store.slug; next.storeName = store.name }
      const existing = next.items.find((i) => i.productId === product.id)
      if (existing) existing.quantity += 1
      else next.items = [...next.items, { productId: product.id, name: product.name, price: product.price, quantity: 1, categoryName: product.categoryName }]
      return { ...next, items: [...next.items] }
    })
  }

  function updateQuantity(productId, quantity) {
    setCart((prev) => {
      const items = prev.items.map((i) => i.productId === productId ? { ...i, quantity } : i).filter((i) => i.quantity > 0)
      return { ...prev, items, ...(items.length === 0 ? { storeId: null, storeSlug: null, storeName: null } : {}) }
    })
  }

  function clearCart() { setCart({ storeId: null, storeSlug: null, storeName: null, items: [] }) }

  const subtotal  = cart.items.reduce((s, i) => s + i.price * i.quantity, 0)
  const itemCount = cart.items.reduce((s, i) => s + i.quantity, 0)

  const value = useMemo(() => ({ cart, addItem, updateQuantity, clearCart, subtotal, itemCount }), [cart, subtotal, itemCount])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function AppProviders({ children }) {
  return <AuthProvider><CartProvider>{children}</CartProvider></AuthProvider>
}
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AppProviders')
  return ctx
}
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside AppProviders')
  return ctx
}
