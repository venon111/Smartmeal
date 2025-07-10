"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { translations, type Language, type TranslationKey } from "./translations"

interface LanguageStore {
  language: Language
  highContrast: boolean
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
  toggleContrast: () => void
  t: (key: TranslationKey) => string
}

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set, get) => ({
      language: "en",
      highContrast: false,

      setLanguage: (language) => {
        try {
          set({ language })
        } catch (error) {
          console.error("Error setting language:", error)
        }
      },

      toggleLanguage: () => {
        try {
          const currentLang = get().language
          set({ language: currentLang === "en" ? "pt" : "en" })
        } catch (error) {
          console.error("Error toggling language:", error)
        }
      },

      toggleContrast: () => {
        try {
          set({ highContrast: !get().highContrast })
        } catch (error) {
          console.error("Error toggling contrast:", error)
        }
      },

      t: (key) => {
        try {
          const { language } = get()
          return translations[language][key] || translations.en[key] || key
        } catch (error) {
          console.error("Error translating key:", key, error)
          return key
        }
      },
    }),
    {
      name: "smartmeal-language",
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error("Error rehydrating language store:", error)
        }
      },
    },
  ),
)
