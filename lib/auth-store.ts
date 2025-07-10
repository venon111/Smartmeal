"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface User {
  id: string
  email: string
  name: string
  studentId: string
  phone: string
  dietaryPreferences: string[]
  createdAt: Date
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: Omit<User, "id" | "createdAt"> & { password: string }) => Promise<boolean>
  logout: () => void
  updateProfile: (userData: Partial<User>) => void
}

// Mock user database - in real app this would be a proper backend
const mockUsers: (User & { password: string })[] = [
  {
    id: "1",
    email: "student@university.edu",
    password: "password123",
    name: "João Silva",
    studentId: "2024001234",
    phone: "081 234 5678",
    dietaryPreferences: ["vegetarian", "glutenFree"],
    createdAt: new Date("2024-01-15"),
  },
]

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email, password) => {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const user = mockUsers.find((u) => u.email === email && u.password === password)
        if (user) {
          const { password: _, ...userWithoutPassword } = user
          set({ user: userWithoutPassword, isAuthenticated: true })
          return true
        }
        return false
      },

      register: async (userData) => {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Check if user already exists
        const existingUser = mockUsers.find((u) => u.email === userData.email)
        if (existingUser) {
          return false
        }

        const newUser = {
          ...userData,
          id: Date.now().toString(),
          createdAt: new Date(),
        }

        mockUsers.push(newUser)
        const { password: _, ...userWithoutPassword } = newUser
        set({ user: userWithoutPassword, isAuthenticated: true })
        return true
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      updateProfile: (userData) => {
        const currentUser = get().user
        if (currentUser) {
          const updatedUser = { ...currentUser, ...userData }
          set({ user: updatedUser })
        }
      },
    }),
    {
      name: "smartmeal-auth",
    },
  ),
)
