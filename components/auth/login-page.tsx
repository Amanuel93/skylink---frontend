"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { loginAsync, clearError } from "@/lib/features/auth/authSlice"

export function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const dispatch = useAppDispatch()
  const { isLoading, error } = useAppSelector((state) => state.auth)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Clear any previous errors
    dispatch(clearError())

    try {
      const result = await dispatch(loginAsync({ email, password }))

      if (loginAsync.fulfilled.match(result)) {
        router.push("/dashboard")
      }
      // Error handling is done automatically by the async thunk
    } catch (err) {
      // Additional error handling if needed
      console.error("Login error:", err)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
        <h1 className="text-base sm:text-lg font-medium text-gray-900">WebFlow Solutions - Login Page</h1>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Card className="w-full max-w-sm sm:max-w-md bg-white shadow-sm">
          <CardHeader className="text-center pb-4 sm:pb-6 px-4 sm:px-6">
            <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-lg mb-3 sm:mb-4 flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-sm"></div>
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Welcome Back !</h2>
          </CardHeader>

          <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 sm:h-11"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-10 sm:h-11"
                  required
                />
              </div>

              {error && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200">{error}</div>
              )}

              <Button
                type="submit"
                className="w-full h-10 sm:h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
