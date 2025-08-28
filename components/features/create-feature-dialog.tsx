"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useAppDispatch } from "@/lib/hooks"
import { addFeature } from "@/lib/features/features/featuresSlice"
import type { Feature } from "@/lib/types"

interface CreateFeatureDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateFeatureDialog({ open, onOpenChange }: CreateFeatureDialogProps) {
  const dispatch = useAppDispatch()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    feature_key: "",
    type: "" as Feature["type"],
    category: "" as Feature["category"],
    description: "",
    limit_value: "",
    limit_unit: "",
    enable: true,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const newFeature: Feature = {
        id: `feature_${Date.now()}`,
        name: formData.name,
        feature_key: formData.feature_key,
        type: formData.type,
        category: formData.category,
        description: formData.description,
        limit_value: formData.limit_value ? Number.parseInt(formData.limit_value) : undefined,
        limit_unit: formData.limit_unit || undefined,
        enable: formData.enable,
        defaultValue: formData.category === "Configurable" ? formData.limit_value : formData.enable,
      }

      dispatch(addFeature(newFeature))
      onOpenChange(false)

      // Reset form
      setFormData({
        name: "",
        feature_key: "",
        type: "" as Feature["type"],
        category: "" as Feature["category"],
        description: "",
        limit_value: "",
        limit_unit: "",
        enable: true,
      })
    } catch (error) {
      console.error("Failed to create feature:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const generateKey = (name: string) => {
    return name
      .toLowerCase()
      .replace(/\s+/g, "_")
      .replace(/[^a-z0-9_]/g, "")
  }

  const handleNameChange = (name: string) => {
    setFormData({
      ...formData,
      name,
      feature_key: generateKey(name),
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Feature</DialogTitle>
          <DialogDescription>Add a new feature that can be assigned to subscription plans.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Feature Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g., User Limit"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="feature_key">Feature Key *</Label>
              <Input
                id="feature_key"
                value={formData.feature_key}
                onChange={(e) => setFormData({ ...formData, feature_key: e.target.value })}
                placeholder="e.g., max_users"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Feature Type *</Label>
              <Select
                value={formData.type}
                onValueChange={(value: Feature["type"]) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="User">User</SelectItem>
                  <SelectItem value="Storage">Storage</SelectItem>
                  <SelectItem value="Support">Support</SelectItem>
                  <SelectItem value="Report">Report</SelectItem>
                  <SelectItem value="Security">Security</SelectItem>
                  <SelectItem value="Integration">Integration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value: Feature["category"]) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Configurable">Configurable</SelectItem>
                  <SelectItem value="Boolean">Boolean</SelectItem>
                  <SelectItem value="Enable/Disable">Enable/Disable</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what this feature does..."
              rows={3}
              required
            />
          </div>

          {formData.category === "Configurable" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="limit_value">Default Limit Value</Label>
                <Input
                  id="limit_value"
                  type="number"
                  value={formData.limit_value}
                  onChange={(e) => setFormData({ ...formData, limit_value: e.target.value })}
                  placeholder="e.g., 5"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="limit_unit">Unit</Label>
                <Select
                  value={formData.limit_unit}
                  onValueChange={(value) => setFormData({ ...formData, limit_unit: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {formData.type === "User" && (
                      <>
                        <SelectItem value="users">Users</SelectItem>
                        <SelectItem value="seats">Seats</SelectItem>
                      </>
                    )}
                    {formData.type === "Storage" && (
                      <>
                        <SelectItem value="GB">GB</SelectItem>
                        <SelectItem value="TB">TB</SelectItem>
                        <SelectItem value="MB">MB</SelectItem>
                      </>
                    )}
                    <SelectItem value="items">Items</SelectItem>
                    <SelectItem value="requests">Requests</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {(formData.category === "Boolean" || formData.category === "Enable/Disable") && (
            <div className="flex items-center space-x-2">
              <Checkbox
                id="enable"
                checked={formData.enable}
                onCheckedChange={(checked) => setFormData({ ...formData, enable: checked as boolean })}
              />
              <Label htmlFor="enable">Enabled by default</Label>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Creating..." : "Create Feature"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
