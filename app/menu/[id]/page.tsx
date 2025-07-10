"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  Plus,
  Minus,
  Clock,
  Flame,
  AlertTriangle,
  Leaf,
  Star,
  Heart,
  Share2,
  ShoppingCart,
} from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { useCartStore } from "@/lib/cart-store"

// Mock data - in real app this would come from API
const menuItem = {
  id: 1,
  name: "Grilled Chicken Bowl",
  description:
    "Tender grilled chicken breast served over a bed of fluffy quinoa with roasted seasonal vegetables and our signature tahini dressing. A perfect balance of protein, healthy carbs, and fresh flavors that will keep you energized throughout your day.",
  price: 45,
  image: "/images/grilled-chicken-bowl.jpg",
  category: "mains",
  dietary: ["gluten-free", "high-protein"],
  calories: 420,
  prepTime: 12,
  rating: 4.8,
  reviewCount: 124,
  ingredients: ["Chicken breast", "Quinoa", "Bell peppers", "Broccoli", "Tahini", "Lemon", "Olive oil", "Garlic"],
  allergens: ["sesame"],
  nutritionalInfo: {
    protein: "35g",
    carbs: "28g",
    fat: "18g",
    fiber: "6g",
    sodium: "480mg",
    sugar: "8g",
  },
  customizations: {
    size: [
      { id: "regular", name: "Regular", price: 0, description: "Perfect for a satisfying meal" },
      { id: "large", name: "Large", price: 8, description: "25% more food, great for sharing" },
    ],
    protein: [
      { id: "chicken", name: "Grilled Chicken", price: 0, description: "Lean and tender" },
      { id: "salmon", name: "Grilled Salmon", price: 12, description: "Rich in omega-3" },
      { id: "tofu", name: "Marinated Tofu", price: -5, description: "Plant-based protein" },
    ],
    extras: [
      { id: "avocado", name: "Avocado", price: 8, description: "Fresh sliced avocado" },
      { id: "cheese", name: "Feta Cheese", price: 6, description: "Creamy Mediterranean cheese" },
      { id: "nuts", name: "Mixed Nuts", price: 5, description: "Almonds, walnuts & pecans" },
      { id: "dressing", name: "Extra Dressing", price: 3, description: "More tahini goodness" },
    ],
    removals: [
      { id: "quinoa", name: "Remove Quinoa" },
      { id: "peppers", name: "Remove Bell Peppers" },
      { id: "broccoli", name: "Remove Broccoli" },
    ],
  },
}

