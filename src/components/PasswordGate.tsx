import { useState, type FormEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import AdminFonts from '@/components/AdminFonts'

const STORAGE_KEY = 'cheez-site-unlocked'
const SITE_PASSWORD = import.meta.env.VITE_SITE_PASSWORD

export default function PasswordGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(() => {
    if (!SITE_PASSWORD) return true
    return localStorage.getItem(STORAGE_KEY) === 'true'
  })
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [shaking, setShaking] = useState(false)

  if (unlocked) return <>{children}</>

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (password === SITE_PASSWORD) {
      localStorage.setItem(STORAGE_KEY, 'true')
      setUnlocked(true)
    } else {
      setError(true)
      setShaking(true)
      setTimeout(() => setShaking(false), 500)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center px-4 relative overflow-hidden">
      <AdminFonts />
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-red-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md text-center"
      >
        {/* Logo */}
        <motion.img
          src="/cheez.svg"
          alt="American Cheez"
          className="w-24 h-24 mx-auto mb-6"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400"
          style={{
            fontFamily: '"Righteous", cursive',
            filter: 'drop-shadow(0 0 8px rgba(255, 68, 68, 0.4))',
          }}
        >
          AMERICAN CHEEZ
        </h1>

        <p
          className="text-2xl sm:text-3xl text-yellow-300 font-bold mb-8"
          style={{ fontFamily: '"Fredoka One", cursive' }}
        >
          COMING SOON
        </p>

        <motion.form
          onSubmit={handleSubmit}
          animate={shaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false) }}
              placeholder="Enter password"
              className={`w-full pl-12 pr-4 py-3 rounded-xl bg-gray-900/80 border ${
                error ? 'border-red-500' : 'border-gray-700'
              } text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 backdrop-blur-sm text-lg`}
              autoFocus
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm"
              style={{ fontFamily: '"Fredoka", cursive' }}
            >
              Wrong password. Try again!
            </motion.p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-red-600 to-orange-500 text-white text-lg font-bold rounded-xl hover:from-red-700 hover:to-orange-600 transition-all duration-300 shadow-lg shadow-red-500/20 active:scale-95"
            style={{ fontFamily: '"Righteous", cursive' }}
          >
            ENTER
          </button>
        </motion.form>

        <p className="mt-8 text-gray-600 text-sm">
          Brooklyn's newest dive bar is cooking up something special.
        </p>
      </motion.div>
    </div>
  )
}
