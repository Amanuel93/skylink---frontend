// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Badge } from "@/components/ui/badge"
// import { useAppDispatch, useAppSelector } from "@/lib/hooks"
// import { updatePlan } from "@/lib/features/plans/plansSlice"
// import { Check, ChevronLeft, ChevronRight, Save } from "lucide-react"
// import Link from "next/link"

// interface EditPlanProps {
//   planId: string
// }

// export function EditPlan({ planId }: EditPlanProps) {
//   const router = useRouter()
//   const dispatch = useAppDispatch()
//   const { plans } = useAppSelector((state) => state.plans)

//   const plan = plans.find((p) => p.id === planId)

//   const [currentStep, setCurrentStep] = useState(1)
//   const [isLoading, setIsLoading] = useState(false)
//   const [formData, setFormData] = useState({
//     name: "",
//     type: "Subscription",
//     description: "",
//     price: "",
//     currency: "USD",
//     billing: "Monthly",
//   })

//   useEffect(() => {
//     if (plan) {
//       setFormData({
//         name: plan.name,
//         type: plan.type,
//         description: plan.description || "",
//         price: plan.price.toString(),
//         currency: "USD",
//         billing: plan.billing,
//       })
//     }
//   }, [plan])

//   if (!plan) {
//     return (
//       <div className="p-4 lg:p-6">
//         <div className="text-center">
//           <h2 className="text-xl font-semibold text-gray-900">Plan not found</h2>
//           <Button asChild className="mt-4">
//             <Link href="/dashboard">Back to Dashboard</Link>
//           </Button>
//         </div>
//       </div>
//     )
//   }

//   const handleStep1Submit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setIsLoading(true)

//     try {
//       // Simulate API call for plan details
//       await new Promise((resolve) => setTimeout(resolve, 1000))

//       const updatedPlan = {
//         ...plan,
//         name: formData.name,
//         type: formData.type as "Subscription" | "One-time",
//         price: Number.parseInt(formData.price),
//         billing: formData.billing as "Monthly" | "Yearly",
//         description: formData.description,
//       }

//       dispatch(updatePlan(updatedPlan))
//       setCurrentStep(2)
//     } catch (error) {
//       console.error("Failed to update plan:", error)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const handleInputChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }))
//   }

//   const handleFinish = () => {
//     router.push("/dashboard")
//   }

//   const steps = [
//     { number: 1, title: "Plan Details", description: "Basic information and pricing" },
//     { number: 2, title: "Features", description: "Configure plan features" },
//   ]

//   return (
//     <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Edit Plan</h2>
//           <p className="text-gray-600 mt-1 text-sm lg:text-base">Update your subscription plan in two steps</p>
//         </div>
//         <Button variant="ghost" size="sm" asChild>
//           <Link href="/dashboard" className="flex items-center gap-2">
//             <ChevronLeft className="w-4 h-4" />
//             Back to Dashboard
//           </Link>
//         </Button>
//       </div>

//       {/* Progress Steps */}
//       <Card>
//         <CardContent className="p-4 lg:p-6">
//           <div className="flex items-center justify-between">
//             {steps.map((step, index) => (
//               <div key={step.number} className="flex items-center">
//                 <div className="flex items-center">
//                   <div
//                     className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
//                       step.number <= currentStep ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
//                     }`}
//                   >
//                     {step.number < currentStep ? <Check className="w-4 h-4" /> : step.number}
//                   </div>
//                   <div className="ml-3 hidden sm:block">
//                     <div className="text-sm font-medium text-gray-900">{step.title}</div>
//                     <div className="text-xs text-gray-500">{step.description}</div>
//                   </div>
//                 </div>
//                 {index < steps.length - 1 && <div className="flex-1 mx-4 h-px bg-gray-200 hidden sm:block" />}
//               </div>
//             ))}
//           </div>
//         </CardContent>
//       </Card>

