// "use client"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Badge } from "@/components/ui/badge"
// import { Textarea } from "@/components/ui/textarea"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { useAppSelector, useAppDispatch } from "@/lib/hooks"
// import { updatePlanFeatures } from "@/lib/features/plans/plansSlice"
// import { ArrowLeft, Save, Settings2 } from "lucide-react"
// import Link from "next/link"
// import type { PlanFeature } from "@/lib/types"

// interface AssignFeaturesProps {
//   planId: string
// }

// export function AssignFeatures({ planId }: AssignFeaturesProps) {
//   const router = useRouter()
//   const dispatch = useAppDispatch()
//   const { plans } = useAppSelector((state) => state.plans)
//   const { features } = useAppSelector((state) => state.features)

//   const plan = plans.find((p) => p.id === planId)
//   const [planFeatures, setPlanFeatures] = useState<PlanFeature[]>([])
//   const [isLoading, setIsLoading] = useState(false)

//   useEffect(() => {
//     if (plan) {
//       setPlanFeatures(plan.features)
//     }
//   }, [plan])

//   const handleFeatureToggle = (featureId: string, enabled: boolean) => {
//     if (enabled) {
//       // Add feature to plan
//       const feature = features.find((f) => f.id === featureId)
//       if (feature) {
//         const newPlanFeature: PlanFeature = {
//           id: `pf_${planId}_${featureId}_${Date.now()}`,
//           planId,
//           featureId,
//           feature_key: feature.feature_key,
//           enable: true,
//           limit_value: feature.limit_value,
//           limit_unit: feature.limit_unit,
//         }
//         setPlanFeatures([...planFeatures, newPlanFeature])
//       }
//     } else {
//       // Remove feature from plan
//       setPlanFeatures(planFeatures.filter((pf) => pf.featureId !== featureId))
//     }
//   }

//   const handleFeatureUpdate = (planFeatureId: string, updates: Partial<PlanFeature>) => {
//     setPlanFeatures(planFeatures.map((pf) => (pf.id === planFeatureId ? { ...pf, ...updates } : pf)))
//   }

//   const handleSave = async () => {
//     setIsLoading(true)
//     try {
//       // Simulate API call
//       await new Promise((resolve) => setTimeout(resolve, 1000))

//       dispatch(updatePlanFeatures({ planId, features: planFeatures }))
//       router.push("/dashboard")
//     } catch (error) {
//       console.error("Failed to save features:", error)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const isFeatureAssigned = (featureId: string) => {
//     return planFeatures.some((pf) => pf.featureId === featureId)
//   }

//   const getPlanFeature = (featureId: string) => {
//     return planFeatures.find((pf) => pf.featureId === featureId)
//   }

//   if (!plan) {
//     return <div className="p-6">Plan not found</div>
//   }

//   return (
//     <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div className="flex items-center gap-4">
//           <Button variant="ghost" size="sm" asChild>
//             <Link href="/dashboard" className="flex items-center gap-2">
//               <ArrowLeft className="w-4 h-4" />
//               Back to Plan
//             </Link>
//           </Button>
//           <div>
//             <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Assign Features</h2>
//             <p className="text-gray-600 text-sm lg:text-base">Configure features for {plan.name}</p>
//           </div>
//         </div>
//         <Button onClick={handleSave} disabled={isLoading} className="flex items-center gap-2">
//           <Save className="w-4 h-4" />
//           {isLoading ? "Saving..." : "Save Changes"}
//         </Button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Available Features */}
//         <div className="lg:col-span-2 space-y-4">
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Settings2 className="w-5 h-5" />
//                 Available Features
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-6">
//               {features.map((feature) => {
//                 const isAssigned = isFeatureAssigned(feature.id)
//                 const planFeature = getPlanFeature(feature.id)

