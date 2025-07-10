"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Clock, CheckCircle, Star, RotateCcw, Bell, MapPin, ShoppingCart, Trash2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useCartStore } from "@/lib/cart-store"
import { useNotificationStore } from "@/lib/notification-store"

interface Order {
  id: string
  items: Array<{
    name: string
    quantity: number
    price: number
    image: string
    customizations?: string[]
  }>
  total: number
  status: "preparing" | "ready" | "completed" | "cancelled"
  orderTime: Date
  estimatedTime?: Date
  pickupTime?: Date
  queueNumber?: number
  rating?: number
}

const currentOrders: Order[] = [
  {
    id: "ORD-2024-001",
    items: [
      {
        name: "Grilled Chicken Bowl",
        quantity: 1,
        price: 53,
        image: "/images/grilled-chicken-bowl.jpg",
        customizations: ["Large size", "Extra avocado", "No quinoa"],
      },
      {
        name: "Green Smoothie",
        quantity: 1,
        price: 25,
        image: "/images/green-smoothie.jpg",
      },
    ],
    total: 78,
    status: "preparing",
    orderTime: new Date(Date.now() - 3 * 60 * 1000), // 3 minutes ago
    estimatedTime: new Date(Date.now() + 2 * 60 * 1000), // 2 minutes from now
    queueNumber: 3,
  },
]

const orderHistoryData: Order[] = [
  {
    id: "ORD-2024-002",
    items: [
      {
        name: "Veggie Wrap",
        quantity: 2,
        price: 32,
        image: "/images/veggie-wrap.jpg",
      },
    ],
    total: 64,
    status: "completed",
    orderTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    pickupTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 15 * 60 * 1000),
    rating: 5,
  },
  {
    id: "ORD-2024-003",
    items: [
      {
        name: "Pasta Combo",
        quantity: 1,
        price: 38,
        image: "/images/pasta-combo.jpg",
      },
      {
        name: "Fish & Chips",
        quantity: 1,
        price: 48,
        image: "/images/fish-chips.jpg",
      },
    ],
    total: 86,
    status: "completed",
    orderTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    pickupTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 18 * 60 * 1000),
    rating: 4,
  },
]

const getStatusColor = (status: Order["status"]) => {
  switch (status) {
    case "preparing":
      return "bg-blue-500"
    case "ready":
      return "bg-green-500"
    case "completed":
      return "bg-gray-500"
    case "cancelled":
      return "bg-red-500"
    default:
      return "bg-gray-500"
  }
}

const getStatusText = (status: Order["status"]) => {
  switch (status) {
    case "preparing":
      return "Preparing Your Order"
    case "ready":
      return "Ready for Pickup"
    case "completed":
      return "Order Completed"
    case "cancelled":
      return "Order Cancelled"
    default:
      return "Unknown Status"
  }
}

