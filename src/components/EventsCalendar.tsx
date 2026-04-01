import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Event } from '@/types/database'

const DAY_COLORS: Record<string, string> = {
  Monday: 'from-red-500 to-orange-500',
  Tuesday: 'from-orange-500 to-yellow-500',
  Wednesday: 'from-yellow-500 to-green-500',
  Thursday: 'from-green-500 to-blue-500',
  Friday: 'from-blue-500 to-purple-500',
  Saturday: 'from-purple-500 to-pink-500',
  Sunday: 'from-pink-500 to-red-500',
}

export default function EventsCalendar() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchEvents() {
      if (!supabase) {
        setLoading(false)
        return
      }
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*')
          .order('created_at', { ascending: true })
        if (error) throw error
        setEvents(data || [])
      } catch (error) {
        console.error('Error fetching events:', error)
        setEvents([])
      } finally {
        setLoading(false)
      }
    }
    fetchEvents()
  }, [])

  return (
    <section className="py-12 md:py-20 px-4 bg-gradient-to-b from-[#1a1e37] to-[#0a0e27] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-40 h-40 bg-red-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-60 h-60 bg-orange-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 mb-4"
            style={{
              fontFamily: '"Righteous", cursive',
              textShadow: '0 0 30px rgba(255, 140, 66, 0.5)',
            }}
          >
            WHAT'S HAPPENING
          </h2>
          <p className="text-lg md:text-2xl text-orange-200" style={{ fontFamily: '"Fredoka", cursive' }}>
            Weekly events & happenings at American Cheez
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
          </div>
        ) : events.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 md:py-20">
            <Calendar className="w-16 md:w-20 h-16 md:h-20 mx-auto text-gray-600 mb-4" />
            <p className="text-xl md:text-2xl text-gray-400" style={{ fontFamily: '"Fredoka", cursive' }}>
              No events scheduled yet. Check back soon!
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl md:rounded-2xl p-4 md:p-6 border-2 border-transparent hover:border-orange-500 transition-all duration-300 shadow-xl active:scale-[0.98]"
              >
                <div
                  className={`inline-block px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-gradient-to-r ${
                    DAY_COLORS[event.day_of_week] || 'from-gray-500 to-gray-600'
                  } text-white text-sm md:text-base font-bold mb-3 md:mb-4 shadow-lg`}
                >
                  {event.day_of_week}
                </div>
                <h3
                  className="text-xl md:text-3xl font-bold text-yellow-400 mb-2 md:mb-3"
                  style={{ fontFamily: '"Righteous", cursive' }}
                >
                  {event.event_name}
                </h3>
                <div className="flex items-center text-orange-200 text-base md:text-lg">
                  <Clock className="w-4 md:w-5 h-4 md:h-5 mr-2" />
                  <span>{event.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
