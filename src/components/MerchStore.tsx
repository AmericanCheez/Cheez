import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { sendMerchOrder } from '@/lib/emailjs'
import type { OrderForm } from '@/types/database'

interface Shirt {
  id: number
  title: string
  subtitle: string
  image: string
  price: number
}

const shirts: Shirt[] = [
  {
    id: 1,
    title: 'Park Slope Kids',
    subtitle: 'A lovely place to raise your shitty kids',
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/636d88f1f5c4ba167d213acff84e7cc0.jpg',
    price: 25,
  },
  {
    id: 2,
    title: 'American Cheez Cassette',
    subtitle: 'Retro vibes only',
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/b4bcf3fb8feb276ec228e12efe818756.jpg',
    price: 25,
  },
  {
    id: 3,
    title: 'Drinking Problem Warning',
    subtitle: 'My drinking may become your problem',
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/84bc04e4ec8ff7d3120e9c689e196831.jpg',
    price: 25,
  },
  {
    id: 4,
    title: "I'm With Awesome",
    subtitle: 'Self-explanatory',
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/4e971528af736af8e6072c2f67e40335.jpg',
    price: 25,
  },
  {
    id: 5,
    title: 'Not Going Out',
    subtitle: "I'm not going out last night",
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/ab323b7b44dc88721d12c94b2cca55ca.jpg',
    price: 25,
  },
  {
    id: 6,
    title: 'Fisting Wisdom',
    subtitle: 'Fisting rarely solves anything',
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/a4b282c6e44585e60ba054e403686854.jpg',
    price: 25,
  },
  {
    id: 7,
    title: 'CHEEZ Brooklyn Stripes',
    subtitle: 'Classic retro design',
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/d2700cf14af96b3b5105e1d8a93bef1f.jpg',
    price: 25,
  },
  {
    id: 8,
    title: 'Cassette Tape Design',
    subtitle: 'American Cheez vintage',
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/85e494f6159ff70a38aad6c5772ca2bf.jpg',
    price: 25,
  },
  {
    id: 9,
    title: 'Heraldic Shield',
    subtitle: 'American Cheez crest',
    image: 'https://horizons-cdn.hostinger.com/ec2bdac9-9070-4464-bb55-dd88c6820bbe/819e3123d7a32c69b609e548831f7795.jpg',
    price: 25,
  },
]

export default function MerchStore() {
  const [selectedShirt, setSelectedShirt] = useState<Shirt | null>(null)
  const [orderForm, setOrderForm] = useState<OrderForm>({
    name: '',
    email: '',
    size: 'M',
    quantity: 1,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleOrderSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!selectedShirt) return
    setIsSubmitting(true)

    const result = await sendMerchOrder({
      ...orderForm,
      shirtDesign: selectedShirt.title,
    })

    if (result.success) {
      toast({
        title: 'Order Submitted!',
        description: `Thanks ${orderForm.name}! Brad will contact you soon about your ${selectedShirt.title} tee.`,
      })
      setSelectedShirt(null)
      setOrderForm({ name: '', email: '', size: 'M', quantity: 1 })
    } else {
      toast({
        title: 'Oops! Something went wrong',
        description: 'Please email brad@americancheez.com directly with your order.',
        variant: 'destructive',
      })
    }

    setIsSubmitting(false)
  }

  return (
    <section
      id="merch-section"
      className="py-12 md:py-20 px-4 bg-gradient-to-b from-[#0a0e27] to-[#1a1e37] relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #ff4444 0, #ff4444 1px, transparent 0, transparent 50%)',
            backgroundSize: '10px 10px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 mb-4"
            style={{
              fontFamily: '"Righteous", cursive',
              textShadow: '0 0 30px rgba(255, 68, 68, 0.5)',
            }}
          >
            TEES BY CHEEZ
          </h2>
          <p className="text-lg md:text-2xl text-orange-200" style={{ fontFamily: '"Fredoka", cursive' }}>
            Wear your rebellion. All tees $25.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {shirts.map((shirt, index) => (
            <motion.div
              key={shirt.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border-2 border-red-500/30 hover:border-orange-500 transition-all duration-300"
            >
              <div className="aspect-square overflow-hidden bg-gray-700">
                <img
                  src={shirt.image}
                  alt={shirt.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-3 md:p-6">
                <h3
                  className="text-base md:text-2xl font-bold text-yellow-400 mb-1 md:mb-2 line-clamp-1"
                  style={{ fontFamily: '"Righteous", cursive' }}
                >
                  {shirt.title}
                </h3>
                <p className="text-gray-300 text-xs md:text-base mb-2 md:mb-4 min-h-[32px] md:min-h-[48px] line-clamp-2">
                  {shirt.subtitle}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-xl md:text-3xl font-bold text-red-400"
                    style={{ fontFamily: '"Fredoka One", cursive' }}
                  >
                    ${shirt.price}
                  </span>
                  <Button
                    onClick={() => setSelectedShirt(shirt)}
                    className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-bold px-3 md:px-6 py-2 md:py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all text-xs md:text-sm"
                  >
                    <ShoppingCart className="w-4 h-4 mr-1 md:mr-2" />
                    <span className="hidden sm:inline">Add to Cart</span>
                    <span className="sm:hidden">Buy</span>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedShirt} onOpenChange={() => setSelectedShirt(null)}>
        <DialogContent className="bg-gray-900 border-2 border-red-500 text-white max-w-[90vw] sm:max-w-md">
          <DialogHeader>
            <DialogTitle
              className="text-xl md:text-2xl font-bold text-yellow-400"
              style={{ fontFamily: '"Righteous", cursive' }}
            >
              Order: {selectedShirt?.title}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleOrderSubmit} className="space-y-4 mt-4">
            <div>
              <Label htmlFor="name" className="text-orange-200">
                Your Name
              </Label>
              <input
                id="name"
                type="text"
                required
                value={orderForm.name}
                onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-red-500 focus:outline-none"
                placeholder="John Doe"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-orange-200">
                Email
              </Label>
              <input
                id="email"
                type="email"
                required
                value={orderForm.email}
                onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-red-500 focus:outline-none"
                placeholder="john@example.com"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="size" className="text-orange-200">
                  Size
                </Label>
                <select
                  id="size"
                  value={orderForm.size}
                  onChange={(e) => setOrderForm({ ...orderForm, size: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-red-500 focus:outline-none"
                >
                  <option value="S">Small</option>
                  <option value="M">Medium</option>
                  <option value="L">Large</option>
                  <option value="XL">X-Large</option>
                </select>
              </div>
              <div>
                <Label htmlFor="quantity" className="text-orange-200">
                  Quantity
                </Label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  max="10"
                  value={orderForm.quantity}
                  onChange={(e) => setOrderForm({ ...orderForm, quantity: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>
            <div className="pt-4 border-t border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg text-gray-300">Total:</span>
                <span className="text-2xl font-bold text-red-400" style={{ fontFamily: '"Fredoka One", cursive' }}>
                  ${(orderForm.quantity * 25).toFixed(2)}
                </span>
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-bold py-3 rounded-lg"
              >
                {isSubmitting ? 'Sending Order...' : 'Submit Order'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
