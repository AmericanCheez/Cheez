import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import HomePage from '@/pages/HomePage'

// Staff pages and the coming-soon gate load only when someone needs them.
const StaffRoutes = lazy(() => import('@/pages/StaffRoutes'))
const PasswordGate = lazy(() => import('@/components/PasswordGate'))

const SITE_PASSWORD = import.meta.env.VITE_SITE_PASSWORD
const blank = <div style={{ minHeight: '100vh', background: '#0d0d10' }} />

export default function App() {
  const home = SITE_PASSWORD ? (
    <Suspense fallback={blank}>
      <PasswordGate>
        <HomePage />
      </PasswordGate>
    </Suspense>
  ) : (
    <HomePage />
  )

  return (
    <>
      <Routes>
        <Route path="/" element={home} />
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={blank}>
              <StaffRoutes />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Analytics />
    </>
  )
}
