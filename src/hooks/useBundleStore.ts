import { create } from 'zustand'
import type { SelectedItem } from '../types'
import productsData from '../data/products.json'

interface BundleState {
  activeStep: number
  items: SelectedItem[]
  
  setActiveStep: (step: number) => void
  setItemQuantity: (productId: string, variantId: string | undefined, quantity: number) => void
  resetToInitial: () => void
  saveToLocalStorage: () => void
}

const SAVED_STATE_KEY = 'bundle-storage-manual'

const loadInitialState = (): { activeStep: number, items: SelectedItem[] } => {
  try {
    const saved = localStorage.getItem(SAVED_STATE_KEY)
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (e) {
    console.error("Failed to parse saved bundle", e)
  }
  return { activeStep: 1, items: productsData.initialState as SelectedItem[] }
}

const initialState = loadInitialState()

export const useBundleStore = create<BundleState>()((set, get) => ({
  activeStep: initialState.activeStep,
  items: initialState.items,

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
    set({ items: productsData.initialState as SelectedItem[], activeStep: 1 })
  },

  saveToLocalStorage: () => {
    const { activeStep, items } = get()
    localStorage.setItem(SAVED_STATE_KEY, JSON.stringify({ activeStep, items }))
  }
}))
