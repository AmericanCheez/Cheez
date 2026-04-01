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
  price: number
  created_at: string
}

export interface MerchItem {
  id: string
  title: string
  subtitle: string
  image_url: string
  price: number
  sizes: string[]
  in_stock: boolean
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

export interface GroupedMenuItems {
  pizza: MenuItem[]
  specialty: MenuItem[]
  garlic_knots: MenuItem[]
  toppings: MenuItem[]
}

export interface OrderForm {
  name: string
  email: string
  size: string
  quantity: number
}

export interface MerchOrder extends OrderForm {
  shirtDesign: string
}
