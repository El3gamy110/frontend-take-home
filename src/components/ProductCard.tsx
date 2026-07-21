import React from "react"
import { Minus, Plus } from "lucide-react"
import type { Product } from "../types"
import { useBundleStore } from "../hooks/useBundleStore"
import { formatPrice } from "../utils/pricing"
import { Card } from "./ui/card"
import { Button } from "./ui/button"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { items, setItemQuantity } = useBundleStore()

  // Track local variant selection if the product has variants
  const [selectedVariantId, setSelectedVariantId] = React.useState<string | undefined>(
    product.variants ? product.variants[0].id : undefined
  )

  const currentItem = items.find(
    (item) => item.productId === product.id && item.variantId === selectedVariantId
  )
  const quantity = currentItem?.quantity || 0

  // Calculate total selected count for this product across all variants (for active styling)
  const totalSelected = items
    .filter((item) => item.productId === product.id)
    .reduce((sum, item) => sum + item.quantity, 0)

  const isActive = totalSelected > 0

  const handleDecrement = () => {
    if (quantity > 0) {
      setItemQuantity(product.id, selectedVariantId, quantity - 1)
    }
  }

  const handleIncrement = () => {
    setItemQuantity(product.id, selectedVariantId, quantity + 1)
  }

  return (
    <Card
      className={`relative p-4 flex flex-col sm:flex-row 2xl:flex-col gap-4 transition-colors bg-white w-full h-full ${
        isActive ? "border-indigo-600 ring-1 ring-indigo-600" : "border-border"
      }`}
    >
      <div className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 2xl:w-full 2xl:h-40 bg-gray-50 rounded-md flex items-center justify-center p-2 relative">
        {product.badge && (
          <span className="absolute top-2 left-2 bg-indigo-700 text-white text-[10px] font-bold px-2 py-1 rounded-full z-10 shadow-sm">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.title}
          className="max-w-full max-h-full object-contain"
        />
        {/* Quantity badge on image for active state */}
        {isActive && (
          <div className="absolute top-1 right-1 bg-indigo-100 text-indigo-700 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {totalSelected}
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-semibold text-sm sm:text-base">{product.title}</h4>
          {product.description && (
            <p className="text-xs text-gray-500 mt-1 leading-snug">
              {product.description.replace('Learn More', '')}
              {product.description.includes('Learn More') && (
                <a href="#" className="text-indigo-600 hover:underline">Learn More</a>
              )}
            </p>
          )}
          {product.variants && (
            <div className="flex items-center gap-2 mt-3">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariantId(v.id)}
                  className={`text-[10px] px-2 py-1 rounded-sm flex items-center gap-1.5 transition-colors border ${
                    selectedVariantId === v.id
                      ? "border-green-500 bg-green-50/10 font-medium"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-gray-300"
                    style={{ backgroundColor: v.id === 'white' ? '#fff' : v.id === 'black' ? '#000' : '#888' }}
                  />
                  {v.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex items-end justify-between">
          <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full border-gray-300 text-gray-500"
                onClick={handleDecrement}
                disabled={quantity === 0}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-4 text-center font-medium text-sm">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full border-gray-300 text-gray-500"
                onClick={handleIncrement}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

          <div className="text-right flex flex-col items-end justify-end">
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-red-500 line-through font-medium">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            <span className="font-bold text-lg">
              {product.price === 0 ? "FREE" : formatPrice(product.price)}
              {product.isMonthly && <span className="text-xs font-normal">/mo</span>}
            </span>
          </div>
        </div>
      </div>
    </Card>
  )
}
