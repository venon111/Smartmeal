"use client"

import { Button } from "@/components/ui/button"
import { Globe, Contrast } from "lucide-react"
import { useLanguageStore } from "@/lib/language-store"
import { useEffect } from "react"

export function LanguageToggle() {
  const { language, highContrast, toggleLanguage, toggleContrast, t } = useLanguageStore()

  useEffect(() => {
    // Apply high contrast class to document
    if (highContrast) {
      document.documentElement.classList.add("high-contrast")
    } else {
      document.documentElement.classList.remove("high-contrast")
    }
  }, [highContrast])

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleContrast}
        className="hover:bg-orange-50"
        title={t("toggleContrast")}
      >
        <Contrast className={`h-4 w-4 ${highContrast ? "text-orange-600" : "text-gray-600"}`} />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleLanguage}
        className="hover:bg-orange-50"
        title={t("toggleLanguage")}
      >
        <Globe className="h-4 w-4 mr-1" />
        <span className="font-semibold">{language.toUpperCase()}</span>
      </Button>
    </div>
  )
}
