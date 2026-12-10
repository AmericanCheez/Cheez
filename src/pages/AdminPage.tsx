import { useState, useEffect, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Plus, Trash2, Save, Calendar, Pizza, ShoppingBag, Loader2, ArrowLeft, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/components/ui/use-toast'
import { supabase } from '@/lib/supabase'
import type { Event, MenuItem } from '@/types/database'
import { Link } from 'react-router-dom'

export default function AdminPage() {
  const { toast } = useToast()
  const [events, setEvents] = useState<Event[]>([])
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)

  // New event form
  const [newEvent, setNewEvent] = useState({ event_name: '', day_of_week: 'Monday', time: '' })
  // New menu item form
  const [newMenuItem, setNewMenuItem] = useState({
    name: '',
    category: 'pizza' as MenuItem['category'],
    description: '',
    price: '',
    price_large: '',
  })

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    if (!supabase) {
      toast({ title: 'Supabase not configured', description: 'Check your .env file', variant: 'destructive' })
      setLoading(false)
      return
    }

    try {
      const [eventsRes, menuRes] = await Promise.all([
        supabase.from('events').select('*').order('created_at', { ascending: true }),
        supabase.from('menu_items').select('*').order('created_at', { ascending: true }),
      ])

      if (eventsRes.data) setEvents(eventsRes.data)
      if (menuRes.data) setMenuItems(menuRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  async function addEvent(e: FormEvent) {
    e.preventDefault()
    if (!supabase) return

    const { data, error } = await supabase.from('events').insert([newEvent]).select()
    if (error) {
      toast({ title: 'Error adding event', description: error.message, variant: 'destructive' })
      return
    }
    if (data) {
      setEvents([...events, ...data])
      setNewEvent({ event_name: '', day_of_week: 'Monday', time: '' })
      toast({ title: 'Event added!' })
    }
  }

  async function deleteEvent(id: string) {
    if (!supabase) return
    const { error } = await supabase.from('events').delete().eq('id', id)
    if (error) {
      toast({ title: 'Error deleting event', description: error.message, variant: 'destructive' })
      return
    }
    setEvents(events.filter((e) => e.id !== id))
    toast({ title: 'Event deleted' })
  }

  async function addMenuItem(e: FormEvent) {
    e.preventDefault()
    if (!supabase) return

    const { data, error } = await supabase
      .from('menu_items')
      .insert([
        {
          name: newMenuItem.name,
          category: newMenuItem.category,
          description: newMenuItem.description || null,
          price: parseFloat(newMenuItem.price),
          price_large: newMenuItem.price_large ? parseFloat(newMenuItem.price_large) : null,
        },
      ])
      .select()
    if (error) {
      toast({ title: 'Error adding menu item', description: error.message, variant: 'destructive' })
      return
    }
    if (data) {
      setMenuItems([...menuItems, ...data])
      setNewMenuItem({ name: '', category: 'pizza', description: '', price: '', price_large: '' })
      toast({ title: 'Menu item added!' })
    }
  }

  async function deleteMenuItem(id: string) {
    if (!supabase) return
    const { error } = await supabase.from('menu_items').delete().eq('id', id)
    if (error) {
      toast({ title: 'Error deleting item', description: error.message, variant: 'destructive' })
      return
    }
    setMenuItems(menuItems.filter((item) => item.id !== id))
    toast({ title: 'Menu item deleted' })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
      </div>
    )
  }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const categories: MenuItem['category'][] = ['pizza', 'specialty', 'garlic_knots', 'toppings']

  return (
    <div className="min-h-screen bg-[#0a0e27] text-white">
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/">
            <Button variant="ghost" className="text-orange-400 hover:text-orange-300">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Site
            </Button>
          </Link>
          <div className="flex-1">
            <h1
              className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500"
              style={{ fontFamily: '"Righteous", cursive' }}
            >
              BRAD'S CONTROL ROOM
            </h1>
            <p className="text-orange-200 mt-1" style={{ fontFamily: '"Fredoka", cursive' }}>
              Manage your bar, your way
            </p>
          </div>
          <Link to="/admin/inventory">
            <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
              <Package className="w-4 h-4 mr-2" />
              Inventory
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="events" className="w-full">
          <TabsList className="w-full bg-gray-800/50 border border-gray-700 p-1 rounded-xl mb-8">
            <TabsTrigger
              value="events"
              className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-orange-600 data-[state=active]:text-white rounded-lg py-3 text-gray-400"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Events ({events.length})
            </TabsTrigger>
            <TabsTrigger
              value="menu"
              className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-yellow-600 data-[state=active]:text-white rounded-lg py-3 text-gray-400"
            >
              <Pizza className="w-4 h-4 mr-2" />
              Menu ({menuItems.length})
            </TabsTrigger>
            <TabsTrigger
              value="merch"
              className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-600 data-[state=active]:to-pink-600 data-[state=active]:text-white rounded-lg py-3 text-gray-400"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Merch
            </TabsTrigger>
          </TabsList>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <form
              onSubmit={addEvent}
              className="bg-gray-800/50 rounded-xl p-4 md:p-6 border border-gray-700 space-y-4"
            >
              <h3 className="text-xl font-bold text-yellow-400" style={{ fontFamily: '"Fredoka One", cursive' }}>
                Add New Event
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label className="text-orange-200">Event Name</Label>
                  <input
                    required
                    value={newEvent.event_name}
                    onChange={(e) => setNewEvent({ ...newEvent, event_name: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-orange-500 focus:outline-none mt-1"
                    placeholder="Karaoke Night"
                  />
                </div>
                <div>
                  <Label className="text-orange-200">Day</Label>
                  <select
                    value={newEvent.day_of_week}
                    onChange={(e) => setNewEvent({ ...newEvent, day_of_week: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-orange-500 focus:outline-none mt-1"
                  >
                    {days.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label className="text-orange-200">Time</Label>
                  <input
                    required
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-orange-500 focus:outline-none mt-1"
                    placeholder="8PM - 11PM"
                  />
                </div>
              </div>
              <Button
                type="submit"
                className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </Button>
            </form>

            <div className="space-y-3">
              {events.map((event) => (
                <motion.div
                  key={event.id}
                  layout
                  className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 flex items-center justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold mr-3">
                      {event.day_of_week}
                    </span>
                    <span className="text-yellow-400 font-bold" style={{ fontFamily: '"Fredoka", cursive' }}>
                      {event.event_name}
                    </span>
                    <span className="text-gray-400 ml-3">{event.time}</span>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => deleteEvent(event.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20 flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </motion.div>
              ))}
              {events.length === 0 && (
                <p className="text-center text-gray-500 py-8">No events yet. Add one above!</p>
              )}
            </div>
          </TabsContent>

          {/* Menu Tab */}
          <TabsContent value="menu" className="space-y-6">
            <form
              onSubmit={addMenuItem}
              className="bg-gray-800/50 rounded-xl p-4 md:p-6 border border-gray-700 space-y-4"
            >
              <h3 className="text-xl font-bold text-yellow-400" style={{ fontFamily: '"Fredoka One", cursive' }}>
                Add Menu Item
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-orange-200">Item Name</Label>
                  <input
                    required
                    value={newMenuItem.name}
                    onChange={(e) => setNewMenuItem({ ...newMenuItem, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-orange-500 focus:outline-none mt-1"
                    placeholder="Margherita"
                  />
                </div>
                <div>
                  <Label className="text-orange-200">Category</Label>
                  <select
                    value={newMenuItem.category}
                    onChange={(e) =>
                      setNewMenuItem({ ...newMenuItem, category: e.target.value as MenuItem['category'] })
                    }
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-orange-500 focus:outline-none mt-1"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c.replace('_', ' ').toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label className="text-orange-200">Description</Label>
                  <input
                    value={newMenuItem.description}
                    onChange={(e) => setNewMenuItem({ ...newMenuItem, description: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-orange-500 focus:outline-none mt-1"
                    placeholder="Fresh mozzarella, basil..."
                  />
                </div>
                <div>
                  <Label className="text-orange-200">Price (or small price)</Label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    min="0"
                    value={newMenuItem.price}
                    onChange={(e) => setNewMenuItem({ ...newMenuItem, price: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-orange-500 focus:outline-none mt-1"
                    placeholder="6"
                  />
                </div>
                <div>
                  <Label className="text-orange-200">Large price (leave blank if one size)</Label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={newMenuItem.price_large}
                    onChange={(e) => setNewMenuItem({ ...newMenuItem, price_large: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-orange-500 focus:outline-none mt-1"
                    placeholder="10"
                  />
                </div>
              </div>
              <Button
                type="submit"
                className="bg-gradient-to-r from-orange-600 to-yellow-500 hover:from-orange-700 hover:to-yellow-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </form>

            {categories.map((cat) => {
              const items = menuItems.filter((item) => item.category === cat)
              if (items.length === 0) return null
              return (
                <div key={cat} className="space-y-2">
                  <h4
                    className="text-lg font-bold text-orange-400 uppercase"
                    style={{ fontFamily: '"Fredoka One", cursive' }}
                  >
                    {cat.replace('_', ' ')} ({items.length})
                  </h4>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      className="bg-gray-800/50 rounded-lg p-3 border border-gray-700 flex items-center justify-between gap-3"
                    >
                      <div className="flex-1 min-w-0">
                        <span className="text-yellow-400 font-bold">{item.name}</span>
                        {item.description && <span className="text-gray-400 text-sm ml-2">- {item.description}</span>}
                      </div>
                      <span className="text-red-400 font-bold">
                        ${parseFloat(String(item.price)).toFixed(2)}
                        {item.price_large != null && ` / $${parseFloat(String(item.price_large)).toFixed(2)}`}
                      </span>
                      <Button
                        variant="ghost"
                        onClick={() => deleteMenuItem(item.id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-900/20 flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              )
            })}
          </TabsContent>

          {/* Merch Tab */}
          <TabsContent value="merch">
            <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 border border-gray-700 text-center">
              <ShoppingBag className="w-16 h-16 mx-auto text-gray-600 mb-4" />
              <h3 className="text-2xl font-bold text-yellow-400 mb-2" style={{ fontFamily: '"Fredoka One", cursive' }}>
                Merch Management Coming Soon
              </h3>
              <p className="text-gray-400">
                Orders currently arrive via email. We're building a full merch management system with inventory
                tracking, sizes, and order history.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
