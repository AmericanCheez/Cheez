export interface Event {
  id: string
  event_name: string
  day_of_week: string
  time: string
  description?: string
  created_at: string
}

export interface MenuItem {
  id: string
  category: 'pizza' | 'specialty' | 'garlic_knots' | 'toppings'
  name: string
  description: string | null
  /** The only price, or the small price when price_large is set. */
  price: number
  /** Large size price. Null for single-size items like garlic knots. */
  price_large?: number | null
  created_at: string
}

export interface InventoryItem {
  id: string
  name: string
  category: 'beer' | 'liquor' | 'wine' | 'food' | 'supplies' | 'merch'
  quantity: number
  unit: string
  par_level: number
  cost_per_unit: number
  supplier: string | null
  last_restocked: string | null
  notes: string | null
  created_at: string
  updated_at: string
}
