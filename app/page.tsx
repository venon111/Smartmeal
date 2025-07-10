"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star, TrendingUp, Utensils, ShoppingCart, Zap, Heart, Award, User, LogOut } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useCartStore } from "@/lib/cart-store"
import { useLanguageStore } from "@/lib/language-store"
import { useAuthStore } from "@/lib/auth-store"
import { LanguageToggle } from "@/components/language-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { NotificationBell } from "@/components/notification-bell"

export default function HomePage() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [queueStatus, setQueueStatus] = useState({ current: 12, estimated: 8 })
  const cartItemCount = useCartStore((state) => state.getTotalItems())
  const { t } = useLanguageStore()
  const { user, isAuthenticated, logout } = useAuthStore()

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const todaysSpecials = [
    {
      id: 1,
      name: t("grilledChickenBowl"),
      price: "450 MT",
      image: "/images/grilled-chicken-bowl.jpg",
      badge: t("popular"),
      calories: 420,
      description: t("proteinPackedQuinoa"),
      dietary: ["glutenFree", "highProtein", "halal"],
    },
    {
      id: 2,
      name: t("veggieWrap"),
      price: "320 MT",
      image: "/images/veggie-wrap-new.jpg",
      badge: t("healthy"),
      calories: 280,
      description: t("freshVegetablesHummus"),
      dietary: ["vegetarian", "nutFree"],
    },
    {
      id: 3,
      name: t("pastaCombo"),
      price: "380 MT",
      image: "/images/pasta-combo-new.jpg",
      badge: t("studentDeal"),
      calories: 520,
      description: t("creamyPastaGarlic"),
      dietary: ["vegetarian"],
    },
  ]

  const features = [
    {
      icon: Zap,
      title: t("lightningFast"),
      description: t("orderIn30Sec"),
      color: "text-yellow-500",
    },
    {
      icon: Heart,
      title: t("healthyOptions"),
      description: t("nutritionalInfo2"),
      color: "text-red-500",
    },
    {
      icon: Award,
      title: t("studentFriendly"),
      description: t("specialDiscounts"),
      color: "text-blue-500",
    },
  ]

  const getDietaryIcon = (dietary: string) => {
    const icons: { [key: string]: string } = {
      vegetarian: "🌱",
      vegan: "🌿",
      glutenFree: "🌾",
      halal: "☪️",
      kosher: "✡️",
      highProtein: "💪",
      nutFree: "🥜",
    }
    return icons[dietary] || "🍃"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-xl shadow-lg">
                <Utensils className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  SmartMeal
                </h1>
                <p className="text-sm text-gray-600 font-medium">{t("universityCanteen")}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right hidden md:block">
                <p className="text-lg font-bold text-gray-900">{currentTime.toLocaleTimeString()}</p>
                <p className="text-sm text-gray-600">{currentTime.toLocaleDateString()}</p>
              </div>
              <NotificationBell />
              <LanguageToggle />
              <Link href="/cart">
                <Button className="relative bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {t("cart")}
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 animate-pulse">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </Link>
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="border-orange-500 text-orange-600 hover:bg-orange-50 bg-transparent"
                    >
                      <User className="h-4 w-4 mr-2" />
                      {user?.name.split(" ")[0]}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href="/profile">{t("profile")}</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/orders">{t("orders")}</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
                      {t("logout")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link href="/login">
                  <Button
                    variant="outline"
                    className="border-orange-500 text-orange-600 hover:bg-orange-50 bg-transparent"
                  >
                    <User className="h-4 w-4 mr-2" />
                    {t("login")}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        ></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {t("heroTitle")}
            <br />
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              {t("heroSubtitle")}
            </span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">{t("heroDescription")}</p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg"
              >
                <feature.icon className={`h-5 w-5 ${feature.color}`} />
                <span className="font-semibold text-gray-800">{feature.title}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Utensils className="h-5 w-5 mr-2" />
                {t("browseMenu")}
              </Button>
            </Link>
            <Link href="/orders">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg font-semibold rounded-xl bg-transparent"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {t("orders")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 pb-16">
        {/* Queue Status */}
        <Card className="mb-12 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="bg-blue-100 p-4 rounded-full">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{t("liveQueueStatus")}</h3>
                  <p className="text-gray-600">{t("realTimeUpdates")}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-8">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-blue-600">{queueStatus.current}</p>
                    <p className="text-sm text-gray-600 font-medium">{t("peopleInQueue")}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-green-600">{queueStatus.estimated}</p>
                    <p className="text-sm text-gray-600 font-medium">{t("minWaitTime")}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Specials */}
        <Card className="mb-12 shadow-lg">
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-3 text-2xl">
                  <Star className="h-6 w-6 text-yellow-500" />
                  <span>{t("todaysSpecials")}</span>
                </CardTitle>
                <CardDescription className="text-lg mt-2">{t("handpickedFavorites")}</CardDescription>
              </div>
              <Link href="/menu">
                <Button
                  variant="outline"
                  className="border-orange-500 text-orange-600 hover:bg-orange-50 bg-transparent"
                >
                  {t("viewAllMenu")}
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {todaysSpecials.map((item) => (
                <Card
                  key={item.id}
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <CardContent className="p-0">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-orange-500 text-white font-semibold">{item.badge}</Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6">
                      <h4 className="font-bold text-lg mb-2">{item.name}</h4>
                      <p className="text-gray-600 text-sm mb-4">{item.description}</p>

                      {/* Dietary Icons */}
                      <div className="flex items-center space-x-2 mb-4">
                        {item.dietary.map((diet) => (
                          <span key={diet} className="text-lg" title={t(diet as any)}>
                            {getDietaryIcon(diet)}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-orange-600">{item.price}</span>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Zap className="h-4 w-4" />
                          <span>
                            {item.calories} {t("calories")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">2.4k</p>
              <p className="text-sm text-gray-600 font-medium">{t("ordersThisWeek")}</p>
            </CardContent>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">3.2</p>
              <p className="text-sm text-gray-600 font-medium">{t("avgWaitTime")}</p>
            </CardContent>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">4.8</p>
              <p className="text-sm text-gray-600 font-medium">{t("customerRating")}</p>
            </CardContent>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">850</p>
              <p className="text-sm text-gray-600 font-medium">{t("activeUsers")}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
