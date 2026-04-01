import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import TapNavigation from './TapNavigation'

export default function HeroSection() {
  const scrollToContent = () => {
    document.getElementById('merch-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#0a0e27]">
      <div className="relative z-50 w-full">
        <TapNavigation />
      </div>

      <div className="flex-1 flex items-center justify-center relative">
        {/* Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#0a0e27]/95 z-10" />
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
            src="https://images.unsplash.com/photo-1580271192258-df303f4c21fb"
            alt="Bar atmosphere"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <img
            src="https://images.unsplash.com/photo-1588534428516-4cde209fa16d"
            alt="Neon lights"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen"
          />
        </div>

        {/* Decorative - hidden on mobile for performance */}
        <div className="absolute inset-0 z-10 pointer-events-none hidden md:block">
          <motion.div
            initial={{ rotate: -5, x: -50, y: -50 }}
            animate={{ rotate: 5, x: -30, y: -30 }}
            transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
            className="absolute top-10 left-10 opacity-30"
          >
            <img
              src="https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/16c3e7d1b0e4c649714e66cc6b026c3c.webp"
              alt="American Cheez License"
              className="w-48 rounded-lg shadow-2xl"
            />
          </motion.div>
          <motion.div
            initial={{ rotate: 5, x: 50, y: 50 }}
            animate={{ rotate: -5, x: 30, y: 30 }}
            transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse' }}
            className="absolute bottom-20 right-10 opacity-20"
          >
            <img
              src="https://images.unsplash.com/photo-1699051613245-9093367de5ae"
              alt="Cassette tape"
              className="w-32 rounded-lg"
            />
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="relative z-20 text-center px-4 max-w-6xl mx-auto py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6 md:mb-8"
          >
            <h1
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-wider"
              style={{ fontFamily: '"Righteous", cursive' }}
            >
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 drop-shadow-md">
                WELCOME TO
              </span>
              <span
                className="block text-5xl sm:text-6xl md:text-8xl lg:text-9xl mt-2 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400"
                style={{
                  textShadow: '0 0 10px rgba(255, 68, 68, 0.4), 0 0 20px rgba(255, 140, 66, 0.2)',
                  filter: 'drop-shadow(0 0 2px rgba(255, 68, 68, 0.5))',
                }}
              >
                AMERICAN CHEEZ
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="text-lg sm:text-2xl md:text-4xl font-bold text-cyan-400 mt-4 mb-2"
              style={{
                fontFamily: '"Fredoka One", cursive',
                textShadow: '0 0 5px rgba(34, 211, 238, 0.4)',
              }}
            >
              WHERE THE GOOD TIMES ARE ALWAYS ON TAP
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-4 md:mb-6"
          >
            <p
              className="text-lg sm:text-xl md:text-3xl text-yellow-300 font-semibold italic tracking-wide"
              style={{
                fontFamily: '"Fredoka", cursive',
                textShadow: '0 0 5px rgba(253, 224, 71, 0.3)',
              }}
            >
              Brooklyn, Park Slope
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mb-6 md:mb-8"
          >
            <p className="text-base sm:text-lg md:text-xl text-orange-100 max-w-2xl mx-auto leading-relaxed drop-shadow-md bg-black/30 p-3 md:p-4 rounded-xl backdrop-blur-sm border border-white/5">
              Your neighborhood dive bar with a retro gaming alcove,
              <span className="text-red-400 font-bold"> maximalist memorabilia</span>, and the best damn
              pizza in South Slope.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <button
              onClick={scrollToContent}
              className="group relative px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-red-600 to-orange-500 text-white text-lg md:text-xl font-bold rounded-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 shadow-xl border border-red-400/50 active:scale-95"
              style={{ fontFamily: '"Righteous", cursive' }}
            >
              <span className="relative z-10">EXPLORE THE CHAOS</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
            className="mt-6 md:mt-8"
          >
            <ArrowDown className="w-8 h-8 mx-auto text-yellow-400 drop-shadow-md" />
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
      </div>
    </section>
  )
}
