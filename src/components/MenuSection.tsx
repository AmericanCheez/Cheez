import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Pizza, Clock, Loader2, Utensils } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { MenuItem, GroupedMenuItems } from '@/types/database'

const CATEGORY_COLORS: Record<string, string> = {
  pizza: 'from-red-500 to-orange-500',
  specialty: 'from-orange-500 to-yellow-500',
  garlic_knots: 'from-yellow-500 to-green-500',
  toppings: 'from-blue-500 to-purple-500',
}

const CATEGORY_TITLES: Record<string, string> = {
  pizza: 'CHEEZ PIZZA',
  specialty: 'SPECIALTY PIES',
  garlic_knots: 'GARLIC KNOTS',
  toppings: 'TOPPINGS',
}

function MenuCategory({ category, items }: { category: string; items: MenuItem[] }) {
  if (items.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-8 md:mb-12"
    >
      <h3
        className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r ${
          CATEGORY_COLORS[category] || 'from-gray-500 to-gray-600'
        }`}
        style={{ fontFamily: '"Righteous", cursive' }}
      >
        {CATEGORY_TITLES[category] || category.toUpperCase()}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-3 md:p-4 border border-orange-500/30 hover:border-orange-500 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1 min-w-0">
                <h4
                  className="text-lg md:text-xl font-bold text-yellow-400 mb-1 truncate"
                  style={{ fontFamily: '"Fredoka", cursive' }}
                >
                  {item.name}
                </h4>
                {item.description && (
                  <p className="text-gray-400 text-xs md:text-sm line-clamp-2">{item.description}</p>
                )}
              </div>
              <span
                className="text-xl md:text-2xl font-bold text-red-400 ml-3 flex-shrink-0"
                style={{ fontFamily: '"Fredoka One", cursive' }}
              >
                ${parseFloat(String(item.price)).toFixed(2)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default function MenuSection() {
  const [menuItems, setMenuItems] = useState<GroupedMenuItems>({
    pizza: [],
    specialty: [],
    garlic_knots: [],
    toppings: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMenuItems() {
      if (!supabase) {
        setLoading(false)
        return
      }
      try {
        const { data, error } = await supabase
          .from('menu_items')
          .select('*')
          .order('created_at', { ascending: true })
        if (error) throw error

        const grouped: GroupedMenuItems = {
          pizza: data?.filter((item: MenuItem) => item.category === 'pizza') || [],
          specialty: data?.filter((item: MenuItem) => item.category === 'specialty') || [],
          garlic_knots: data?.filter((item: MenuItem) => item.category === 'garlic_knots') || [],
          toppings: data?.filter((item: MenuItem) => item.category === 'toppings') || [],
        }
        setMenuItems(grouped)
      } catch (error) {
        console.error('Error fetching menu items:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchMenuItems()
  }, [])

  const isEmpty = Object.values(menuItems).every((arr) => arr.length === 0)

  return (
    <section className="py-12 md:py-20 px-4 bg-gradient-to-b from-[#1a1e37] to-[#0a0e27] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Pizza className="w-12 md:w-16 h-12 md:h-16 text-orange-500" />
          </motion.div>
          <h2
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 mb-4"
            style={{
              fontFamily: '"Righteous", cursive',
              textShadow: '0 0 30px rgba(255, 140, 66, 0.5)',
            }}
          >
            THE MENU
          </h2>
          <p className="text-lg md:text-2xl text-orange-200 mb-6" style={{ fontFamily: '"Fredoka", cursive' }}>
            Brooklyn's finest pizza & more
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block bg-gradient-to-r from-red-600 to-orange-600 rounded-full px-4 md:px-6 py-2 md:py-3 shadow-lg"
          >
            <div className="flex items-center gap-2 text-white text-sm md:text-base font-bold">
              <Clock className="w-4 md:w-5 h-4 md:h-5" />
              <span className="hidden sm:inline">Kitchen Hours: Mon-Wed 5PM-10:45PM | Thurs-Sun 3PM-11:45PM</span>
              <span className="sm:hidden">Mon-Wed 5-10:45PM | Thu-Sun 3-11:45PM</span>
            </div>
          </motion.div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
          </div>
        ) : (
          <>
            <MenuCategory category="pizza" items={menuItems.pizza} />
            <MenuCategory category="specialty" items={menuItems.specialty} />
            <MenuCategory category="garlic_knots" items={menuItems.garlic_knots} />
            <MenuCategory category="toppings" items={menuItems.toppings} />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-8 md:mt-12 text-center bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl md:rounded-2xl p-6 md:p-8 border-2 border-blue-500/30"
            >
              <Utensils className="w-10 md:w-12 h-10 md:h-12 mx-auto text-blue-400 mb-4" />
              <h3
                className="text-2xl md:text-3xl font-bold text-blue-400 mb-3"
                style={{ fontFamily: '"Righteous", cursive' }}
              >
                DRINKS MENU
              </h3>
              <p className="text-lg md:text-xl text-gray-300">
                Full bar available! Check our drink specials at the bar.
              </p>
            </motion.div>

            {isEmpty && !loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 md:py-20">
                <Pizza className="w-16 md:w-20 h-16 md:h-20 mx-auto text-gray-600 mb-4" />
                <p className="text-xl md:text-2xl text-gray-400" style={{ fontFamily: '"Fredoka", cursive' }}>
                  Menu coming soon! Check back or call for details.
                </p>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
