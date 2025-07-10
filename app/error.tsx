"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-0">
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 p-4 rounded-full">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Oops! Something went wrong</CardTitle>
          <p className="text-gray-600 mt-2">We're sorry, but there was an error loading the page.</p>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-700 font-medium mb-2">Error Details:</p>
            <p className="text-xs text-gray-600 font-mono bg-white p-2 rounded border">
              {error.message || "Unknown error occurred"}
            </p>
          </div>

          <div className="flex flex-col space-y-3">
            <Button
              onClick={reset}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>

            <Link href="/" className="w-full">
              <Button
                variant="outline"
                className="w-full border-orange-500 text-orange-600 hover:bg-orange-50 bg-transparent"
              >
                <Home className="h-4 w-4 mr-2" />
                Go Home
              </Button>
            </Link>
          </div>

          <div className="text-center pt-4">
            <p className="text-xs text-gray-500">
              If this problem persists, please try refreshing your browser or clearing your cache.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
