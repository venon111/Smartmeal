"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  Clock,
  CreditCard,
  Smartphone,
  Banknote,
  ShoppingCart,
  MapPin,
  User,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useCartStore } from "@/lib/cart-store"
import { useRouter } from "next/navigation"
import { useNotificationStore } from "@/lib/notification-store"

export default function CartPage() {
  const router = useRouter()
  const { items, updateQuantity, removeItem, clearCart, getTotalPrice, getTotalItems } = useCartStore()
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [deliveryTime, setDeliveryTime] = useState("asap")
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    studentId: "",
    phone: "",
  })

  const { addNotification } = useNotificationStore()

  const deliveryFee = 0 // Free delivery for university canteen
  const serviceFee = Math.round(getTotalPrice() * 0.05) // 5% service fee
  const totalAmount = getTotalPrice() + deliveryFee + serviceFee

  const handleQuantityChange = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(itemId)
    } else {
      updateQuantity(itemId, newQuantity)
    }
  }

  const handleCheckout = () => {
    // In a real app, this would process the payment and create the order
    console.log("Processing order:", {
      items,
      customerInfo,
      paymentMethod,
      deliveryTime,
      specialInstructions,
      total: totalAmount,
    })

    // Add order confirmation notification
    addNotification({
      title: "Order Placed Successfully! 🎉",
      message: `Your order for R${totalAmount} has been placed. Estimated prep time: 8-12 minutes.`,
      type: "success",
    })

    // Simulate order ready notification after 8 minutes
    setTimeout(
      () => {
        addNotification({
          title: "Order Ready for Pickup! 🍽️",
          message: "Your order is ready at Counter 2. Please collect within 10 minutes.",
          type: "success",
        })
      },
      8 * 60 * 1000,
    ) // 8 minutes

    // Clear cart and redirect to orders page
    clearCart()
    router.push("/orders")
  }

  const formatCustomizations = (customizations: any) => {
    if (!customizations) return []

    const formatted = []
    if (customizations.size && customizations.size !== "regular") {
      formatted.push(`${customizations.size} size`)
    }
    if (customizations.protein && customizations.protein !== "chicken") {
      formatted.push(customizations.protein)
    }
    if (customizations.extras && customizations.extras.length > 0) {
      formatted.push(...customizations.extras.map((extra: string) => `+${extra}`))
    }
    if (customizations.removals && customizations.removals.length > 0) {
      formatted.push(...customizations.removals.map((removal: string) => `No ${removal.replace("Remove ", "")}`))
    }

    return formatted
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white/95 backdrop-blur-md shadow-sm border-b sticky top-0 z-40">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center space-x-4">
              <Link href="/menu">
                <Button variant="ghost" size="sm" className="hover:bg-orange-50">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Menu
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 py-16">
          <Card className="text-center py-16">
            <CardContent>
              <div className="text-6xl mb-6">🛒</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
              <p className="text-gray-600 text-lg mb-8">Add some delicious items from our menu to get started!</p>
              <Link href="/menu">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                >
                  Browse Menu
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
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
              <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            </div>
            <Badge className="bg-orange-100 text-orange-800 text-lg px-4 py-2">
              {getTotalItems()} {getTotalItems() === 1 ? "item" : "items"}
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl">Order Items</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearCart}
                  className="text-red-600 hover:bg-red-50 bg-transparent"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Cart
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {items.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg text-gray-900 mb-1">{item.name}</h3>

                      {/* Customizations */}
                      {item.customizations && formatCustomizations(item.customizations).length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {formatCustomizations(item.customizations).map((custom, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {custom}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Special Instructions */}
                      {item.customizations?.specialInstructions && (
                        <p className="text-sm text-gray-600 italic mb-2">
                          Note: {item.customizations.specialInstructions}
                        </p>
                      )}

                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-orange-600">R{item.price}</span>

                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="font-semibold text-lg w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            className="text-red-600 hover:bg-red-50 ml-2"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Customer Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="studentId">Student ID</Label>
                    <Input
                      id="studentId"
                      placeholder="e.g., 2024001234"
                      value={customerInfo.studentId}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, studentId: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="e.g., 081 234 5678"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Delivery Options */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Pickup Time</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={deliveryTime} onValueChange={setDeliveryTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose pickup time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asap">As soon as possible (15-20 min)</SelectItem>
                    <SelectItem value="30min">In 30 minutes</SelectItem>
                    <SelectItem value="1hour">In 1 hour</SelectItem>
                    <SelectItem value="custom">Custom time</SelectItem>
                  </SelectContent>
                </Select>

                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="h-4 w-4 text-green-600" />
                    <span className="font-semibold text-green-800">Pickup Location</span>
                  </div>
                  <p className="text-green-700">Main Canteen - Counter 2</p>
                  <p className="text-sm text-green-600">Ground floor, next to the beverage station</p>
                </div>
              </CardContent>
            </Card>

            {/* Special Instructions */}
            <Card>
              <CardHeader>
                <CardTitle>Special Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Any special requests for your order..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="min-h-[100px]"
                />
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>R{getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service Fee</span>
                    <span>R{serviceFee}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Delivery Fee</span>
                    <span>{deliveryFee === 0 ? "FREE" : `R${deliveryFee}`}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-orange-600">R{totalAmount}</span>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Payment Method</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        id="card"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <CreditCard className="h-5 w-5 text-blue-600" />
                      <label htmlFor="card" className="flex-1 cursor-pointer">
                        Credit/Debit Card
                      </label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        id="mobile"
                        name="payment"
                        value="mobile"
                        checked={paymentMethod === "mobile"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <Smartphone className="h-5 w-5 text-green-600" />
                      <label htmlFor="mobile" className="flex-1 cursor-pointer">
                        Mobile Payment
                      </label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        id="cash"
                        name="payment"
                        value="cash"
                        checked={paymentMethod === "cash"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <Banknote className="h-5 w-5 text-orange-600" />
                      <label htmlFor="cash" className="flex-1 cursor-pointer">
                        Pay on Pickup
                      </label>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                  disabled={!customerInfo.name || !customerInfo.studentId || !customerInfo.phone}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Place Order - R{totalAmount}
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  By placing this order, you agree to our terms and conditions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
