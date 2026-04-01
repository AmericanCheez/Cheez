import { useState, useEffect, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Plus,
  Trash2,
  AlertTriangle,
  Package,
  Beer,
  Wine,
  Loader2,
  Search,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { supabase } from '@/lib/supabase'
import type { InventoryItem } from '@/types/database'
import { Link } from 'react-router-dom'

const CATEGORIES = ['beer', 'liquor', 'wine', 'food', 'supplies', 'merch'] as const

const CATEGORY_ICONS: Record<string, typeof Beer> = {
  beer: Beer,
  liquor: Package,
  wine: Wine,
  food: Package,
  supplies: Package,
  merch: Package,
}

const CATEGORY_COLORS: Record<string, string> = {
  beer: 'from-amber-500 to-yellow-600',
  liquor: 'from-purple-500 to-indigo-600',
  wine: 'from-red-500 to-rose-600',
  food: 'from-green-500 to-emerald-600',
  supplies: 'from-blue-500 to-cyan-600',
  merch: 'from-pink-500 to-fuchsia-600',
}

export default function InventoryPage() {
  const { toast } = useToast()
  const [items, setItems] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'beer' as InventoryItem['category'],
    quantity: '',
    unit: 'units',
    par_level: '',
    cost_per_unit: '',
    supplier: '',
    notes: '',
  })

  useEffect(() => {
    fetchInventory()
  }, [])

  async function fetchInventory() {
    if (!supabase) {
      setLoading(false)
      return
    }
    try {
      const { data, error } = await supabase
        .from('inventory')
        .select('*')
        .order('category', { ascending: true })
        .order('name', { ascending: true })
      if (error) throw error
      setItems(data || [])
    } catch (error) {
      console.error('Error fetching inventory:', error)
      // Show empty state for new installs
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  async function addItem(e: FormEvent) {
    e.preventDefault()
    if (!supabase) return

    const { data, error } = await supabase
      .from('inventory')
      .insert([
        {
          name: newItem.name,
          category: newItem.category,
          quantity: parseInt(newItem.quantity),
          unit: newItem.unit,
          par_level: parseInt(newItem.par_level) || 0,
          cost_per_unit: parseFloat(newItem.cost_per_unit) || 0,
          supplier: newItem.supplier || null,
          notes: newItem.notes || null,
        },
      ])
      .select()

    if (error) {
      toast({ title: 'Error adding item', description: error.message, variant: 'destructive' })
      return
    }
    if (data) {
      setItems([...items, ...data])
      setNewItem({ name: '', category: 'beer', quantity: '', unit: 'units', par_level: '', cost_per_unit: '', supplier: '', notes: '' })
      setShowForm(false)
      toast({ title: 'Item added!' })
    }
  }

  async function deleteItem(id: string) {
    if (!supabase) return
    const { error } = await supabase.from('inventory').delete().eq('id', id)
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
      return
    }
    setItems(items.filter((i) => i.id !== id))
    toast({ title: 'Item removed' })
  }

  async function updateQuantity(id: string, newQuantity: number) {
    if (!supabase) return
    const { error } = await supabase
      .from('inventory')
      .update({ quantity: newQuantity, updated_at: new Date().toISOString() })
      .eq('id', id)
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
      return
    }
    setItems(items.map((i) => (i.id === id ? { ...i, quantity: newQuantity } : i)))
  }

  const filteredItems = items
    .filter((i) => filter === 'all' || i.category === filter)
    .filter((i) => !search || i.name.toLowerCase().includes(search.toLowerCase()))

  const lowStockItems = items.filter((i) => i.quantity <= i.par_level && i.par_level > 0)
  const totalValue = items.reduce((sum, i) => sum + i.quantity * i.cost_per_unit, 0)

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0e27] text-white">
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link to="/admin">
            <Button variant="ghost" className="text-orange-400 hover:text-orange-300">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Admin
            </Button>
          </Link>
          <div className="flex-1">
            <h1
              className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400"
              style={{ fontFamily: '"Righteous", cursive' }}
            >
              INVENTORY
            </h1>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </Button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-gray-800/50 rounded-xl p-3 md:p-4 border border-gray-700">
            <p className="text-gray-400 text-xs md:text-sm">Total Items</p>
            <p className="text-2xl md:text-3xl font-bold text-white">{items.length}</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-3 md:p-4 border border-gray-700">
            <p className="text-gray-400 text-xs md:text-sm">Categories</p>
            <p className="text-2xl md:text-3xl font-bold text-white">
              {new Set(items.map((i) => i.category)).size}
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-3 md:p-4 border border-amber-500/30">
            <p className="text-gray-400 text-xs md:text-sm">Low Stock</p>
            <p className="text-2xl md:text-3xl font-bold text-amber-400">{lowStockItems.length}</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-3 md:p-4 border border-green-500/30">
            <p className="text-gray-400 text-xs md:text-sm">Total Value</p>
            <p className="text-2xl md:text-3xl font-bold text-green-400">${totalValue.toFixed(0)}</p>
          </div>
        </div>

        {/* Low Stock Alerts */}
        {lowStockItems.length > 0 && (
          <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h3 className="text-amber-400 font-bold">Low Stock Alert</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {lowStockItems.map((item) => (
                <span key={item.id} className="px-3 py-1 bg-amber-500/20 rounded-full text-amber-200 text-sm">
                  {item.name} ({item.quantity}/{item.par_level} {item.unit})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Add Item Form */}
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={addItem}
            className="bg-gray-800/50 rounded-xl p-4 md:p-6 border border-gray-700 space-y-4 mb-6"
          >
            <h3 className="text-xl font-bold text-green-400" style={{ fontFamily: '"Fredoka One", cursive' }}>
              Add Inventory Item
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-orange-200">Item Name</Label>
                <input
                  required
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-green-500 focus:outline-none mt-1"
                  placeholder="Bud Light"
                />
              </div>
              <div>
                <Label className="text-orange-200">Category</Label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value as InventoryItem['category'] })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-green-500 focus:outline-none mt-1"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c.charAt(0).toUpperCase() + c.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label className="text-orange-200">Quantity</Label>
                <input
                  required
                  type="number"
                  min="0"
                  value={newItem.quantity}
                  onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-green-500 focus:outline-none mt-1"
                  placeholder="24"
                />
              </div>
              <div>
                <Label className="text-orange-200">Unit</Label>
                <input
                  value={newItem.unit}
                  onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-green-500 focus:outline-none mt-1"
                  placeholder="cans, bottles, lbs..."
                />
              </div>
              <div>
                <Label className="text-orange-200">Par Level (reorder at)</Label>
                <input
                  type="number"
                  min="0"
                  value={newItem.par_level}
                  onChange={(e) => setNewItem({ ...newItem, par_level: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-green-500 focus:outline-none mt-1"
                  placeholder="6"
                />
              </div>
              <div>
                <Label className="text-orange-200">Cost Per Unit ($)</Label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={newItem.cost_per_unit}
                  onChange={(e) => setNewItem({ ...newItem, cost_per_unit: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-green-500 focus:outline-none mt-1"
                  placeholder="1.50"
                />
              </div>
              <div>
                <Label className="text-orange-200">Supplier</Label>
                <input
                  value={newItem.supplier}
                  onChange={(e) => setNewItem({ ...newItem, supplier: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-green-500 focus:outline-none mt-1"
                  placeholder="ABC Distributors"
                />
              </div>
              <div className="sm:col-span-2">
                <Label className="text-orange-200">Notes</Label>
                <input
                  value={newItem.notes}
                  onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-green-500 focus:outline-none mt-1"
                  placeholder="Any notes..."
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                type="submit"
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)} className="text-gray-400">
                Cancel
              </Button>
            </div>
          </motion.form>
        )}

        {/* Filter & Search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-white focus:border-green-500 focus:outline-none"
              placeholder="Search inventory..."
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filter === 'all' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors capitalize ${
                  filter === cat ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Inventory List */}
        <div className="space-y-2">
          {filteredItems.map((item) => {
            const isLow = item.quantity <= item.par_level && item.par_level > 0
            const Icon = CATEGORY_ICONS[item.category] || Package

            return (
              <motion.div
                key={item.id}
                layout
                className={`bg-gray-800/50 rounded-xl p-3 md:p-4 border ${
                  isLow ? 'border-amber-500/50' : 'border-gray-700'
                } flex items-center gap-3`}
              >
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${
                    CATEGORY_COLORS[item.category] || 'from-gray-500 to-gray-600'
                  } flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white truncate">{item.name}</span>
                    {isLow && <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />}
                  </div>
                  <div className="text-xs text-gray-500">
                    {item.supplier && <span>{item.supplier} | </span>}
                    <span>${item.cost_per_unit}/unit</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}
                    className="w-8 h-8 rounded-lg bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-white font-bold"
                  >
                    -
                  </button>
                  <span className={`w-12 text-center font-bold ${isLow ? 'text-amber-400' : 'text-white'}`}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-white font-bold"
                  >
                    +
                  </button>
                  <span className="text-xs text-gray-500 w-12">{item.unit}</span>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => deleteItem(item.id)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-900/20 flex-shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </motion.div>
            )
          })}
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto text-gray-600 mb-4" />
              <p className="text-gray-400 text-lg">
                {items.length === 0 ? 'No inventory items yet. Add your first item above!' : 'No items match your filter.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