//       {/* Step Content */}
//       {currentStep === 1 && (
//         <form onSubmit={handleStep1Submit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2 space-y-6">
//             {/* Plan Details */}
//             <Card>
//               <CardHeader>
//                 <CardTitle>Plan Details</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="name">Plan Name *</Label>
//                     <Input
//                       id="name"
//                       value={formData.name}
//                       onChange={(e) => handleInputChange("name", e.target.value)}
//                       placeholder="Basic Plan"
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="type">Plan Type *</Label>
//                     <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
//                       <SelectTrigger>
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="Subscription">Subscription</SelectItem>
//                         <SelectItem value="One-time">One-time</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="description">Description</Label>
//                   <Textarea
//                     id="description"
//                     value={formData.description}
//                     onChange={(e) => handleInputChange("description", e.target.value)}
//                     placeholder="Perfect for small teams getting started with our platform. Includes essential features and basic support."
//                     rows={3}
//                   />
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Pricing */}
//             <Card>
//               <CardHeader>
//                 <CardTitle>Pricing</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="price">Price *</Label>
//                     <Input
//                       id="price"
//                       type="number"
//                       value={formData.price}
//                       onChange={(e) => handleInputChange("price", e.target.value)}
//                       placeholder="49"
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="currency">Currency</Label>
//                     <Select value={formData.currency} onValueChange={(value) => handleInputChange("currency", value)}>
//                       <SelectTrigger>
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="USD">USD</SelectItem>
//                         <SelectItem value="EUR">EUR</SelectItem>
//                         <SelectItem value="GBP">GBP</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="billing">Billing Cycle *</Label>
//                     <Select value={formData.billing} onValueChange={(value) => handleInputChange("billing", value)}>
//                       <SelectTrigger>
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="Monthly">Monthly</SelectItem>
//                         <SelectItem value="Yearly">Yearly</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <div className="flex justify-end">
//               <Button type="submit" disabled={isLoading} className="flex items-center gap-2">
//                 {isLoading ? "Saving..." : "Save & Continue"}
//                 <ChevronRight className="w-4 h-4" />
//               </Button>
//             </div>
//           </div>

//           {/* Plan Preview */}
//           <div>
//             <Card>
//               <CardHeader>
//                 <CardTitle>{formData.name || "Plan Name"}</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="text-center">
//                   <div className="text-2xl font-bold">
//                     ${formData.price || "0"}
//                     <span className="text-base font-normal text-gray-600">/{formData.billing.toLowerCase()}</span>
//                   </div>
//                   <Badge variant="outline" className="mt-2">
//                     {formData.type}
//                   </Badge>
//                   <p className="text-sm text-gray-600 mt-3">{formData.description || "Add a description..."}</p>
//                 </div>

//                 <div className="pt-4 border-t">
//                   <p className="text-sm text-gray-500 text-center">Features will be configured in the next step</p>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </form>
//       )}

//       {currentStep === 2 && (
//         <div className="space-y-6">
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center justify-between">
//                 <span>Configure Features</span>
//                 <Badge variant="outline">Step 2 of 2</Badge>
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-center py-8">
//                 <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto flex items-center justify-center mb-4">
//                   <Save className="w-8 h-8 text-blue-600" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">Plan Details Saved Successfully!</h3>
//                 <p className="text-gray-600 mb-6">
//                   Now you can configure the features for this plan. This will use a separate endpoint for feature
//                   management.
//                 </p>
//                 <div className="flex flex-col sm:flex-row gap-3 justify-center">
//                   <Button variant="outline" onClick={() => setCurrentStep(1)} className="flex items-center gap-2">
//                     <ChevronLeft className="w-4 h-4" />
//                     Back to Plan Details
//                   </Button>
//                   <Button asChild className="flex items-center gap-2">
//                     <Link href={`/dashboard/plan/${planId}/assign-features`}>
//                       Configure Features
//                       <ChevronRight className="w-4 h-4" />
//                     </Link>
//                   </Button>
//                   <Button variant="ghost" onClick={handleFinish}>
//                     Skip & Finish
//                   </Button>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       )}
//     </div>
//   )
// }


"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { updatePlan } from "@/lib/features/plans/plansSlice"
import { Check, ChevronLeft, ChevronRight, Save } from "lucide-react"
import Link from "next/link"

interface EditPlanProps {
  planId: string
}

