"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Search, Filter, Plus, ArrowLeft, Leaf, Flame, Clock, Star, Heart, ShoppingCart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useCartStore } from "@/lib/cart-store"
import { useLanguageStore } from "@/lib/language-store"

interface MenuItem {
  id: number
  name: { en: string; pt: string }
  description: { en: string; pt: string }
  price: number
  image: string
  category: string
  dietary: string[]
  calories: number
  prepTime: number
  ingredients: { en: string[]; pt: string[] }
  allergens: string[]
  popular: boolean
  available: boolean
  rating: number
}

const menuItems: MenuItem[] = [
  // Pratos Principais
  {
    id: 1,
    name: { en: "Grilled Chicken Bowl", pt: "Tigela de Frango Grelhado" },
    description: {
      en: "Tender grilled chicken with quinoa, roasted vegetables and tahini dressing",
      pt: "Frango grelhado tenro com quinoa, vegetais assados e molho tahini",
    },
    price: 450,
    image: "/images/grilled-chicken-bowl.jpg",
    category: "principais",
    dietary: ["sem-gluten", "alta-proteina", "halal"],
    calories: 420,
    prepTime: 12,
    ingredients: {
      en: ["Chicken breast", "Quinoa", "Bell peppers", "Broccoli", "Tahini", "Lemon"],
      pt: ["Peito de frango", "Quinoa", "Pimentos", "Brócolis", "Tahini", "Limão"],
    },
    allergens: ["gergelim"],
    popular: true,
    available: true,
    rating: 4.8,
  },
  {
    id: 2,
    name: { en: "Beef Stir Fry", pt: "Refogado de Carne" },
    description: {
      en: "Tender beef strips with mixed vegetables in savory sauce over rice",
      pt: "Tiras de carne tenra com vegetais mistos em molho saboroso sobre arroz",
    },
    price: 520,
    image: "/images/beef-stir-fry.jpg",
    category: "principais",
    dietary: ["alta-proteina", "halal"],
    calories: 580,
    prepTime: 15,
    ingredients: {
      en: ["Beef strips", "Mixed vegetables", "Jasmine rice", "Soy sauce", "Ginger"],
      pt: ["Tiras de carne", "Vegetais mistos", "Arroz jasmim", "Molho de soja", "Gengibre"],
    },
    allergens: ["soja"],
    popular: true,
    available: true,
    rating: 4.7,
  },
  {
    id: 3,
    name: { en: "Pasta Combo", pt: "Combo de Massa" },
    description: {
      en: "Creamy mushroom pasta with garlic bread and side salad",
      pt: "Massa cremosa de cogumelos com pão de alho e salada",
    },
    price: 380,
    image: "/images/pasta-combo-new.jpg",
    category: "principais",
    dietary: ["vegetariano"],
    calories: 520,
    prepTime: 15,
    ingredients: {
      en: ["Penne pasta", "Mushrooms", "Cream", "Garlic", "Parmesan", "Mixed greens"],
      pt: ["Massa penne", "Cogumelos", "Natas", "Alho", "Parmesão", "Folhas verdes"],
    },
    allergens: ["gluten", "lacticínios"],
    popular: true,
    available: true,
    rating: 4.6,
  },

  // Pizzas
  {
    id: 25,
    name: { en: "Margherita Pizza", pt: "Pizza Margherita" },
    description: {
      en: "Classic pizza with tomato sauce, mozzarella and fresh basil",
      pt: "Pizza clássica com molho de tomate, mozzarella e manjericão fresco",
    },
    price: 420,
    image: "/images/margherita-pizza-real.jpg",
    category: "pizzas",
    dietary: ["vegetariano"],
    calories: 580,
    prepTime: 18,
    ingredients: {
      en: ["Pizza dough", "Tomato sauce", "Mozzarella", "Fresh basil", "Olive oil"],
      pt: ["Massa de pizza", "Molho de tomate", "Mozzarella", "Manjericão fresco", "Azeite"],
    },
    allergens: ["gluten", "lacticínios"],
    popular: true,
    available: true,
    rating: 4.7,
  },
  {
    id: 26,
    name: { en: "Pepperoni Pizza", pt: "Pizza Pepperoni" },
    description: {
      en: "Spicy pepperoni with mozzarella cheese and tomato sauce",
      pt: "Pepperoni picante com queijo mozzarella e molho de tomate",
    },
    price: 480,
    image: "/images/pepperoni-pizza-real.jpg",
    category: "pizzas",
    dietary: ["picante"],
    calories: 650,
    prepTime: 18,
    ingredients: {
      en: ["Pizza dough", "Tomato sauce", "Mozzarella", "Pepperoni", "Oregano"],
      pt: ["Massa de pizza", "Molho de tomate", "Mozzarella", "Pepperoni", "Orégano"],
    },
    allergens: ["gluten", "lacticínios"],
    popular: true,
    available: true,
    rating: 4.8,
  },
  {
    id: 27,
    name: { en: "Vegetarian Pizza", pt: "Pizza Vegetariana" },
    description: {
      en: "Mixed vegetables with mozzarella and herbs",
      pt: "Vegetais mistos com mozzarella e ervas",
    },
    price: 450,
    image: "/images/vegetarian-pizza-real.jpg",
    category: "pizzas",
    dietary: ["vegetariano"],
    calories: 520,
    prepTime: 18,
    ingredients: {
      en: ["Pizza dough", "Tomato sauce", "Mozzarella", "Bell peppers", "Mushrooms", "Olives"],
      pt: ["Massa de pizza", "Molho de tomate", "Mozzarella", "Pimentos", "Cogumelos", "Azeitonas"],
    },
    allergens: ["gluten", "lacticínios"],
    popular: false,
    available: true,
    rating: 4.5,
  },

  // Hambúrgueres
  {
    id: 28,
    name: { en: "Classic Beef Burger", pt: "Hambúrguer Clássico de Carne" },
    description: {
      en: "Juicy beef patty with lettuce, tomato, onion and special sauce",
      pt: "Hambúrguer suculento de carne com alface, tomate, cebola e molho especial",
    },
    price: 380,
    image: "/images/classic-burger-real.jpg",
    category: "hamburgueres",
    dietary: ["alta-proteina"],
    calories: 620,
    prepTime: 12,
    ingredients: {
      en: ["Beef patty", "Burger bun", "Lettuce", "Tomato", "Onion", "Special sauce"],
      pt: ["Hambúrguer de carne", "Pão de hambúrguer", "Alface", "Tomate", "Cebola", "Molho especial"],
    },
    allergens: ["gluten", "ovos"],
    popular: true,
    available: true,
    rating: 4.6,
  },
  {
    id: 29,
    name: { en: "Chicken Burger", pt: "Hambúrguer de Frango" },
    description: {
      en: "Grilled chicken breast with avocado and mayo",
      pt: "Peito de frango grelhado com abacate e maionese",
    },
    price: 350,
    image: "/images/chicken-burger-real.jpg",
    category: "hamburgueres",
    dietary: ["alta-proteina", "halal"],
    calories: 540,
    prepTime: 12,
    ingredients: {
      en: ["Chicken breast", "Burger bun", "Avocado", "Lettuce", "Mayo"],
      pt: ["Peito de frango", "Pão de hambúrguer", "Abacate", "Alface", "Maionese"],
    },
    allergens: ["gluten", "ovos"],
    popular: true,
    available: true,
    rating: 4.5,
  },
  {
    id: 30,
    name: { en: "Veggie Burger", pt: "Hambúrguer Vegetariano" },
    description: {
      en: "Plant-based patty with fresh vegetables and hummus",
      pt: "Hambúrguer à base de plantas com vegetais frescos e húmus",
    },
    price: 320,
    image: "/images/veggie-burger-real.jpg",
    category: "hamburgueres",
    dietary: ["vegetariano", "vegano"],
    calories: 420,
    prepTime: 10,
    ingredients: {
      en: ["Plant-based patty", "Burger bun", "Lettuce", "Tomato", "Hummus"],
      pt: ["Hambúrguer vegetal", "Pão de hambúrguer", "Alface", "Tomate", "Húmus"],
    },
    allergens: ["gluten"],
    popular: false,
    available: true,
    rating: 4.3,
  },

  // Wraps
  {
    id: 10,
    name: { en: "Veggie Wrap", pt: "Wrap Vegetariano" },
    description: {
      en: "Fresh vegetables, hummus and feta cheese in whole wheat tortilla",
      pt: "Vegetais frescos, húmus e queijo feta em tortilha integral",
    },
    price: 320,
    image: "/images/veggie-wrap-new.jpg",
    category: "wraps",
    dietary: ["vegetariano"],
    calories: 280,
    prepTime: 5,
    ingredients: {
      en: ["Whole wheat tortilla", "Hummus", "Cucumber", "Tomato", "Feta", "Spinach"],
      pt: ["Tortilha integral", "Húmus", "Pepino", "Tomate", "Feta", "Espinafres"],
    },
    allergens: ["gluten", "lacticínios"],
    popular: false,
    available: true,
    rating: 4.5,
  },

  // Sanduíches
  {
    id: 12,
    name: { en: "Gourmet Sandwich", pt: "Sanduíche Gourmet" },
    description: {
      en: "Artisan bread with premium fillings and fresh ingredients",
      pt: "Pão artesanal com ingredientes premium e frescos",
    },
    price: 350,
    image: "/images/gourmet-sandwich-real.jpg",
    category: "sanduiches",
    dietary: [],
    calories: 420,
    prepTime: 7,
    ingredients: {
      en: ["Artisan bread", "Turkey", "Avocado", "Tomato", "Lettuce", "Mayo"],
      pt: ["Pão artesanal", "Peru", "Abacate", "Tomate", "Alface", "Maionese"],
    },
    allergens: ["gluten", "ovos"],
    popular: true,
    available: true,
    rating: 4.5,
  },
  {
    id: 13,
    name: { en: "Club Sandwich", pt: "Sanduíche Club" },
    description: {
      en: "Triple-decker with bacon, chicken, lettuce, tomato and mayo",
      pt: "Triplo com bacon, frango, alface, tomate e maionese",
    },
    price: 420,
    image: "/images/club-sandwich-real.jpg",
    category: "sanduiches",
    dietary: ["alta-proteina"],
    calories: 580,
    prepTime: 8,
    ingredients: {
      en: ["White bread", "Bacon", "Chicken", "Lettuce", "Tomato", "Mayo"],
      pt: ["Pão branco", "Bacon", "Frango", "Alface", "Tomate", "Maionese"],
    },
    allergens: ["gluten", "ovos"],
    popular: true,
    available: true,
    rating: 4.6,
  },
  {
    id: 31,
    name: { en: "Avocado Toast", pt: "Torrada de Abacate" },
    description: {
      en: "Fresh avocado spread on artisan bread with spinach and seeds",
      pt: "Abacate fresco em pão artesanal com espinafres e sementes",
    },
    price: 280,
    image: "/images/avocado-toast.jpg",
    category: "sanduiches",
    dietary: ["vegetariano", "vegano", "sem-lacticinios"],
    calories: 320,
    prepTime: 5,
    ingredients: {
      en: ["Artisan bread", "Fresh avocado", "Spinach", "Seeds", "Olive oil", "Lemon"],
      pt: ["Pão artesanal", "Abacate fresco", "Espinafres", "Sementes", "Azeite", "Limão"],
    },
    allergens: ["gluten"],
    popular: false,
    available: true,
    rating: 4.4,
  },

  // Bebidas - Agora com imagens reais incríveis! 🥤✨
  {
    id: 22,
    name: { en: "Protein Shake", pt: "Batido de Proteína" },
    description: {
      en: "Rich chocolate protein shake with banana and chocolate wafer garnish",
      pt: "Batido rico de proteína de chocolate com banana e bolacha de chocolate",
    },
    price: 320,
    image: "/images/protein-shake-real.webp",
    category: "bebidas",
    dietary: ["alta-proteina", "sem-gluten"],
    calories: 280,
    prepTime: 3,
    ingredients: {
      en: ["Protein powder", "Banana", "Milk", "Ice", "Chocolate wafer"],
      pt: ["Proteína em pó", "Banana", "Leite", "Gelo", "Bolacha de chocolate"],
    },
    allergens: ["lacticínios"],
    popular: true,
    available: true,
    rating: 4.4,
  },
  {
    id: 32,
    name: { en: "Green Smoothie", pt: "Smoothie Verde" },
    description: {
      en: "Spinach, apple, banana, ginger and coconut water blend",
      pt: "Mistura de espinafres, maçã, banana, gengibre e água de coco",
    },
    price: 280,
    image: "/images/green-smoothie-real.jpg",
    category: "bebidas",
    dietary: ["vegetariano", "vegano", "sem-gluten", "sem-lacticinios"],
    calories: 180,
    prepTime: 3,
    ingredients: {
      en: ["Spinach", "Apple", "Banana", "Ginger", "Coconut water", "Lime"],
      pt: ["Espinafres", "Maçã", "Banana", "Gengibre", "Água de coco", "Lima"],
    },
    allergens: [],
    popular: true,
    available: true,
    rating: 4.5,
  },
  {
    id: 33,
    name: { en: "Berry Smoothie Bowl", pt: "Smoothie Bowl de Frutas Vermelhas" },
    description: {
      en: "Layered berry smoothie with granola, blueberries and coconut flakes",
      pt: "Smoothie de frutas vermelhas em camadas com granola, mirtilos e coco",
    },
    price: 350,
    image: "/images/berry-smoothie-bowl.jpg",
    category: "bebidas",
    dietary: ["vegetariano", "sem-gluten"],
    calories: 280,
    prepTime: 5,
    ingredients: {
      en: ["Mixed berries", "Greek yogurt", "Granola", "Blueberries", "Coconut flakes", "Honey"],
      pt: ["Frutas vermelhas mistas", "Iogurte grego", "Granola", "Mirtilos", "Coco ralado", "Mel"],
    },
    allergens: ["lacticínios"],
    popular: true,
    available: true,
    rating: 4.7,
  },
  {
    id: 34,
    name: { en: "Fresh Orange Juice", pt: "Sumo de Laranja Fresco" },
    description: {
      en: "Freshly squeezed orange juice, rich in vitamin C",
      pt: "Sumo de laranja espremido na hora, rico em vitamina C",
    },
    price: 180,
    image: "/images/fresh-orange-juice-real.jpg",
    category: "bebidas",
    dietary: ["vegetariano", "vegano", "sem-gluten", "sem-lacticinios"],
    calories: 120,
    prepTime: 2,
    ingredients: {
      en: ["Fresh oranges", "Ice"],
      pt: ["Laranjas frescas", "Gelo"],
    },
    allergens: [],
    popular: true,
    available: true,
    rating: 4.6,
  },
  {
    id: 35,
    name: { en: "Iced Coffee", pt: "Café Gelado" },
    description: {
      en: "Cold brew coffee with milk and vanilla syrup, perfectly layered",
      pt: "Café gelado com leite e xarope de baunilha, perfeitamente em camadas",
    },
    price: 220,
    image: "/images/iced-coffee-real.jpg",
    category: "bebidas",
    dietary: ["vegetariano"],
    calories: 150,
    prepTime: 2,
    ingredients: {
      en: ["Cold brew coffee", "Milk", "Vanilla syrup", "Ice"],
      pt: ["Café gelado", "Leite", "Xarope de baunilha", "Gelo"],
    },
    allergens: ["lacticínios"],
    popular: true,
    available: true,
    rating: 4.5,
  },
  {
    id: 36,
    name: { en: "Caramel Milkshake", pt: "Milkshake de Caramelo" },
    description: {
      en: "Creamy vanilla milkshake with caramel drizzle and whipped cream",
      pt: "Milkshake cremoso de baunilha com calda de caramelo e chantilly",
    },
    price: 380,
    image: "/images/caramel-milkshake.jpg",
    category: "bebidas",
    dietary: ["vegetariano"],
    calories: 420,
    prepTime: 4,
    ingredients: {
      en: ["Vanilla ice cream", "Milk", "Caramel sauce", "Whipped cream", "Cinnamon"],
      pt: ["Gelado de baunilha", "Leite", "Calda de caramelo", "Chantilly", "Canela"],
    },
    allergens: ["lacticínios", "ovos"],
    popular: true,
    available: true,
    rating: 4.8,
  },
]

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDietary, setSelectedDietary] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("popular")
  const [favorites, setFavorites] = useState<number[]>([])

  const addItem = useCartStore((state) => state.addItem)
  const cartItemCount = useCartStore((state) => state.getTotalItems())
  const { t, language } = useLanguageStore()

  const categories = [
    { id: "all", name: t("allItems"), count: menuItems.length, icon: "🍽️" },
    {
      id: "principais",
      name: t("mainDishes"),
      count: menuItems.filter((item) => item.category === "principais").length,
      icon: "🍖",
    },
    {
      id: "pizzas",
      name: t("pizzas"),
      count: menuItems.filter((item) => item.category === "pizzas").length,
      icon: "🍕",
    },
    {
      id: "hamburgueres",
      name: t("burgers"),
      count: menuItems.filter((item) => item.category === "hamburgueres").length,
      icon: "🍔",
    },
    { id: "wraps", name: t("wraps"), count: menuItems.filter((item) => item.category === "wraps").length, icon: "🌯" },
    {
      id: "sanduiches",
      name: t("sandwiches"),
      count: menuItems.filter((item) => item.category === "sanduiches").length,
      icon: "🥪",
    },
    {
      id: "bebidas",
      name: t("drinks"),
      count: menuItems.filter((item) => item.category === "bebidas").length,
      icon: "🥤",
    },
  ]

  const dietaryFilters = [
    { id: "vegetariano", name: t("vegetarian"), icon: Leaf, color: "text-green-600" },
    { id: "vegano", name: t("vegan"), icon: Leaf, color: "text-green-700" },
    { id: "sem-gluten", name: t("glutenFree"), icon: Leaf, color: "text-blue-600" },
    { id: "sem-lacticinios", name: t("dairyFree"), icon: Leaf, color: "text-purple-600" },
    { id: "sem-nozes", name: t("nutFree"), icon: Leaf, color: "text-orange-600" },
    { id: "halal", name: t("halal"), icon: Leaf, color: "text-emerald-600" },
    { id: "kosher", name: t("kosher"), icon: Leaf, color: "text-indigo-600" },
    { id: "alta-proteina", name: t("highProtein"), icon: Flame, color: "text-red-600" },
    { id: "organico", name: t("organic"), icon: Leaf, color: "text-teal-600" },
    { id: "picante", name: t("spicy"), icon: Flame, color: "text-rose-600" },
  ]

  const filteredItems = useMemo(() => {
    const filtered = menuItems.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false
      if (
        searchQuery &&
        !item.name[language].toLowerCase().includes(searchQuery.toLowerCase()) &&
        !item.description[language].toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false
      if (selectedDietary.length > 0 && !selectedDietary.some((diet) => item.dietary.includes(diet))) return false
      return true
    })

    switch (sortBy) {
      case "popular":
        filtered.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))
        break
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "calories":
        filtered.sort((a, b) => a.calories - b.calories)
        break
    }

    return filtered
  }, [selectedCategory, searchQuery, selectedDietary, sortBy, language])

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name[language],
      price: item.price,
      image: item.image,
      quantity: 1,
      basePrice: item.price,
    })
  }

  const toggleFavorite = (itemId: number) => {
    setFavorites((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3 w-3 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
          />
        ))}
        <span className="text-xs text-gray-600 ml-1">{rating}</span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="hover:bg-orange-50">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  {t("back")}
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">{t("menu")}</h1>
            </div>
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
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder={t("searchMeals")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-lg border-2 focus:border-orange-500"
            />
          </div>
          <div className="flex gap-3">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 h-12">
                <SelectValue placeholder={t("sortBy")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">{t("mostPopular")}</SelectItem>
                <SelectItem value="rating">{t("highestRated")}</SelectItem>
                <SelectItem value="price-low">{t("priceLowHigh")}</SelectItem>
                <SelectItem value="price-high">{t("priceHighLow")}</SelectItem>
                <SelectItem value="calories">{t("lowestCalories")}</SelectItem>
              </SelectContent>
            </Select>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-12 border-2 bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  {t("filter")}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>{t("filterMenu")}</SheetTitle>
                  <SheetDescription>{t("customizePreferences")}</SheetDescription>
                </SheetHeader>
                <div className="py-6 space-y-6">
                  <div>
                    <Label className="text-base font-medium">{t("dietaryPreferences")}</Label>
                    <div className="mt-4 space-y-4">
                      {dietaryFilters.map((filter) => (
                        <div key={filter.id} className="flex items-center space-x-3">
                          <Checkbox
                            id={filter.id}
                            checked={selectedDietary.includes(filter.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedDietary([...selectedDietary, filter.id])
                              } else {
                                setSelectedDietary(selectedDietary.filter((d) => d !== filter.id))
                              }
                            }}
                          />
                          <Label htmlFor={filter.id} className="flex items-center space-x-2 cursor-pointer">
                            <filter.icon className={`h-4 w-4 ${filter.color}`} />
                            <span>{filter.name}</span>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Categories */}
        <div className="flex space-x-3 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={`whitespace-nowrap h-12 px-6 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "hover:bg-orange-50 border-2"
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name} ({category.count})
            </Button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className={`group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden ${!item.available ? "opacity-60" : ""}`}
            >
              <CardContent className="p-0">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name[language]}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {item.popular && (
                      <Badge className="bg-orange-500 text-white font-semibold">🔥 {t("popular")}</Badge>
                    )}
                    {!item.available && <Badge variant="destructive">Indisponível</Badge>}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                    onClick={() => toggleFavorite(item.id)}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        favorites.includes(item.id) ? "text-red-500 fill-current" : "text-gray-600"
                      }`}
                    />
                  </Button>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-lg leading-tight">{item.name[language]}</h3>
                    <span className="text-2xl font-bold text-orange-600">{item.price} MT</span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description[language]}</p>

                  <div className="flex items-center justify-between mb-4">
                    {renderStars(item.rating)}
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Flame className="h-3 w-3" />
                        <span>
                          {item.calories} {t("calories")}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>
                          {item.prepTime} {t("minutes")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.dietary.slice(0, 2).map((diet) => (
                      <Badge key={diet} variant="secondary" className="text-xs">
                        {diet}
                      </Badge>
                    ))}
                    {item.dietary.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{item.dietary.length - 2} mais
                      </Badge>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <Link href={`/menu/${item.id}`} className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full hover:bg-orange-50 border-orange-200 bg-transparent"
                        disabled={!item.available}
                      >
                        {t("customize")}
                      </Button>
                    </Link>
                    <Button
                      onClick={() => handleAddToCart(item)}
                      disabled={!item.available}
                      className="px-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-500 text-xl mb-2">{t("noItemsFound")}</p>
            <p className="text-gray-400 mb-6">{t("tryAdjusting")}</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedDietary([])
                setSelectedCategory("all")
              }}
              className="border-orange-500 text-orange-600 hover:bg-orange-50"
            >
              {t("clearAllFilters")}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
