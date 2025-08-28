"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
  {
    id: "basic",
    name: "Basic Plan",
    price: 9,
    period: "month",
    description: "Perfect for individuals getting started",
    features: ["Up to 5 projects", "Basic support", "1GB storage", "Email notifications", "Basic analytics"],
    buttonText: "Get Started",
    buttonVariant: "outline" as const,
  },
  {
    id: "premium",
    name: "Premium Plan",
    price: 29,
    period: "month",
    description: "Best for growing businesses",
    features: [
      "Unlimited projects",
      "Priority support",
      "10GB storage",
      "Advanced notifications",
      "Advanced analytics",
      "Team collaboration",
      "Custom integrations",
    ],
    buttonText: "Get Started",
    buttonVariant: "default" as const,
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise Plan",
    price: 99,
    period: "month",
    description: "For large organizations",
    features: [
      "Unlimited everything",
      "24/7 dedicated support",
      "100GB storage",
      "Custom notifications",
      "Enterprise analytics",
      "Advanced team features",
      "Custom integrations",
      "SLA guarantee",
      "On-premise deployment",
    ],
    buttonText: "Get Started",
    buttonVariant: "outline" as const,
  },
]

export function PlansOverview() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 lg:space-y-4">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Plans Overview</h2>
        <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
          Choose the perfect plan for your needs
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={cn("relative h-full flex flex-col", plan.popular && "border-blue-500 shadow-lg md:scale-105")}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                <Badge className="bg-blue-600 text-white text-xs sm:text-sm">Most Popular</Badge>
              </div>
            )}

            <CardHeader className="text-center pb-4 sm:pb-6 flex-shrink-0">
              <CardTitle className="text-lg sm:text-xl font-semibold">{plan.name}</CardTitle>
              <div className="mt-3 sm:mt-4">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-bold">${plan.price}</span>
                <span className="text-gray-600 text-sm sm:text-base">/{plan.period}</span>
              </div>
              <p className="text-gray-600 mt-2 text-sm sm:text-base px-2">{plan.description}</p>
            </CardHeader>

            <CardContent className="space-y-4 sm:space-y-6 flex-1 flex flex-col">
              <ul className="space-y-2 sm:space-y-3 flex-1">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 sm:gap-3">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-gray-700 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  "w-full h-10 sm:h-11 text-sm sm:text-base mt-auto",
                  plan.buttonVariant === "default"
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "bg-gray-900 hover:bg-gray-800 text-white",
                )}
                variant={plan.buttonVariant}
              >
                {plan.buttonText}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