export function EditPlan({ planId }: EditPlanProps) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { plans } = useAppSelector((state) => state.plans)

  // planId from URL is string — convert to number because Plan.id is a number
  const planIdNumber = Number.parseInt(planId, 10)
  const plan = plans.find((p) => p.id === planIdNumber)

  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    type: "Subscription", // UI-only
    description: "",
    // keep as string for controlled input, convert to number on submit
    price: "",
    currency: "USD",
    billing: "Monthly", // UI-only representation of billing_cycle
  })

  useEffect(() => {
    if (plan) {
      const billingUi: "Monthly" | "Yearly" = plan.billing_cycle
        ? plan.billing_cycle.toLowerCase().includes("year")
          ? "Yearly"
          : "Monthly"
        : "Monthly"

      // If backend has a type field, you'll need to add it to Plan; otherwise keep UI default
      const maybeType = (plan as any).type ?? "Subscription"

      setFormData({
        name: plan.name,
        type: maybeType,
        description: plan.description ?? "",
        price: plan.price !== undefined && plan.price !== null ? String(plan.price) : "",
        currency: "USD",
        billing: billingUi,
      })
    }
  }, [plan])

  if (!plan) {
    return (
      <div className="p-4 lg:p-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">Plan not found</h2>
          <Button asChild className="mt-4">
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    )
  }

  const handleStep1Submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // simulate API call
      await new Promise((r) => setTimeout(r, 800))

      // Convert price to number to match backend's request shape
      const priceNumber = formData.price ? parseFloat(formData.price) : 0

      const updatedPlan = {
        ...plan,
        name: formData.name,
        description: formData.description,
        // price MUST be a number in your API
        price: priceNumber,
        // map UI billing to backend billing_cycle (lowercase)
        billing_cycle: formData.billing.toLowerCase() === "yearly" ? "yearly" : "monthly",
      }

      // dispatch the updated plan (shape now matches the Plan interface)
      dispatch(updatePlan(updatedPlan))
      setCurrentStep(2)
    } catch (err) {
      console.error("Failed to update plan:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFinish = () => {
    router.push("/dashboard")
  }

  const steps = [
    { number: 1, title: "Plan Details", description: "Basic information and pricing" },
    { number: 2, title: "Features", description: "Configure plan features" },
  ]

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Edit Plan</h2>
          <p className="text-gray-600 mt-1 text-sm lg:text-base">Update your subscription plan in two steps</p>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard" className="flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step.number <= currentStep ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {step.number < currentStep ? <Check className="w-4 h-4" /> : step.number}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <div className="text-sm font-medium text-gray-900">{step.title}</div>
                    <div className="text-xs text-gray-500">{step.description}</div>
                  </div>
                </div>
                {index < steps.length - 1 && <div className="flex-1 mx-4 h-px bg-gray-200 hidden sm:block" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      {currentStep === 1 && (
        <form onSubmit={handleStep1Submit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Plan Details */}
            <Card>
              <CardHeader>
                <CardTitle>Plan Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Plan Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Basic Plan"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Plan Type *</Label>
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price *</Label>
                    <Input
                      id="price"
                      type="number"
                      value={formData.price}
                      onChange={(e) => handleInputChange("price", e.target.value)}
                      placeholder="49.99"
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
                    <Label htmlFor="billing">Billing Cycle *</Label>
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

            <div className="flex justify-end">
              <Button type="submit" disabled={isLoading} className="flex items-center gap-2">
                {isLoading ? "Saving..." : "Save & Continue"}
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Plan Preview */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>{formData.name || "Plan Name"}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    ${formData.price || "0"}
                    <span className="text-base font-normal text-gray-600">/{formData.billing.toLowerCase()}</span>
                  </div>
                  <Badge variant="outline" className="mt-2">
                    {formData.type}
                  </Badge>
                  <p className="text-sm text-gray-600 mt-3">{formData.description || "Add a description..."}</p>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500 text-center">Features will be configured in the next step</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </form>
      )}

      {currentStep === 2 && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Configure Features</span>
                <Badge variant="outline">Step 2 of 2</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto flex items-center justify-center mb-4">
                  <Save className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Plan Details Saved Successfully!</h3>
                <p className="text-gray-600 mb-6">
                  Now you can configure the features for this plan. This will use a separate endpoint for feature
                  management.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="outline" onClick={() => setCurrentStep(1)} className="flex items-center gap-2">
                    <ChevronLeft className="w-4 h-4" />
                    Back to Plan Details
                  </Button>
                  <Button asChild className="flex items-center gap-2">
                    <Link href={`/dashboard/plan/${planId}/assign-features`}>
                      Configure Features
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button variant="ghost" onClick={handleFinish}>
                    Skip & Finish
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
