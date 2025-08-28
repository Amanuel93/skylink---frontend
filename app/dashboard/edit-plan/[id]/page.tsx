"use client"

import { useAppSelector } from "@/lib/hooks"
import { redirect } from "next/navigation"
import { useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { EditPlan } from "@/components/plans/edit-plan"

interface EditPlanPageProps {
  params: {
    id: string
  }
}

export default function EditPlanPage({ params }: EditPlanPageProps) {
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
      <EditPlan planId={params.id} />
    </DashboardLayout>
  )
}
