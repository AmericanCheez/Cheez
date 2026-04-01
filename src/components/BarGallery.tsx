import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

interface GalleryImage {
  url: string
  caption: string
  alt: string
}

const galleryImages: GalleryImage[] = [
  {
    url: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/0d704a6f029cb4a803676c7a9179b659.jpg',
    caption: 'The legendary bar - every inch covered in memorabilia',
    alt: 'American Cheez bar interior',
  },
  {
    url: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/20afc6943a9f5c49558f159ca0989a87.jpg',
    caption: 'Ceiling chaos - red lights, disco balls, and decades of memories',
    alt: 'Bar ceiling decorations',
  },
  {
    url: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/f0db1e32b7083e54395af2cb6b9e2271.jpg',
    caption: 'Brad and the monkeys - yes, those are real',
    alt: 'Brad with toy monkeys',
  },
  {
    url: 'https://images.unsplash.com/photo-1562259934-6e09f6a89a98',
    caption: 'Dive bar vibes with character',
    alt: 'Dive bar atmosphere',
  },
  {
    url: 'https://images.unsplash.com/photo-1595669486534-3e66766a2fb5',
    caption: 'Neon dreams and liquid nightmares',
    alt: 'Neon bar signs',
  },
  {
    url: 'https://images.unsplash.com/photo-1681415722795-b02dc225b3f1',
    caption: 'Where every surface tells a story',
    alt: 'Eclectic bar interior',
  },
  {
    url: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/3f0f91c7caa3d2335442a4aea864ae98.jpg',
    caption: "Brad's kingdom of chaos",
    alt: 'Owner at the bar',
  },
  {
    url: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/ea170eb999e61ee18cf2d60151d0ea0c.jpg',
    caption: 'The menu - pizza perfection',
    alt: 'American Cheez menu',
  },
  {
    url: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/6dee3854d84f1c565367c855bebf0135.jpg',
    caption: 'More menu madness',
    alt: 'Menu closeup',
  },
]

export default function BarGallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  return (
    <section className="py-12 md:py-20 px-4 bg-gradient-to-b from-[#0a0e27] to-[#1a1e37] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 left-20 w-80 h-80 bg-yellow-500 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-red-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mb-4"
            style={{
              fontFamily: '"Righteous", cursive',
              textShadow: '0 0 30px rgba(255, 140, 66, 0.5)',
            }}
          >
            THE DIVE BAR EXPERIENCE
          </h2>
          <p className="text-lg md:text-2xl text-orange-200" style={{ fontFamily: '"Fredoka", cursive' }}>
            Lava lamps, neon signs, vintage toys, disco balls & controlled chaos
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedImage(image)}
              className="relative overflow-hidden rounded-xl md:rounded-2xl cursor-pointer shadow-2xl border-2 border-orange-500/30 hover:border-yellow-500 transition-all duration-300 aspect-square group active:scale-95"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 md:transition-opacity md:duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                  <p className="text-white font-bold text-sm md:text-lg" style={{ fontFamily: '"Fredoka", cursive' }}>
                    {image.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-pointer"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-red-500 transition-colors z-10"
            >
              <X className="w-8 md:w-10 h-8 md:h-10" />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full"
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                className="w-full h-auto rounded-lg shadow-2xl max-h-[80vh] object-contain"
              />
              <p className="text-white text-center mt-4 text-lg md:text-xl" style={{ fontFamily: '"Fredoka", cursive' }}>
                {selectedImage.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
