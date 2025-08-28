"use client"

import { useAppSelector } from "@/lib/hooks"
import { redirect } from "next/navigation"
import { useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { PlanDetails } from "@/components/plans/plan-details"

interface PlanDetailsPageProps {
  params: {
    id: string
  }
}

export default function PlanDetailsPage({ params }: PlanDetailsPageProps) {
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
      <PlanDetails planId={params.id} />
    </DashboardLayout>
  )
}
