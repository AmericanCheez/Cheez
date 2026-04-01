import { motion } from 'framer-motion'
import { MapPin, Mail, Clock, Phone } from 'lucide-react'

export default function LocationFooter() {
  return (
    <footer className="py-12 md:py-20 px-4 bg-gradient-to-b from-[#0a0e27] to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-96 h-96 bg-red-500 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Location & Hours */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5 md:space-y-6"
          >
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4 md:mb-6"
              style={{ fontFamily: '"Righteous", cursive' }}
            >
              FIND US
            </h3>

            <div className="flex items-start gap-3 md:gap-4 text-orange-200">
              <MapPin className="w-5 md:w-6 h-5 md:h-6 text-red-500 flex-shrink-0 mt-1" />
              <div>
                <p className="text-lg md:text-xl font-bold text-yellow-400 mb-1">American Cheez</p>
                <p className="text-base md:text-lg">South Slope, Brooklyn</p>
                <p className="text-base md:text-lg">Park Slope Area, NYC</p>
              </div>
            </div>

            <div className="flex items-start gap-3 md:gap-4 text-orange-200">
              <Clock className="w-5 md:w-6 h-5 md:h-6 text-orange-500 flex-shrink-0 mt-1" />
              <div>
                <p className="text-lg md:text-xl font-bold text-yellow-400 mb-2">Hours</p>
                <p className="text-base md:text-lg">Kitchen:</p>
                <p>Mon-Wed: 5PM - 10:45PM</p>
                <p>Thurs-Sun: 3PM - 11:45PM</p>
              </div>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5 md:space-y-6"
          >
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 mb-4 md:mb-6"
              style={{ fontFamily: '"Righteous", cursive' }}
            >
              CONTACT
            </h3>

            <div className="flex items-start gap-3 md:gap-4 text-orange-200">
              <Mail className="w-5 md:w-6 h-5 md:h-6 text-yellow-500 flex-shrink-0 mt-1" />
              <div>
                <p className="text-lg md:text-xl font-bold text-yellow-400 mb-1">Email</p>
                <a
                  href="mailto:brad@americancheez.com"
                  className="text-base md:text-lg hover:text-red-400 transition-colors underline"
                >
                  brad@americancheez.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 md:gap-4 text-orange-200">
              <Phone className="w-5 md:w-6 h-5 md:h-6 text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <p className="text-lg md:text-xl font-bold text-yellow-400 mb-1">Phone</p>
                <p className="text-base md:text-lg">Call the bar for reservations & info</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-t-2 border-orange-500/30 my-8 md:my-12" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 md:space-y-6"
        >
          <motion.p
            animate={{
              textShadow: [
                '0 0 10px rgba(255, 68, 68, 0.5)',
                '0 0 20px rgba(255, 140, 66, 0.8)',
                '0 0 10px rgba(255, 68, 68, 0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400"
            style={{ fontFamily: '"Fredoka One", cursive' }}
          >
            Thanks for stopping by.
          </motion.p>
          <p
            className="text-xl sm:text-2xl md:text-3xl text-orange-200 font-bold"
            style={{ fontFamily: '"Righteous", cursive' }}
          >
            Now get the f*ck out and come back tomorrow.
          </p>

          <div className="pt-6 md:pt-8 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} American Cheez Brooklyn. All rights reserved.</p>
            <p className="mt-2">A dive bar with attitude since... well, ask Brad.</p>
          </div>

          <div className="flex justify-center gap-4 md:gap-6 pt-4 md:pt-6">
            {[
              { emoji: '\uD83C\uDF55', from: 'from-red-600', to: 'to-orange-600' },
              { emoji: '\uD83C\uDFAE', from: 'from-orange-600', to: 'to-yellow-600' },
              { emoji: '\uD83C\uDF7A', from: 'from-yellow-600', to: 'to-red-600' },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.2, rotate: i % 2 === 0 ? 5 : -5 }}
                whileTap={{ scale: 0.9 }}
                className={`w-10 md:w-12 h-10 md:h-12 bg-gradient-to-br ${item.from} ${item.to} rounded-full flex items-center justify-center cursor-pointer shadow-lg`}
              >
                <span className="text-xl md:text-2xl">{item.emoji}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
