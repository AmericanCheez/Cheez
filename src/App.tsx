import { Routes, Route } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { Analytics } from '@vercel/analytics/react'
import HeroSection from '@/components/HeroSection'
import MerchStore from '@/components/MerchStore'
import EventsCalendar from '@/components/EventsCalendar'
import BarGallery from '@/components/BarGallery'
import MenuSection from '@/components/MenuSection'
import LocationFooter from '@/components/LocationFooter'
import PasswordGate from '@/components/PasswordGate'
import ProtectedRoute from '@/components/ProtectedRoute'
import { Toaster } from '@/components/ui/toaster'
import { initEmailJS } from '@/lib/emailjs'
import AdminPage from '@/pages/AdminPage'
import AdminLogin from '@/pages/AdminLogin'
import AdminDashboard from '@/pages/AdminDashboard'
import InventoryPage from '@/pages/InventoryPage'

initEmailJS()

function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0e27] text-white overflow-x-hidden scroll-smooth">
      <div id="hero-section">
        <HeroSection />
      </div>
      <div id="merch-section">
        <MerchStore />
      </div>
      <div id="events-section">
        <EventsCalendar />
      </div>
      <div id="gallery-section">
        <BarGallery />
      </div>
      <div id="menu-section">
        <MenuSection />
      </div>
      <div id="contact-section">
        <LocationFooter />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Helmet>
        <title>American Cheez Brooklyn | Dive Bar, Pizza & Retro Gaming</title>
        <meta
          name="description"
          content="American Cheez: Brooklyn's dive bar with attitude in Park Slope. Retro gaming, maximalist memorabilia, killer pizza, and unapologetic vibes."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Righteous&family=Fredoka+One&family=Fredoka:wght@400;500;700&family=Courier+Prime:wght@400;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <Routes>
        <Route path="/" element={<PasswordGate><HomePage /></PasswordGate>} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>}
        />
        <Route
          path="/admin/manage"
          element={<ProtectedRoute><AdminPage /></ProtectedRoute>}
        />
        <Route
          path="/admin/inventory"
          element={<ProtectedRoute><InventoryPage /></ProtectedRoute>}
        />
      </Routes>

      <Toaster />
      <Analytics />
    </>
  )
}
