"use client"

import { useAppSelector } from "@/lib/hooks"
import { redirect } from "next/navigation"
import { useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { CreatePlan } from "@/components/plans/create-plan"

export default function CreatePlanPage() {
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (!isAuthenticated) {
      redirect("/")
    }
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return null
  }

  return (
    <DashboardLayout>
      <CreatePlan />
    </DashboardLayout>
  )
}
