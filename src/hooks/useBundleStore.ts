import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SelectedItem } from '../types'
import productsData from '../data/products.json'

interface BundleState {
  activeStep: number
  items: SelectedItem[]
  
  setActiveStep: (step: number) => void
  setItemQuantity: (productId: string, variantId: string | undefined, quantity: number) => void
  resetToInitial: () => void
}

export const useBundleStore = create<BundleState>()(
  persist(
    (set) => ({
      activeStep: 1,
      items: productsData.initialState,

      setActiveStep: (step) => set({ activeStep: step }),

      setItemQuantity: (productId, variantId, quantity) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (item) => item.productId === productId && item.variantId === variantId
          )

          let newItems = [...state.items]

          if (existingItemIndex >= 0) {
            if (quantity <= 0) {
              newItems.splice(existingItemIndex, 1)
            } else {
              newItems[existingItemIndex] = { ...newItems[existingItemIndex], quantity }
            }
          } else if (quantity > 0) {
            newItems.push({ productId, variantId, quantity })
          }

          return { items: newItems }
        })
      },

      resetToInitial: () => {
        set({ items: productsData.initialState, activeStep: 1 })
      },
    }),
    {
      name: 'bundle-storage',
      partialize: (state) => ({ items: state.items, activeStep: state.activeStep }),
    }
  )
)
