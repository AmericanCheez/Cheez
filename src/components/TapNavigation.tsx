import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useIsMobile } from '@/hooks/use-mobile'

interface Tap {
  id: string
  label: string
  target: string
}

interface TapGroup {
  id: string
  name: string
  theme: string
  handleColor: string
  textColor: string
  taps: Tap[]
}

const tapGroups: TapGroup[] = [
  {
    id: 'brewery-1',
    name: 'Brooklyn Warm',
    theme: 'from-orange-500 to-red-600',
    handleColor: 'bg-gradient-to-b from-orange-400 to-red-600',
    textColor: 'text-orange-100',
    taps: [
      { id: 'menu', label: 'Menu & Pizza', target: 'menu-section' },
      { id: 'drinks', label: 'Drinks', target: 'gallery-section' },
    ],
  },
  {
    id: 'brewery-2',
    name: 'Cool Tone Brewing',
    theme: 'from-blue-500 to-purple-600',
    handleColor: 'bg-gradient-to-b from-blue-400 to-purple-600',
    textColor: 'text-blue-100',
    taps: [
      { id: 'tees', label: 'Tees by Cheez', target: 'merch-section' },
      { id: 'merch', label: 'Merch', target: 'merch-section' },
    ],
  },
  {
    id: 'brewery-3',
    name: 'Vibrant Chaos',
    theme: 'from-pink-500 to-yellow-500',
    handleColor: 'bg-gradient-to-b from-pink-400 to-yellow-500',
    textColor: 'text-pink-100',
    taps: [
      { id: 'events', label: 'Events & Karaoke', target: 'events-section' },
      { id: 'games', label: 'Retro Games', target: 'gallery-section' },
    ],
  },
  {
    id: 'brewery-4',
    name: 'Classic Standard',
    theme: 'from-red-600 to-red-800',
    handleColor: 'bg-gradient-to-b from-white to-gray-300 border-2 border-red-600',
    textColor: 'text-red-600',
    taps: [{ id: 'contact', label: 'Contact & Location', target: 'contact-section' }],
  },
]

export default function TapNavigation() {
  const [activeTap, setActiveTap] = useState<string | null>(null)
  const [pulledTap, setPulledTap] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isMobile = useIsMobile()

  const handleTapClick = (tapId: string, targetId: string) => {
    setPulledTap(tapId)
    setActiveTap(tapId)
    setMobileMenuOpen(false)

    setTimeout(() => {
      setPulledTap(null)
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
    }, 400)
  }

  // Mobile: hamburger menu with neon style
  if (isMobile) {
    return (
      <div className="w-full bg-[#111] border-b-4 border-[#333] py-3 px-4 shadow-2xl z-50 relative">
        <div className="flex items-center justify-between">
          <h2
            className="text-xl text-yellow-500 font-bold tracking-widest uppercase"
            style={{ fontFamily: '"Righteous", cursive', textShadow: '0 0 10px rgba(234, 179, 8, 0.5)' }}
          >
            American Cheez
          </h2>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-yellow-500 p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 space-y-2"
          >
            {tapGroups.map((group) => (
              <div key={group.id} className="space-y-1">
                <div
                  className={`text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${group.theme} bg-clip-text text-transparent`}
                  style={{ fontFamily: '"Fredoka One", cursive' }}
                >
                  {group.name}
                </div>
                {group.taps.map((tap) => (
                  <button
                    key={tap.id}
                    onClick={() => handleTapClick(tap.id, tap.target)}
                    className={`block w-full text-left px-4 py-3 rounded-lg text-white font-medium transition-all ${
                      activeTap === tap.id
                        ? 'bg-gradient-to-r from-red-600/40 to-orange-600/40 border border-orange-500/50'
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                    style={{ fontFamily: '"Fredoka", cursive' }}
                  >
                    {tap.label}
                  </button>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    )
  }

  // Desktop: tap handles
  return (
    <div className="w-full bg-[#111] border-b-8 border-[#333] py-4 px-2 md:px-8 shadow-2xl z-50 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h2
            className="text-2xl md:text-4xl text-yellow-500 font-bold tracking-widest uppercase"
            style={{ fontFamily: '"Righteous", cursive', textShadow: '0 0 10px rgba(234, 179, 8, 0.5)' }}
          >
            American Cheez Drafts
          </h2>
          <div className="h-1 w-32 bg-yellow-500 mx-auto mt-2 rounded-full opacity-50" />
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 lg:gap-12">
          {tapGroups.map((group) => (
            <div
              key={group.id}
              className="flex flex-col items-center p-2 rounded-xl bg-black/40 border border-white/10 backdrop-blur-sm"
            >
              <div
                className={`text-xs md:text-sm font-bold mb-4 uppercase tracking-wider bg-gradient-to-r ${group.theme} bg-clip-text text-transparent`}
                style={{ fontFamily: '"Fredoka One", cursive' }}
              >
                {group.name}
              </div>

              <div className="flex gap-4 md:gap-6">
                {group.taps.map((tap) => {
                  const isPulled = pulledTap === tap.id
                  const isActive = activeTap === tap.id

                  return (
                    <div key={tap.id} className="flex flex-col items-center relative group">
                      <motion.div
                        className="relative cursor-pointer flex flex-col items-center"
                        onClick={() => handleTapClick(tap.id, tap.target)}
                        animate={isPulled ? { y: 30, rotateX: 20 } : { y: 0, rotateX: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        whileHover={{ y: -5 }}
                      >
                        <div
                          className={`w-8 h-24 md:w-10 md:h-32 rounded-t-lg rounded-b-sm shadow-[inset_-2px_-2px_10px_rgba(0,0,0,0.5)] flex items-center justify-center ${group.handleColor} relative overflow-hidden`}
                        >
                          <div
                            className={`transform -rotate-90 whitespace-nowrap font-bold text-xs md:text-sm ${group.textColor}`}
                            style={{ fontFamily: '"Fredoka", cursive' }}
                          >
                            {tap.label}
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent w-1/3" />
                        </div>
                        <div className="w-12 h-6 md:w-14 md:h-8 bg-gradient-to-b from-gray-400 to-gray-600 rounded-sm mt-1 border border-gray-700 relative z-10">
                          <div className="absolute inset-x-0 top-1 h-1 bg-gray-300 opacity-50" />
                        </div>
                      </motion.div>
                      <div className="w-4 h-6 md:w-5 md:h-8 bg-gradient-to-b from-gray-700 to-gray-900 rounded-b-md mx-auto relative z-0 -mt-2" />
                      {isActive && (
                        <motion.div
                          layoutId="activeGlow"
                          className={`absolute -bottom-8 w-16 h-4 bg-gradient-to-r ${group.theme} blur-xl rounded-full opacity-60`}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="w-full h-8 bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-t-xl mt-4 border-t-2 border-zinc-700 shadow-2xl flex items-end px-4">
          <div className="w-full h-2 bg-black/50 rounded-full mb-1" />
        </div>
      </div>
    </div>
  )
}
