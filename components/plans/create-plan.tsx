"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAppDispatch } from "@/lib/hooks"
import { addPlan } from "@/lib/features/plans/plansSlice"

export function CreatePlan() {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [formData, setFormData] = useState({
    name: "",
    type: "Subscription",
    description: "",
    price: "",
    currency: "USD",
    billing: "Monthly",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newPlan = {
      id: Date.now().toString(),
      name: formData.name,
      type: formData.type as "Subscription" | "One-time",
      price: Number.parseInt(formData.price),
      billing: formData.billing as "Monthly" | "Yearly",
      users: "1-5",
      status: "Draft" as const,
      features: [],
      created: new Date().toISOString().split("T")[0],
      description: formData.description,
    }

    dispatch(addPlan(newPlan))
    router.push("/dashboard")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Create Plan</h2>
        <p className="text-gray-600 mt-1">Update your subscription plan details</p>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Plan Details */}
          <Card>
            <CardHeader>
              <CardTitle>Plan Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Plan Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Basic Plan"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Plan Type</Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Subscription">Subscription</SelectItem>
                      <SelectItem value="One-time">One-time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Perfect for small teams getting started with our platform. Includes essential features and basic support."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                    placeholder="49"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select value={formData.currency} onValueChange={(value) => handleInputChange("currency", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing">Billing Cycle</Label>
                  <Select value={formData.billing} onValueChange={(value) => handleInputChange("billing", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Plan Preview */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Plan Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <h3 className="font-semibold text-lg">{formData.name || "Plan Name"}</h3>
                <div className="mt-2">
                  <span className="text-2xl font-bold">${formData.price || "0"}</span>
                  <span className="text-gray-600">/{formData.billing.toLowerCase()}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {formData.description || "Plan description will appear here"}
                </p>
              </div>

              <div className="pt-4 border-t space-y-2">
                <Button type="submit" className="w-full">
                  Create Plan
                </Button>
                <Button type="button" variant="outline" className="w-full bg-transparent" onClick={() => router.back()}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  )
}
