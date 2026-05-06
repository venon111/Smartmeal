"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useCartStore } from "@/lib/cart-store"

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    // Rehydrate the store on mount
    useCartStore.persist.rehydrate()
    setIsHydrated(true)
  }, [])

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gray-50">
        {children}
      </div>
    )
  }

  return <>{children}</>
}
