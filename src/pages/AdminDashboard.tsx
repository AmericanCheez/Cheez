import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut, Calendar, Pizza, Package, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'

export default function AdminDashboard() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-[#0a0e27] text-white">
      <div className="max-w-4xl mx-auto px-4 py-6 md:py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1
              className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500"
              style={{ fontFamily: '"Righteous", cursive' }}
            >
              BRAD'S DASHBOARD
            </h1>
            <p className="text-orange-200 mt-1" style={{ fontFamily: '"Fredoka", cursive' }}>
              Welcome, {user?.email}
            </p>
          </div>
          <Button
            onClick={signOut}
            variant="ghost"
            className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/admin/manage">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-6 h-6 text-orange-400" />
                <Pizza className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-yellow-400" style={{ fontFamily: '"Fredoka One", cursive' }}>
                Events & Menu
              </h3>
              <p className="text-gray-400 text-sm mt-1">Manage weekly events and menu items</p>
            </motion.div>
          </Link>

          <Link to="/admin/inventory">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-green-500/50 transition-colors"
            >
              <Package className="w-6 h-6 text-green-400 mb-2" />
              <h3 className="text-xl font-bold text-green-400" style={{ fontFamily: '"Fredoka One", cursive' }}>
                Inventory
              </h3>
              <p className="text-gray-400 text-sm mt-1">Track stock and supplies</p>
            </motion.div>
          </Link>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 opacity-50 cursor-not-allowed"
          >
            <ShoppingBag className="w-6 h-6 text-pink-400 mb-2" />
            <h3 className="text-xl font-bold text-pink-400" style={{ fontFamily: '"Fredoka One", cursive' }}>
              Merch Orders
            </h3>
            <p className="text-gray-400 text-sm mt-1">Coming soon</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
