"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
  customizations?: {
    size?: string
    protein?: string
    extras?: string[]
    removals?: string[]
    specialInstructions?: string
  }
  basePrice: number
}

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: number) => void
  updateQuantity: (id: number, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

// Safe localStorage check
const getStorage = () => {
  if (typeof window !== "undefined") {
    return createJSONStorage(() => localStorage)
  }
  return createJSONStorage(() => ({
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  }))
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        try {
          const items = get().items || []
          const existingItemIndex = items.findIndex(
            (i) => i.id === item.id && JSON.stringify(i.customizations) === JSON.stringify(item.customizations),
          )

          if (existingItemIndex > -1) {
            const updatedItems = [...items]
            updatedItems[existingItemIndex].quantity += item.quantity
            set({ items: updatedItems })
          } else {
            set({ items: [...items, item] })
          }
        } catch (error) {
          console.error("Error adding item to cart:", error)
        }
      },

      removeItem: (id) => {
        try {
          set({ items: (get().items || []).filter((item) => item.id !== id) })
        } catch (error) {
          console.error("Error removing item from cart:", error)
        }
      },

      updateQuantity: (id, quantity) => {
        try {
          if (quantity <= 0) {
            get().removeItem(id)
            return
          }

          const items = (get().items || []).map((item) => (item.id === id ? { ...item, quantity } : item))
          set({ items })
        } catch (error) {
          console.error("Error updating quantity:", error)
        }
      },

      clearCart: () => {
        try {
          set({ items: [] })
        } catch (error) {
          console.error("Error clearing cart:", error)
        }
      },

      getTotalItems: () => {
        try {
          return (get().items || []).reduce((total, item) => total + item.quantity, 0)
        } catch (error) {
          console.error("Error getting total items:", error)
          return 0
        }
      },

      getTotalPrice: () => {
        try {
          return (get().items || []).reduce((total, item) => total + item.price * item.quantity, 0)
        } catch (error) {
          console.error("Error getting total price:", error)
          return 0
        }
      },
    }),
    {
      name: "smartmeal-cart",
      storage: getStorage(),
      skipHydration: true,
    },
  ),
)
