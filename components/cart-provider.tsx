"use client"

import type React from "react"
import { ClientOnly } from "./client-only"

export function CartProvider({ children }: { children: React.ReactNode }) {
  return <ClientOnly fallback={<div className="min-h-screen bg-gray-50">{children}</div>}>{children}</ClientOnly>
}