//                 return (
//                   <div key={feature.id} className="border rounded-lg p-4 space-y-4">
//                     <div className="flex items-start justify-between">
//                       <div className="flex items-start gap-3">
//                         <Checkbox
//                           checked={isAssigned}
//                           onCheckedChange={(checked) => handleFeatureToggle(feature.id, checked as boolean)}
//                         />
//                         <div className="space-y-1">
//                           <div className="flex items-center gap-2">
//                             <h4 className="font-medium">{feature.name}</h4>
//                             <Badge variant="outline" className="text-xs">
//                               {feature.type}
//                             </Badge>
//                             <Badge variant="secondary" className="text-xs">
//                               {feature.category}
//                             </Badge>
//                           </div>
//                           <p className="text-sm text-gray-600">{feature.description}</p>
//                           <p className="text-xs text-gray-500">Key: {feature.feature_key}</p>
//                         </div>
//                       </div>
//                     </div>

//                     {isAssigned && planFeature && (
//                       <div className="ml-6 pl-4 border-l-2 border-blue-200 space-y-4">
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                           {feature.category === "Configurable" && (
//                             <>
//                               <div className="space-y-2">
//                                 <Label className="text-sm">Limit Value</Label>
//                                 <Input
//                                   type="number"
//                                   value={planFeature.limit_value || ""}
//                                   onChange={(e) =>
//                                     handleFeatureUpdate(planFeature.id, {
//                                       limit_value: Number.parseInt(e.target.value) || 0,
//                                     })
//                                   }
//                                   placeholder="Enter limit value"
//                                 />
//                               </div>
//                               <div className="space-y-2">
//                                 <Label className="text-sm">Unit</Label>
//                                 <Select
//                                   value={planFeature.limit_unit || ""}
//                                   onValueChange={(value) =>
//                                     handleFeatureUpdate(planFeature.id, {
//                                       limit_unit: value,
//                                     })
//                                   }
//                                 >
//                                   <SelectTrigger>
//                                     <SelectValue placeholder="Select unit" />
//                                   </SelectTrigger>
//                                   <SelectContent>
//                                     {feature.type === "User" && (
//                                       <>
//                                         <SelectItem value="users">Users</SelectItem>
//                                         <SelectItem value="seats">Seats</SelectItem>
//                                       </>
//                                     )}
//                                     {feature.type === "Storage" && (
//                                       <>
//                                         <SelectItem value="GB">GB</SelectItem>
//                                         <SelectItem value="TB">TB</SelectItem>
//                                         <SelectItem value="MB">MB</SelectItem>
//                                       </>
//                                     )}
//                                   </SelectContent>
//                                 </Select>
//                               </div>
//                             </>
//                           )}

//                           {(feature.category === "Boolean" || feature.category === "Enable/Disable") && (
//                             <div className="space-y-2">
//                               <Label className="text-sm">Status</Label>
//                               <Select
//                                 value={planFeature.enable ? "enabled" : "disabled"}
//                                 onValueChange={(value) =>
//                                   handleFeatureUpdate(planFeature.id, {
//                                     enable: value === "enabled",
//                                   })
//                                 }
//                               >
//                                 <SelectTrigger>
//                                   <SelectValue />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                   <SelectItem value="enabled">Enabled</SelectItem>
//                                   <SelectItem value="disabled">Disabled</SelectItem>
//                                 </SelectContent>
//                               </Select>
//                             </div>
//                           )}
//                         </div>

//                         <div className="space-y-2">
//                           <Label className="text-sm">Custom Description (Optional)</Label>
//                           <Textarea
//                             value={planFeature.customDescription || ""}
//                             onChange={(e) =>
//                               handleFeatureUpdate(planFeature.id, {
//                                 customDescription: e.target.value,
//                               })
//                             }
//                             placeholder="Add custom description for this plan..."
//                             rows={2}
//                           />
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 )
//               })}
//             </CardContent>
//           </Card>
//         </div>

//         {/* Plan Preview */}
//         <div className="space-y-4">
//           <Card>
//             <CardHeader>
//               <CardTitle>{plan.name}</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="text-2xl font-bold">${plan.price}/month</div>
//               <p className="text-sm text-gray-600">{plan.description}</p>

//               <div className="space-y-2">
//                 <h4 className="font-medium">Assigned Features ({planFeatures.length})</h4>
//                 <div className="space-y-2">
//                   {planFeatures.map((pf) => {
//                     const feature = features.find((f) => f.id === pf.featureId)
//                     if (!feature) return null

//                     return (
//                       <div key={pf.id} className="text-sm p-2 bg-gray-50 rounded">
//                         <div className="font-medium">{feature.name}</div>
//                         {pf.limit_value && (
//                           <div className="text-gray-600">
//                             {pf.limit_value === -1 ? "Unlimited" : `${pf.limit_value} ${pf.limit_unit}`}
//                           </div>
//                         )}
//                         <div className="text-gray-600">Status: {pf.enable ? "Enabled" : "Disabled"}</div>
//                       </div>
//                     )
//                   })}
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

/**
 * FeaturePayload shape that the backend expects when creating/assigning a feature to a plan
 */
export interface FeaturePayload {
  feature_key: string
  limit_value: number | null
  limit_unit: string | null
  enabled: boolean
  description: string
}

interface AssignFeaturesProps {
  planId: number
  onSaved?: (createdFeatures: any[]) => void
}

/** Local row state */
type RowState = {
  id: string // local id
  feature_key: string
  limit_value: number | "" | null
  limit_unit: string | null
  enabled: boolean
  description: string
  hasLimit: boolean
}

/** Predefined feature definitions — update defaults here if you need to change them */
const PREDEFINED_FEATURES: {
  key: string
  label: string
  hasLimit: boolean
  defaultLimit?: number
  defaultUnit?: string | null
  defaultEnabled?: boolean
  defaultDescription?: string
}[] = [
  {
    key: "user_limit",
    label: "User Limit",
    hasLimit: true,
    defaultLimit: 5,
    defaultUnit: "user",
    defaultEnabled: true,
    defaultDescription: "Maximum number of users allowed.",
  },
  {
    key: "storage_limit",
    label: "Storage",
    hasLimit: true,
    defaultLimit: 5,
    defaultUnit: "gb",
    defaultEnabled: false,
    defaultDescription: "Storage-related limits (if applicable).",
  },
  {
    key: "security",
    label: "Security",
    hasLimit: false,
    defaultEnabled: false,
    defaultDescription: "Security features (enable/disable).",
  },
  {
    key: "report_analysis",
    label: "Report Analysis",
    hasLimit: false,
    defaultEnabled: false,
    defaultDescription: "Reporting and analytics features.",
  },
  {
    key: "support",
    label: "Support",
    hasLimit: false,
    defaultEnabled: false,
    defaultDescription: "Support availability toggles.",
  },
]

/** helper */
const makeId = () => Math.random().toString(36).slice(2, 9)

function rowToPayload(r: RowState): FeaturePayload {
  return {
    feature_key: r.feature_key,
    limit_value: r.limit_value === "" || r.limit_value === null ? null : Number(r.limit_value),
    limit_unit: r.limit_unit ?? null,
    enabled: Boolean(r.enabled),
    description: r.description?.trim() ?? "",
  }
}

export default function AssignFeatures({ planId, onSaved }: AssignFeaturesProps) {
  const [rows, setRows] = useState<RowState[]>(() => {
    return PREDEFINED_FEATURES.map((def) => ({
      id: makeId(),
      feature_key: def.key,
      limit_value: def.hasLimit ? (def.defaultLimit ?? "") : null,
      limit_unit: def.defaultUnit ?? null,
      enabled: def.defaultEnabled ?? false,
      description: def.defaultDescription ?? "",
      hasLimit: def.hasLimit,
    }))
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const updateRow = (id: string, patch: Partial<RowState>) =>
    setRows((s) => s.map((r) => (r.id === id ? { ...r, ...patch } : r)))

  const validate = (): { ok: boolean; message?: string } => {
    if (rows.length === 0) return { ok: false, message: "Add at least one feature." }
    for (const r of rows) {
      if (!r.feature_key) return { ok: false, message: "Feature key is required." }
      if (r.hasLimit && (r.limit_value === "" || r.limit_value === null)) {
        return { ok: false, message: `Feature ${r.feature_key} requires a limit value.` }
      }
    }
    return { ok: true }
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setError(null)
    setSuccessMessage(null)

    const v = validate()
    if (!v.ok) {
      setError(v.message ?? "Validation failed")
      return
    }

    const payload = rows.map(rowToPayload)

    setIsLoading(true)
    try {
      // Adapt endpoint if your backend expects different batch payload shape
      const res = await fetch(`/api/plans/${planId}/features/batch`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ features: payload }),
      })

      if (!res.ok) {
        const text = await res.text().catch(() => "")
        throw new Error(text || `Request failed ${res.status}`)
      }

      const created = await res.json()
      setSuccessMessage("Features assigned successfully.")
      onSaved?.(created)
      // Reset to defaults
      setRows(
        PREDEFINED_FEATURES.map((def) => ({
          id: makeId(),
          feature_key: def.key,
          limit_value: def.hasLimit ? (def.defaultLimit ?? "") : null,
          limit_unit: def.defaultUnit ?? null,
          enabled: def.defaultEnabled ?? false,
          description: def.defaultDescription ?? "",
          hasLimit: def.hasLimit,
        }))
      )
    } catch (err: any) {
      console.error(err)
      setError(err.message || "Failed to assign features")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {rows.map((r) => (
          <div key={r.id} className="p-4 border rounded grid gap-3 grid-cols-1 md:grid-cols-6 items-start bg-white shadow-sm">
            <div className={cn("md:col-span-2", !r.hasLimit && "md:col-span-4")}>
              <Label className="text-xs font-medium text-gray-700">Feature</Label>
              <Input value={r.feature_key} readOnly className="mt-1" />
            </div>

            {r.hasLimit && (
              <>
                <div className="md:col-span-1">
                  <Label className="text-xs font-medium text-gray-700">Limit value</Label>
                  <Input
                    type="number"
                    value={r.limit_value === "" ? "" : (r.limit_value as number)}
                    onChange={(e) => updateRow(r.id, { limit_value: e.target.value === "" ? "" : Number(e.target.value) })}
                    placeholder="e.g. 5"
                    required
                    className="mt-1"
                  />
                </div>

                <div className="md:col-span-1">
                  <Label className="text-xs font-medium text-gray-700">Unit</Label>
                  <Input value={r.limit_unit ?? ""} onChange={(e) => updateRow(r.id, { limit_unit: e.target.value })} className="mt-1" />
                </div>
              </>
            )}

            <div className="md:col-span-1">
              <Label className="text-xs font-medium text-gray-700">Enabled</Label>
              <Checkbox
                className=""
                checked={r.enabled}
                onCheckedChange={(checked) => updateRow(r.id, { enabled: Boolean(checked) })}
              />
            </div>

            <div className="md:col-span-6">
              <Label className="text-xs font-medium text-gray-700">Description</Label>
              <Textarea value={r.description} onChange={(e) => updateRow(r.id, { description: e.target.value })} rows={2} className="mt-1" />
            </div>
          </div>
        ))}

        <div className="flex gap-2">
          <Button type="submit" className="ml-auto" disabled={isLoading}>
            {isLoading ? "Saving..." : "Assign all features"}
          </Button>
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}
        {successMessage && <div className="text-sm text-green-600">{successMessage}</div>}
      </form>

      <details className="text-xs text-gray-600">
        <summary className="cursor-pointer">Payload preview</summary>
        <pre className="whitespace-pre-wrap max-h-64 overflow-auto mt-2 bg-gray-50 p-3 rounded">
          {JSON.stringify(rows.map(rowToPayload), null, 2)}
        </pre>
      </details>
    </div>
  )
}