export default function MenuItemPage() {
  const params = useParams()
  const router = useRouter()
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState("regular")
  const [selectedProtein, setSelectedProtein] = useState("chicken")
  const [selectedExtras, setSelectedExtras] = useState<string[]>([])
  const [selectedRemovals, setSelectedRemovals] = useState<string[]>([])
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [isFavorite, setIsFavorite] = useState(false)

  const addItem = useCartStore((state) => state.addItem)
  const cartItemCount = useCartStore((state) => state.getTotalItems())

  const calculatePrice = () => {
    let basePrice = menuItem.price

    // Add size price
    const sizeOption = menuItem.customizations.size.find((s) => s.id === selectedSize)
    if (sizeOption) basePrice += sizeOption.price

    // Add protein price
    const proteinOption = menuItem.customizations.protein.find((p) => p.id === selectedProtein)
    if (proteinOption) basePrice += proteinOption.price

    // Add extras price
    selectedExtras.forEach((extraId) => {
      const extra = menuItem.customizations.extras.find((e) => e.id === extraId)
      if (extra) basePrice += extra.price
    })

    return basePrice * quantity
  }

  const handleExtraToggle = (extraId: string) => {
    setSelectedExtras((prev) => (prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]))
  }

  const handleRemovalToggle = (removalId: string) => {
    setSelectedRemovals((prev) =>
      prev.includes(removalId) ? prev.filter((id) => id !== removalId) : [...prev, removalId],
    )
  }

  const handleAddToCart = () => {
    const customizations = {
      size: selectedSize,
      protein: selectedProtein,
      extras: selectedExtras,
      removals: selectedRemovals,
      specialInstructions: specialInstructions || undefined,
    }

    addItem({
      id: menuItem.id,
      name: menuItem.name,
      price: calculatePrice() / quantity,
      image: menuItem.image,
      quantity: quantity,
      customizations,
      basePrice: menuItem.price,
    })

    router.push("/cart")
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
          />
        ))}
        <span className="text-sm text-gray-600 ml-2">
          {rating} ({menuItem.reviewCount} reviews)
        </span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/menu">
                <Button variant="ghost" size="sm" className="hover:bg-orange-50">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Menu
                </Button>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">Customize Your Order</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={() => setIsFavorite(!isFavorite)}>
                <Heart className={`h-4 w-4 ${isFavorite ? "text-red-500 fill-current" : "text-gray-600"}`} />
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="h-4 w-4" />
              </Button>
              <Link href="/cart">
                <Button variant="outline" size="sm">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Cart ({cartItemCount})
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Image and Info */}
          <div className="space-y-6">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={menuItem.image || "/placeholder.svg"}
                    alt={menuItem.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {menuItem.dietary.map((diet) => (
                      <Badge key={diet} className="bg-white/90 text-gray-800 backdrop-blur-sm">
                        <Leaf className="h-3 w-3 mr-1" />
                        {diet}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">{menuItem.name}</h2>
                    {renderStars(menuItem.rating)}
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-orange-600">R{menuItem.price}</p>
                    <p className="text-sm text-gray-500">base price</p>
                  </div>
                </div>

                <p className="text-gray-700 text-lg leading-relaxed mb-8">{menuItem.description}</p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="bg-orange-100 p-3 rounded-full">
                      <Flame className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{menuItem.calories} calories</p>
                      <p className="text-sm text-gray-600">Per serving</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Clock className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{menuItem.prepTime} minutes</p>
                      <p className="text-sm text-gray-600">Prep time</p>
                    </div>
                  </div>
                </div>

                <Separator className="my-8" />

                {/* Nutritional Information */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Nutritional Information</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {Object.entries(menuItem.nutritionalInfo).map(([key, value]) => (
                      <div key={key} className="text-center p-4 bg-gray-50 rounded-lg">
                        <p className="text-2xl font-bold text-gray-900">{value}</p>
                        <p className="text-sm text-gray-600 capitalize">{key}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ingredients */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Ingredients</h3>
                  <div className="flex flex-wrap gap-2">
                    {menuItem.ingredients.map((ingredient) => (
                      <Badge key={ingredient} variant="outline" className="text-sm py-1 px-3">
                        {ingredient}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Allergens */}
                {menuItem.allergens.length > 0 && (
                  <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      <span className="font-bold text-yellow-800 text-lg">Allergen Information</span>
                    </div>
                    <p className="text-yellow-700">Contains: {menuItem.allergens.join(", ")}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Customization */}
          <div className="space-y-6">
            {/* Size Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Choose Size</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedSize} onValueChange={setSelectedSize}>
                  {menuItem.customizations.size.map((size) => (
                    <div
                      key={size.id}
                      className="flex items-center justify-between p-4 border-2 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <RadioGroupItem value={size.id} id={size.id} />
                        <div>
                          <Label htmlFor={size.id} className="font-semibold text-lg cursor-pointer">
                            {size.name}
                          </Label>
                          <p className="text-sm text-gray-600">{size.description}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-gray-700">
                        {size.price > 0 ? `+R${size.price}` : "Included"}
                      </span>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Protein Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Choose Protein</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedProtein} onValueChange={setSelectedProtein}>
                  {menuItem.customizations.protein.map((protein) => (
                    <div
                      key={protein.id}
                      className="flex items-center justify-between p-4 border-2 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <RadioGroupItem value={protein.id} id={protein.id} />
                        <div>
                          <Label htmlFor={protein.id} className="font-semibold text-lg cursor-pointer">
                            {protein.name}
                          </Label>
                          <p className="text-sm text-gray-600">{protein.description}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-gray-700">
                        {protein.price > 0
                          ? `+R${protein.price}`
                          : protein.price < 0
                            ? `R${protein.price}`
                            : "Included"}
                      </span>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Extras */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Add Extras</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {menuItem.customizations.extras.map((extra) => (
                    <div
                      key={extra.id}
                      className="flex items-center justify-between p-4 border-2 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <Checkbox
                          id={extra.id}
                          checked={selectedExtras.includes(extra.id)}
                          onCheckedChange={() => handleExtraToggle(extra.id)}
                        />
                        <div>
                          <Label htmlFor={extra.id} className="font-semibold text-lg cursor-pointer">
                            {extra.name}
                          </Label>
                          <p className="text-sm text-gray-600">{extra.description}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-gray-700">+R{extra.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Removals */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Remove Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {menuItem.customizations.removals.map((removal) => (
                    <div
                      key={removal.id}
                      className="flex items-center space-x-4 p-4 border-2 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <Checkbox
                        id={removal.id}
                        checked={selectedRemovals.includes(removal.id)}
                        onCheckedChange={() => handleRemovalToggle(removal.id)}
                      />
                      <Label htmlFor={removal.id} className="font-semibold text-lg cursor-pointer">
                        {removal.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Special Instructions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Special Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Any special requests or dietary notes..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="min-h-[100px] text-lg"
                />
              </CardContent>
            </Card>

            {/* Quantity and Add to Cart */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <Label className="text-xl font-semibold">Quantity</Label>
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="h-12 w-12"
                    >
                      <Minus className="h-5 w-5" />
                    </Button>
                    <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                    <Button variant="outline" size="lg" onClick={() => setQuantity(quantity + 1)} className="h-12 w-12">
                      <Plus className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 mb-8">
                  <div className="flex items-center justify-between text-2xl font-bold mb-2">
                    <span>Total Price:</span>
                    <span className="text-orange-600">R{calculatePrice()}</span>
                  </div>
                  <p className="text-gray-600">Estimated prep time: {menuItem.prepTime} minutes</p>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-lg hover:shadow-xl transition-all duration-300"
                  size="lg"
                >
                  Add to Cart - R{calculatePrice()}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
