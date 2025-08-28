// "use client"

// import React from "react"
// import { DashboardLayout } from "@/components/layout/dashboard-layout"
// import { AssignFeatures } from "@/components/plans/assign-features"

// interface AssignFeaturesPageProps {
//   params: {
//     id: string
//   }
// }

// export default function AssignFeaturesPage(
//   // { params }: AssignFeaturesPageProps
//   {
//     params,
//     searchParams,
//   }: {
//     params: any
//     searchParams: any
//   }
// ) {
//   const resolvedParams = React.use(params) as { id: string }
//   const { id } = resolvedParams

//   return (
//     <DashboardLayout>
//       <AssignFeatures planId={id} />
//     </DashboardLayout>
//   )
// }


"use client"

import React from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import AssignFeatures from "@/components/plans/assign-features"

export default function AssignFeaturesPage({
  params,
  searchParams,
}: {
  params: any
  searchParams: any
}) {
  // unwrap the promise-like params object (required for client components)
  const resolvedParams = React.use(params) as { id: string }
  const { id } = resolvedParams

  return (
    <DashboardLayout>
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Assign Features</h2>
        <AssignFeatures planId={Number(id)} />
      </div>
    </DashboardLayout>
  )
}
