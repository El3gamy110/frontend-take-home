import type { SelectedItem, Product } from "../types"

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price)
}

export const calculateTotals = (items: SelectedItem[], products: Product[]) => {
  let subtotal = 0
  let originalTotal = 0

  items.forEach((item) => {
    const product = products.find((p) => p.id === item.productId)
    if (product) {
      subtotal += product.price * item.quantity
      originalTotal += (product.compareAtPrice || product.price) * item.quantity
    }
  })

  // Add Fast Shipping if not free (assuming it's free in this design)
  // Let's hardcode the original shipping price for now to match the screenshot
  const shippingOriginal = 6.99
  const shippingActual = 0
  
  subtotal += shippingActual
  originalTotal += shippingOriginal

  return {
    subtotal,
    originalTotal,
    savings: originalTotal - subtotal,
  }
}
