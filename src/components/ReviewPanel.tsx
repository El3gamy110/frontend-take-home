import { useState } from "react"
import { useBundleStore } from "../hooks/useBundleStore"
import type { Product, Category } from "../types"
import { calculateTotals, formatPrice } from "../utils/pricing"
import { Button } from "./ui/button"
import { ShieldCheck, Truck } from "lucide-react"
import { SatisfactionBadge } from "./SatisfactionBadge"

interface ReviewPanelProps {
  categories: Category[]
  products: Product[]
}

export function ReviewPanel({ categories, products }: ReviewPanelProps) {
  const { items, setItemQuantity, saveToLocalStorage } = useBundleStore()

  const { subtotal, originalTotal, savings } = calculateTotals(items, products)

  const [showToast, setShowToast] = useState(false)

  const handleSaveSystem = () => {
    // Show styled toast instead of native alert
    saveToLocalStorage()
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  // Group items by category review label
  const groupedItems = categories.map((category) => {
    const categoryItems = items
      .filter((item) => {
        const prod = products.find((p) => p.id === item.productId)
        return prod?.categoryId === category.id
      })
      .map((item) => {
        const product = products.find((p) => p.id === item.productId)!
        const variant = product.variants?.find((v) => v.id === item.variantId)
        return { item, product, variant }
      })

    return {
      label: category.reviewLabel,
      items: categoryItems,
    }
  }).filter(group => group.items.length > 0)

  return (
    <div className="bg-[#EDF4FF] md:rounded-[10px] px-6 md:px-8 pb-8 pt-6 shadow-sm lg:sticky lg:top-6 2xl:static 2xl:flex 2xl:p-10">
      <div className="2xl:flex-1 2xl:pr-10">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-500 tracking-widest uppercase mb-1">
          Review
        </h3>
        <h2 className="text-2xl font-bold mb-2">Your security system</h2>
        <p className="text-sm text-gray-500">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </div>

      <div className="flex flex-col divide-y-[1.5px] divide-gray-300/80">
        {groupedItems.map((group) => (
          <div key={group.label} className="py-6 first:pt-0">
            <h4 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3">
              {group.label}
            </h4>
            <div className="space-y-4">
              {group.items.map(({ item, product, variant }) => (
                <div key={`${item.productId}-${item.variantId}`} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded flex items-center justify-center p-1 shrink-0">
                    <img src={product.image} alt={product.title} className="max-w-full max-h-full object-contain" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h5 className="text-sm font-medium truncate">{product.title}</h5>
                    {variant && <p className="text-xs text-gray-500">{variant.name}</p>}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setItemQuantity(item.productId, item.variantId, item.quantity - 1)}
                        className="bg-white border border-gray-200 text-gray-500 hover:text-gray-700 hover:bg-gray-50 flex items-center justify-center w-5 h-5 rounded shadow-sm pb-[1px]"
                      >
                        -
                      </button>
                      <span className="text-sm w-4 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => setItemQuantity(item.productId, item.variantId, item.quantity + 1)}
                        className="bg-white border border-gray-200 text-gray-500 hover:text-gray-700 hover:bg-gray-50 flex items-center justify-center w-5 h-5 rounded shadow-sm pb-[1px]"
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="text-right min-w-[70px]">
                      {product.price === 0 ? (
                        <div className="flex flex-col items-end">
                          {product.compareAtPrice && (
                            <span className="text-[10px] text-gray-400 line-through">
                              {formatPrice(product.compareAtPrice)}
                            </span>
                          )}
                          <span className="text-sm font-bold text-indigo-600">FREE</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-end">
                          {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <span className="text-[10px] text-gray-400 line-through">
                              {formatPrice(product.compareAtPrice * item.quantity)}
                              {product.isMonthly && "/mo"}
                            </span>
                          )}
                          <span className="text-sm font-bold">
                            {formatPrice(product.price * item.quantity)}
                            {product.isMonthly && <span className="text-[10px] font-normal">/mo</span>}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Shipping line */}
        <div className="py-6 pb-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm font-semibold text-gray-900">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 border border-gray-200">
                <Truck className="w-5 h-5 text-teal-600" />
              </div>
              Fast Shipping
            </div>
            <div className="text-right">
              <span className="text-[11px] text-gray-500 line-through block font-medium">$5.99</span>
              <span className="text-sm font-bold text-indigo-700">FREE</span>
            </div>
          </div>
        </div>
      </div>
      </div>

      <div className="space-y-4 2xl:w-[400px] 2xl:shrink-0 2xl:border-l 2xl:border-gray-200 2xl:pl-10 2xl:flex 2xl:flex-col 2xl:justify-center">
        {/* Badge and Totals row (Mobile) / Column (2xl) */}
        <div className="flex items-end justify-between mt-6 2xl:mt-0 2xl:flex-col 2xl:items-start 2xl:gap-6 mb-2">
          {/* Badge block */}
          <div className="flex items-center gap-4">
            <SatisfactionBadge className="shrink-0" />
            <div className="hidden 2xl:block">
              <h4 className="font-bold text-gray-900 text-sm mb-1">30-day hassle-free returns</h4>
              <p className="text-xs text-gray-600 leading-snug">
                If you're not totally in love with the product, we will refund you 100%.
              </p>
            </div>
          </div>

          {/* Totals block */}
          <div className="text-right 2xl:text-left 2xl:w-full 2xl:flex 2xl:justify-between 2xl:items-center">
            <div className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm inline-block mb-1">
              as low as $19.19/mo
            </div>
            <div className="flex items-baseline justify-end gap-2">
              <span className="text-[22px] text-gray-500 line-through font-medium">
                {formatPrice(originalTotal)}
              </span>
              <span className="text-[34px] leading-[0.8] font-extrabold text-indigo-700 tracking-tight">
                {formatPrice(subtotal)}
              </span>
            </div>
          </div>
        </div>

        {savings > 0 && (
          <div className="text-center text-[13px] font-bold text-teal-600 mb-4 2xl:mb-0">
            Congrats! You're saving {formatPrice(savings)} on your security bundle!
          </div>
        )}

        <Button className="w-full bg-indigo-700 hover:bg-indigo-800 text-white rounded-full h-12 text-lg">
          Checkout
        </Button>
        
        <div className="text-center">
          <button 
            onClick={handleSaveSystem}
            className="text-xs text-gray-500 hover:text-gray-900 underline underline-offset-4"
          >
            Save my system for later
          </button>
        </div>
      </div>

      {/* Styled Toast Notification */}
      {showToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-5 py-4 rounded-[10px] shadow-xl flex items-center gap-3 z-50 animate-in slide-in-from-top-5 fade-in duration-300">
          <ShieldCheck className="w-5 h-5 text-green-400" />
          <span className="text-sm font-medium">System saved for later!</span>
        </div>
      )}
    </div>
  )
}
