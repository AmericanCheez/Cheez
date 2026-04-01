import emailjs from '@emailjs/browser'
import type { MerchOrder } from '@/types/database'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

export const initEmailJS = () => {
  emailjs.init(PUBLIC_KEY)
}

export const sendMerchOrder = async (orderDetails: MerchOrder) => {
  try {
    const templateParams = {
      to_email: 'brad@americancheez.com',
      customer_name: orderDetails.name,
      customer_email: orderDetails.email,
      shirt_design: orderDetails.shirtDesign,
      size: orderDetails.size,
      quantity: orderDetails.quantity,
      total_price: `$${(orderDetails.quantity * 25).toFixed(2)}`,
      message: `New merch order from ${orderDetails.name}`,
    }

    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
    return { success: true, response }
  } catch (error) {
    console.error('EmailJS Error:', error)
    return { success: false, error }
  }
}
