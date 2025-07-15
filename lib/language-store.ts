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

      setLanguage: (language) => set({ language }),

      toggleLanguage: () => {
        const currentLang = get().language
        set({ language: currentLang === "en" ? "pt" : "en" })
      },

      toggleContrast: () => {
        set({ highContrast: !get().highContrast })
      },

      t: (key) => {
        const { language } = get()
        return translations[language][key] || translations.en[key] || key
      },
    }),
    {
      name: "smartmeal-language",
    },
  ),
)
