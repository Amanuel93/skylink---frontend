"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { fetchPlans, deletePlanAsync } from "@/lib/features/plans/plansSlice"
import { MoreHorizontal, Edit, Trash2, Settings, Loader2 } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

export function AdminDashboard() {
  const { plans, isLoading, error } = useAppSelector((state) => state.plans)
  const dispatch = useAppDispatch()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [planToDelete, setPlanToDelete] = useState<number | null>(null)

  useEffect(() => {
    dispatch(fetchPlans())
  }, [dispatch])

  const handleDeletePlan = async (planId: number) => {
    try {
      await dispatch(deletePlanAsync(planId)).unwrap()
      setDeleteDialogOpen(false)
      setPlanToDelete(null)
    } catch (error) {
      console.error("Failed to delete plan:", error)
    }
  }

  const openDeleteDialog = (planId: number) => {
    setPlanToDelete(planId)
    setDeleteDialogOpen(true)
  }

  if (isLoading) {
    return (
      <div className="p-4 lg:p-6 flex items-center justify-center min-h-[400px]">
        <div className="flex items-center gap-2">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading plans...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 lg:p-6">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-600">Error loading plans: {error}</p>
          <Button onClick={() => dispatch(fetchPlans())} className="mt-2" size="sm">
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Current Subscription Plans</h2>
          <p className="text-gray-600 mt-1 text-sm lg:text-base">Manage your subscription plans and assign features</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 lg:gap-3">
          <Button variant="outline" asChild className="text-sm bg-transparent">
            <Link href="/dashboard/features">Manage Features</Link>
          </Button>
          <Button asChild className="text-sm">
            <Link href="/dashboard/create-plan">Create Plan</Link>
          </Button>
        </div>
      </div>

      {/* Plans Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl">Plans Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[120px]">Plan Name</TableHead>
                  <TableHead className="hidden sm:table-cell">Trial Period</TableHead>
                  <TableHead className="min-w-[80px]">Price</TableHead>
                  <TableHead className="hidden md:table-cell">Billing</TableHead>
                  <TableHead className="hidden lg:table-cell">Status</TableHead>
                  <TableHead className="min-w-[100px]">Features</TableHead>
                  <TableHead className="hidden xl:table-cell">Created</TableHead>
                  <TableHead className="min-w-[80px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plans.map((plan) => (
                  <TableRow key={plan.id}>
                    <TableCell className="min-w-[120px]">
                      <Link
                        href={`/dashboard/plan/${plan.id}`}
                        className="font-medium text-blue-600 hover:text-blue-800"
                      >
                        {plan.name}
                      </Link>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{plan.trial_period_days} days</TableCell>
                    <TableCell className="font-medium">${plan.price}</TableCell>
                    <TableCell className="hidden md:table-cell capitalize">{plan.billing_cycle}</TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge
                        variant={plan.is_public && !plan.is_deprecated ? "default" : "secondary"}
                        className={
                          plan.is_public && !plan.is_deprecated ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700"
                        }
                      >
                        {plan.is_public && !plan.is_deprecated ? "Active" : "Draft"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm">{plan.features.length} assigned</span>
                        <Link
                          href={`/dashboard/plan/${plan.id}/assign-features`}
                          className="text-blue-600 text-xs hover:text-blue-800"
                        >
                          {plan.features.length === 0 ? "Assign" : "Manage"}
                        </Link>
                      </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell text-sm">
                      {new Date(plan.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link
                              href={`/dashboard/plan/${plan.id}/assign-features`}
                              className="flex items-center gap-2"
                            >
                              <Settings className="w-4 h-4" />
                              Assign Features
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/edit-plan/${plan.id}`} className="flex items-center gap-2">
                              <Edit className="w-4 h-4" />
                              Edit Plan
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => openDeleteDialog(plan.id)}
                            className="flex items-center gap-2 text-red-600 focus:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete Plan
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the plan and remove all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => planToDelete && handleDeletePlan(planToDelete)}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
