"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Eye, EyeOff, Utensils, Loader2, Leaf } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/auth-store"
import { useLanguageStore } from "@/lib/language-store"
import { LanguageToggle } from "@/components/language-toggle"

const dietaryOptions = [
  { id: "vegetarian", icon: Leaf, color: "text-green-600" },
  { id: "vegan", icon: Leaf, color: "text-green-700" },
  { id: "glutenFree", icon: Leaf, color: "text-blue-600" },
  { id: "dairyFree", icon: Leaf, color: "text-purple-600" },
  { id: "nutFree", icon: Leaf, color: "text-orange-600" },
  { id: "halal", icon: Leaf, color: "text-emerald-600" },
  { id: "kosher", icon: Leaf, color: "text-indigo-600" },
  { id: "keto", icon: Leaf, color: "text-red-600" },
  { id: "lowCarb", icon: Leaf, color: "text-yellow-600" },
  { id: "highProtein", icon: Leaf, color: "text-pink-600" },
  { id: "organic", icon: Leaf, color: "text-teal-600" },
  { id: "spicy", icon: Leaf, color: "text-rose-600" },
]

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuthStore()
  const { t } = useLanguageStore()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dietaryPreferences: [] as string[],
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match")
      setIsLoading(false)
      return
    }

    try {
      const success = await register({
        name: formData.name,
        email: formData.email,
        studentId: formData.studentId,
        phone: formData.phone,
        password: formData.password,
        dietaryPreferences: formData.dietaryPreferences,
      })

      if (success) {
        router.push("/")
      } else {
        setError("Email already exists")
      }
    } catch (err) {
      setError("Registration failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleDietaryChange = (dietaryId: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        dietaryPreferences: [...formData.dietaryPreferences, dietaryId],
      })
    } else {
      setFormData({
        ...formData,
        dietaryPreferences: formData.dietaryPreferences.filter((id) => id !== dietaryId),
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex items-center justify-center p-4">
      {/* Header */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" size="sm" className="hover:bg-orange-50">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t("back")}
          </Button>
        </Link>
        <LanguageToggle />
      </div>

      <Card className="w-full max-w-2xl shadow-2xl border-0 my-8">
        <CardHeader className="text-center pb-8">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-2xl shadow-lg">
              <Utensils className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            {t("registerTitle")}
          </CardTitle>
          <CardDescription className="text-lg text-gray-600 mt-2">{t("registerSubtitle")}</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base font-semibold">
                  {t("fullName")}
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="João Silva"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-12 text-lg border-2 focus:border-orange-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentId" className="text-base font-semibold">
                  {t("studentId")}
                </Label>
                <Input
                  id="studentId"
                  name="studentId"
                  type="text"
                  placeholder="2024001234"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                  className="h-12 text-lg border-2 focus:border-orange-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-base font-semibold">
                {t("email")}
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="student@university.edu"
                value={formData.email}
                onChange={handleChange}
                required
                className="h-12 text-lg border-2 focus:border-orange-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base font-semibold">
                {t("phoneNumber")}
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="081 234 5678"
                value={formData.phone}
                onChange={handleChange}
                required
                className="h-12 text-lg border-2 focus:border-orange-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-base font-semibold">
                  {t("password")}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="h-12 text-lg border-2 focus:border-orange-500 pr-12"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-base font-semibold">
                  {t("confirmPassword")}
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="h-12 text-lg border-2 focus:border-orange-500 pr-12"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>

            {/* Dietary Preferences */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">{t("dietaryPreferences")}</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {dietaryOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id={option.id}
                      checked={formData.dietaryPreferences.includes(option.id)}
                      onCheckedChange={(checked) => handleDietaryChange(option.id, checked as boolean)}
                    />
                    <Label htmlFor={option.id} className="flex items-center space-x-2 cursor-pointer text-sm">
                      <option.icon className={`h-4 w-4 ${option.color}`} />
                      <span>{t(option.id as any)}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  {t("loading")}
                </>
              ) : (
                t("signUp")
              )}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              {t("hasAccount")}{" "}
              <Link href="/login" className="text-orange-600 hover:text-orange-700 font-semibold hover:underline">
                {t("signIn")}
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
