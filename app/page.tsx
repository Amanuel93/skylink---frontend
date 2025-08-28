"use client"

import { useAppSelector } from "@/lib/hooks"
import { LoginPage } from "@/components/auth/login-page"
import { redirect } from "next/navigation"
import { useEffect } from "react"

export default function HomePage() {
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (isAuthenticated) {
      redirect("/dashboard")
    }
  }, [isAuthenticated])

  return <LoginPage />
}