const getProgressValue = (status: Order["status"]) => {
  switch (status) {
    case "preparing":
      return 60
    case "ready":
      return 100
    case "completed":
      return 100
    case "cancelled":
      return 0
    default:
      return 0
  }
}

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [notifications, setNotifications] = useState(true)
  const cartItemCount = useCartStore((state) => state.getTotalItems())
  const { addNotification } = useNotificationStore()
  const [orderHistory, setOrderHistory] = useState<Order[]>(orderHistoryData)

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getTimeRemaining = (estimatedTime: Date) => {
    const now = new Date()
    const diff = estimatedTime.getTime() - now.getTime()
    const minutes = Math.max(0, Math.ceil(diff / (1000 * 60)))
    return minutes
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
        ))}
      </div>
    )
  }

  const clearOrderHistory = () => {
    setOrderHistory([])
    addNotification({
      title: "History Cleared",
      message: "Your order history has been cleared successfully.",
      type: "success",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="hover:bg-orange-50">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setNotifications(!notifications)}
                className={notifications ? "text-orange-600" : "text-gray-400"}
              >
                <Bell className="h-4 w-4" />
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
        <Tabs defaultValue="current" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 h-12">
            <TabsTrigger value="current" className="text-lg">
              Current Orders
            </TabsTrigger>
            <TabsTrigger value="history" className="text-lg">
              Order History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-8">
            {currentOrders.length === 0 ? (
              <Card className="text-center py-16">
                <CardContent>
                  <div className="text-6xl mb-6">📦</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">No Current Orders</h3>
                  <p className="text-gray-600 text-lg mb-8">You don't have any active orders right now.</p>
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
            ) : (
              currentOrders.map((order) => (
                <Card key={order.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center space-x-3 text-xl">
                          <span>Order #{order.id.split("-")[2]}</span>
                          <Badge className={`${getStatusColor(order.status)} text-white font-semibold px-3 py-1`}>
                            {getStatusText(order.status)}
                          </Badge>
                        </CardTitle>
                        <p className="text-gray-600 mt-2">Ordered at {formatTime(order.orderTime)}</p>
                      </div>
                      {order.queueNumber && (
                        <div className="text-center bg-white rounded-xl p-4 shadow-sm">
                          <div className="text-3xl font-bold text-blue-600">#{order.queueNumber}</div>
                          <div className="text-sm text-gray-600 font-medium">Queue Number</div>
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="p-8">
                    {/* Progress Section */}
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-semibold text-gray-800 text-lg">Order Progress</span>
                        {order.estimatedTime && (
                          <div className="flex items-center space-x-2 text-orange-600 font-semibold">
                            <Clock className="h-4 w-4" />
                            <span>{getTimeRemaining(order.estimatedTime)} min remaining</span>
                          </div>
                        )}
                      </div>
                      <Progress value={getProgressValue(order.status)} className="h-3 mb-3" />
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>Order Placed</span>
                        <span>Preparing</span>
                        <span>Ready for Pickup</span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-4 mb-8">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-semibold text-lg">{item.name}</span>
                              <Badge variant="outline">x{item.quantity}</Badge>
                            </div>
                            {item.customizations && (
                              <div className="text-sm text-gray-600">{item.customizations.join(", ")}</div>
                            )}
                          </div>
                          <span className="font-bold text-lg">R{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Pickup Location */}
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <MapPin className="h-4 w-4 text-green-600" />
                        <span className="font-semibold text-green-800">Pickup Location</span>
                      </div>
                      <p className="text-green-700">Main Canteen - Counter 2</p>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t-2">
                      <div className="text-2xl font-bold text-gray-900">Total: R{order.total}</div>
                      <div className="flex space-x-3">
                        {order.status === "ready" && (
                          <Button size="lg" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Confirm Pickup
                          </Button>
                        )}
                        {order.status === "preparing" && (
                          <Button variant="outline" size="lg">
                            <Clock className="h-4 w-4 mr-2" />
                            Track Order
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Order History</h2>
              {orderHistory.length > 0 && (
                <Button
                  variant="outline"
                  onClick={clearOrderHistory}
                  className="text-red-600 hover:bg-red-50 border-red-200 bg-transparent"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear History
                </Button>
              )}
            </div>
            {orderHistory.length === 0 ? (
              <Card className="text-center py-16">
                <CardContent>
                  <div className="text-6xl mb-6">📋</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">No Order History</h3>
                  <p className="text-gray-600 text-lg mb-8">Your past orders will appear here.</p>
                  <Link href="/menu">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                    >
                      Place Your First Order
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              orderHistory.map((order) => (
                <Card key={order.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-bold mb-2">Order #{order.id.split("-")[2]}</h3>
                        <p className="text-gray-600">{formatDate(order.orderTime)}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="mb-3 text-sm px-3 py-1">
                          {getStatusText(order.status)}
                        </Badge>
                        {order.rating && (
                          <div className="flex items-center justify-end space-x-2">
                            {renderStars(order.rating)}
                            <span className="text-sm text-gray-600">({order.rating}/5)</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                              <Image
                                src={item.image || "/placeholder.svg"}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <span className="font-medium">
                              {item.name} x{item.quantity}
                            </span>
                          </div>
                          <span className="font-semibold">R{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t-2">
                      <div className="text-xl font-bold">Total: R{order.total}</div>
                      <div className="flex space-x-3">
                        <Button variant="outline">
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Reorder
                        </Button>
                        {!order.rating && (
                          <Button variant="outline">
                            <Star className="h-4 w-4 mr-2" />
                            Rate Order
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
