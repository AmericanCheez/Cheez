import { Navigate, Route, Routes } from 'react-router-dom'
import AdminFonts from '@/components/AdminFonts'
import ProtectedRoute from '@/components/ProtectedRoute'
import { Toaster } from '@/components/ui/toaster'
import AdminLogin from '@/pages/AdminLogin'
import AdminDashboard from '@/pages/AdminDashboard'
import AdminPage from '@/pages/AdminPage'
import InventoryPage from '@/pages/InventoryPage'

/** Everything under /admin. Loaded on demand so the public page stays light. */
export default function StaffRoutes() {
  return (
    <>
      <AdminFonts />
      <Routes>
        <Route index element={<AdminLogin />} />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="manage"
          element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="inventory"
          element={
            <ProtectedRoute>
              <InventoryPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
      <Toaster />
    </>
  )
}
