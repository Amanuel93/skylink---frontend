"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { deleteFeature } from "@/lib/features/features/featuresSlice"
import { Edit, Trash2, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { CreateFeatureDialog } from "./create-feature-dialog"
import { EditFeatureDialog } from "./edit-feature-dialog"

export function FeaturesManagement() {
  const { features } = useAppSelector((state) => state.features)
  const dispatch = useAppDispatch()
  const [deleteFeatureId, setDeleteFeatureId] = useState<string | null>(null)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [editFeatureId, setEditFeatureId] = useState<string | null>(null)

  const handleDeleteFeature = (featureId: string) => {
    dispatch(deleteFeature(featureId))
    setDeleteFeatureId(null)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Configurable":
        return "border-blue-200 text-blue-700 bg-blue-50"
      case "Boolean":
        return "border-green-200 text-green-700 bg-green-50"
      case "Enable/Disable":
        return "border-purple-200 text-purple-700 bg-purple-50"
      default:
        return "border-gray-200 text-gray-700 bg-gray-50"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "User":
        return "bg-blue-100 text-blue-800"
      case "Storage":
        return "bg-green-100 text-green-800"
      case "Support":
        return "bg-purple-100 text-purple-800"
      case "Report":
        return "bg-orange-100 text-orange-800"
      case "Security":
        return "bg-red-100 text-red-800"
      case "Integration":
        return "bg-indigo-100 text-indigo-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600 mt-1 text-sm lg:text-base">
            Manage features that can be assigned to subscription plans
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setCreateDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Feature
        </Button>
      </div>

      {/* Features Grid */}
      <div className="grid gap-4 lg:gap-6">
        {features.map((feature) => (
          <Card key={feature.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 lg:p-6">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 lg:gap-3">
                    <h3 className="text-base lg:text-lg font-semibold text-gray-900">{feature.name}</h3>
                    <Badge variant="secondary" className={cn("text-xs", getTypeColor(feature.type))}>
                      {feature.type}
                    </Badge>
                    <Badge variant="outline" className={cn("text-xs", getCategoryColor(feature.category))}>
                      {feature.category}
                    </Badge>
                  </div>

                  <p className="text-gray-600 text-sm lg:text-base">{feature.description}</p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-gray-500">
                    <div>
                      <span className="font-medium">Key:</span>{" "}
                      <code className="bg-gray-100 px-2 py-1 rounded text-xs">{feature.feature_key}</code>
                    </div>
                    {feature.limit_value && (
                      <div>
                        <span className="font-medium">Default Limit:</span>{" "}
                        <span>
                          {feature.limit_value} {feature.limit_unit}
                        </span>
                      </div>
                    )}
                    {feature.enable !== undefined && (
                      <div>
                        <span className="font-medium">Default Status:</span>{" "}
                        <span>{feature.enable ? "Enabled" : "Disabled"}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-600 hover:text-blue-600"
                    onClick={() => setEditFeatureId(feature.id)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Feature</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{feature.name}"? This action cannot be undone and will remove
                          this feature from all plans that currently use it.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDeleteFeature(feature.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {features.length === 0 && (
        <Card>
          <CardContent className="p-8 lg:p-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto flex items-center justify-center">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">No features yet</h3>
                <p className="text-gray-600 mt-1">Get started by creating your first feature</p>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setCreateDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Feature
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <CreateFeatureDialog open={createDialogOpen} onOpenChange={setCreateDialogOpen} />

      {editFeatureId && (
        <EditFeatureDialog
          featureId={editFeatureId}
          open={!!editFeatureId}
          onOpenChange={(open) => !open && setEditFeatureId(null)}
        />
      )}
    </div>
  )
}
