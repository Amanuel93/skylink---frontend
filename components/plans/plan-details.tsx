"use client"

import { cn } from "@/lib/utils"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"
import { useAppSelector } from "@/lib/hooks"
import Link from "next/link"

interface PlanDetailsProps {
  planId: string
}

export function PlanDetails({ planId }: PlanDetailsProps) {
  const router = useRouter()
  const { plans } = useAppSelector((state) => state.plans)
  const { features } = useAppSelector((state) => state.features)

  const plan = plans.find((p) => p.id === planId)
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(plan?.features || [])

  if (!plan) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">Plan not found</h2>
          <Button asChild className="mt-4">
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    )
  }

  const handleFeatureToggle = (featureName: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureName) ? prev.filter((f) => f !== featureName) : [...prev, featureName],
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Plan
        </Button>
        <div>
          <p className="text-sm text-gray-600">Assign and configure features for Premium Plan</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Available Features */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Available Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {features.map((feature) => {
                const isSelected = selectedFeatures.includes(feature.name)
                return (
                  <div key={feature.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <Checkbox
                      id={feature.id}
                      checked={isSelected}
                      onCheckedChange={() => handleFeatureToggle(feature.name)}
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <label htmlFor={feature.id} className="font-medium text-gray-900 cursor-pointer">
                          {feature.name}
                        </label>
                        <Badge variant="secondary" className="text-xs">
                          {feature.type}
                        </Badge>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            feature.category === "Configurable" && "border-blue-200 text-blue-700 bg-blue-50",
                            feature.category === "Boolean" && "border-green-200 text-green-700 bg-green-50",
                            feature.category === "Enable/Disable" && "border-purple-200 text-purple-700 bg-purple-50",
                          )}
                        >
                          {feature.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                      {feature.defaultValue && (
                        <p className="text-xs text-gray-500">Default: {String(feature.defaultValue)}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>

        {/* Plan Summary */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Price:</span>
                  <span className="font-medium">
                    ${plan.price}/{plan.billing.toLowerCase()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Users:</span>
                  <span className="font-medium">{plan.users}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Status:</span>
                  <Badge variant={plan.status === "Active" ? "default" : "secondary"}>{plan.status}</Badge>
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium text-gray-900 mb-2">Selected Features ({selectedFeatures.length})</h4>
                <div className="space-y-1">
                  {selectedFeatures.map((featureName) => (
                    <div key={featureName} className="text-sm text-gray-600">
                      • {featureName}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 space-y-2">
                <Button className="w-full">Save Changes</Button>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href={`/dashboard/edit-plan/${plan.id}`}>Edit Plan Details</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
