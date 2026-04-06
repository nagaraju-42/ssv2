
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { AdminDashboardPage }  from '../pages/AdminDashboardPage'
import { CheckoutPage }        from '../pages/CheckoutPage'
import { CustomerOrdersPage }  from '../pages/CustomerOrdersPage'
import { KioskOrderPage }      from '../pages/KioskOrderPage'
import { LandingPage }         from '../pages/LandingPage'
import { LoginPage }           from '../pages/LoginPage'
import { OwnerDashboardPage }  from '../pages/OwnerDashboardPage'
import { RiderDashboardPage }  from '../pages/RiderDashboardPage'
import { StorePage }           from '../pages/StorePage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<LandingPage />} />
        <Route path="/login"           element={<LoginPage />} />
        <Route path="/stores/:storeId" element={<StorePage />} />
        <Route path="/checkout"        element={<CheckoutPage />} />
        <Route path="/orders"          element={<CustomerOrdersPage />} />
        <Route path="/owner"           element={<OwnerDashboardPage />} />
        <Route path="/rider"           element={<RiderDashboardPage />} />
        <Route path="/kiosk/:storeId"  element={<KioskOrderPage />} />
        <Route path="/admin"           element={<AdminDashboardPage />} />
        <Route path="*"                element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
