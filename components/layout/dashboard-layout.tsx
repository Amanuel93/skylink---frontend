// "use client"

// import type React from "react"

// import { useState } from "react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Avatar, AvatarFallback } from "@/components/ui/avatar"
// import { useAppDispatch, useAppSelector } from "@/lib/hooks"
// import { logout } from "@/lib/features/auth/authSlice"
// import { cn } from "@/lib/utils"
// import { LayoutDashboard, FileText, Plus, Settings, Users, ChevronLeft, Bell, LogOut, Menu, X } from "lucide-react"

// interface DashboardLayoutProps {
//   children: React.ReactNode
// }

// const navigationItems = [
//   {
//     title: "Navigation",
//     items: [
//       {
//         name: "Plans Overview",
//         href: "/dashboard/plans-overview",
//         icon: FileText,
//       },
//       {
//         name: "Admin Dashboard",
//         href: "/dashboard",
//         icon: LayoutDashboard,
//       },
//       {
//         name: "Create Plan",
//         href: "/dashboard/create-plan",
//         icon: Plus,
//       },
//       {
//         name: "Features",
//         href: "/dashboard/features",
//         icon: Users,
//       },
//     ],
//   },
//   {
//     title: "Account",
//     items: [
//       {
//         name: "Settings",
//         href: "/dashboard/settings",
//         icon: Settings,
//       },
//     ],
//   },
// ]

// export function DashboardLayout({ children }: DashboardLayoutProps) {
//   const pathname = usePathname()
//   const dispatch = useAppDispatch()
//   const { user } = useAppSelector((state) => state.auth)
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

//   const handleLogout = () => {
//     dispatch(logout())
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {mobileMenuOpen && (
//         <div
//           className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
//           onClick={() => setMobileMenuOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={cn(
//           "bg-white border-r border-gray-200 flex flex-col transition-all duration-300 z-50",
//           "fixed lg:relative inset-y-0 left-0",
//           sidebarCollapsed ? "w-16" : "w-64",
//           mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
//         )}
//       >
//         {/* Logo */}
//         <div className="p-4 border-b border-gray-200">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
//               <div className="w-4 h-4 bg-white rounded-sm"></div>
//             </div>
//             {!sidebarCollapsed && <span className="font-semibold text-gray-900">WebFlow Solutions</span>}
//             <Button variant="ghost" size="sm" className="ml-auto lg:hidden" onClick={() => setMobileMenuOpen(false)}>
//               <X className="w-4 h-4" />
//             </Button>
//           </div>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 p-4 space-y-6">
//           {navigationItems.map((section) => (
//             <div key={section.title}>
//               {!sidebarCollapsed && (
//                 <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">{section.title}</h3>
//               )}
//               <ul className="space-y-1">
//                 {section.items.map((item) => {
//                   const isActive = pathname === item.href
//                   return (
//                     <li key={item.name}>
//                       <Link
//                         href={item.href}
//                         onClick={() => setMobileMenuOpen(false)}
//                         className={cn(
//                           "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
//                           isActive ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100",
//                         )}
//                       >
//                         <item.icon className="w-5 h-5 flex-shrink-0" />
//                         {!sidebarCollapsed && <span>{item.name}</span>}
//                       </Link>
//                     </li>
//                   )
//                 })}
//               </ul>
//             </div>
//           ))}
//         </nav>

//         {/* Collapse button */}
//         <div className="p-4 border-t border-gray-200">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
//             className="w-full justify-center hidden lg:flex"
//           >
//             <ChevronLeft className={cn("w-4 h-4 transition-transform", sidebarCollapsed && "rotate-180")} />
//           </Button>
//         </div>
//       </aside>

//       {/* Main content */}
//       <div className="flex-1 flex flex-col min-w-0">
//         {/* Header */}
//         <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(true)}>
//                 <Menu className="w-4 h-4" />
//               </Button>
//               <h1 className="text-lg font-semibold text-gray-900 truncate">
//                 {pathname === "/dashboard" && "Admin Dashboard"}
//                 {pathname === "/dashboard/plans-overview" && "Plans Overview"}
//                 {pathname === "/dashboard/create-plan" && "Create Plan"}
//                 {pathname === "/dashboard/features" && "Dashboard"}
//                 {pathname.includes("/dashboard/plan/") && "Admin Plan Details"}
//                 {pathname.includes("/dashboard/edit-plan/") && "Edit Plan"}
//               </h1>
//             </div>

//             <div className="flex items-center gap-2 lg:gap-4">
//               <Button variant="ghost" size="sm" className="hidden sm:flex">
//                 <Bell className="w-4 h-4" />
//               </Button>

//               <div className="flex items-center gap-2 lg:gap-3">
//                 <Avatar className="w-8 h-8">
//                   <AvatarFallback className="bg-blue-600 text-white text-sm">{user?.avatar || "JD"}</AvatarFallback>
//                 </Avatar>
//                 <div className="text-sm hidden sm:block">
//                   <div className="font-medium text-gray-900">{user?.full_name || "John Doe"}</div>
//                   <div className="text-gray-500">Logged</div>
//                 </div>
//                 <Button variant="ghost" size="sm" onClick={handleLogout}>
//                   <LogOut className="w-4 h-4" />
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Page content */}
//         <main className="flex-1 overflow-auto">{children}</main>
//       </div>
//     </div>
//   )
// }


"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { logout } from "@/lib/features/auth/authSlice"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  Plus,
  Settings,
  Users,
  ChevronLeft,
  Bell,
  LogOut,
  Menu,
  X,
} from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode
}

const navigationItems = [
  {
    title: "Navigation",
    items: [
      { name: "Plans Overview", href: "/dashboard/plans-overview", icon: FileText },
      { name: "Admin Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "Create Plan", href: "/dashboard/create-plan", icon: Plus },
      { name: "Features", href: "/dashboard/features", icon: Users },
    ],
  },
  {
    title: "Account",
    items: [{ name: "Settings", href: "/dashboard/settings", icon: Settings }],
  },
]

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const dispatch = useAppDispatch()
  const { user } = useAppSelector((state) => state.auth)

  // important: render a stable placeholder on server and only
  // show actual user info after the client hydrates
  const [isHydrated, setIsHydrated] = useState(false)
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
  }

  // stable placeholder initials used on server and before hydration
  const stablePlaceholderInitials = "JD"
  const avatar = "av"

  // compute real initials only after hydration (avoids reading user during SSR render)
  const initials =
    isHydrated && user?.full_name
      ? user.full_name
          .split(" ")
          .map((n) => n[0])
          .slice(0, 2)
          .join("")
          .toUpperCase()
      : stablePlaceholderInitials

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "bg-white border-r border-gray-200 flex flex-col transition-all duration-300 z-50",
          "fixed lg:relative inset-y-0 left-0",
          sidebarCollapsed ? "w-16" : "w-64",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <div className="w-4 h-4 bg-white rounded-sm" />
            </div>
            {!sidebarCollapsed && <span className="font-semibold text-gray-900">WebFlow Solutions</span>}
            <Button variant="ghost" size="sm" className="ml-auto lg:hidden" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-6">
          {navigationItems.map((section) => (
            <div key={section.title}>
              {!sidebarCollapsed && (
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">{section.title}</h3>
              )}
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                          isActive ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100",
                        )}
                      >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        {!sidebarCollapsed && <span>{item.name}</span>}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Collapse button */}
        <div className="p-4 border-t border-gray-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full justify-center hidden lg:flex"
          >
            <ChevronLeft className={cn("w-4 h-4 transition-transform", sidebarCollapsed && "rotate-180")} />
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(true)}>
                <Menu className="w-4 h-4" />
              </Button>
              <h1 className="text-lg font-semibold text-gray-900 truncate">
                {pathname === "/dashboard" && "Admin Dashboard"}
                {pathname === "/dashboard/plans-overview" && "Plans Overview"}
                {pathname === "/dashboard/create-plan" && "Create Plan"}
                {pathname === "/dashboard/features" && "Dashboard"}
                {pathname.includes("/dashboard/plan/") && "Admin Plan Details"}
                {pathname.includes("/dashboard/edit-plan/") && "Edit Plan"}
              </h1>
            </div>

            <div className="flex items-center gap-2 lg:gap-4">
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                <Bell className="w-4 h-4" />
              </Button>

              <div className="flex items-center gap-2 lg:gap-3">
                <Avatar className="w-8 h-8">
                  {/* Render stable placeholder until hydration completes */}
                  <AvatarFallback className="bg-blue-600 text-white text-sm">
                    {isHydrated ? user?.avatar ?? initials : stablePlaceholderInitials}
                  </AvatarFallback>
                </Avatar>

                <div className="text-sm hidden sm:block">
                  {/* To avoid mismatch, render a neutral placeholder on server/client initial render,
                      then show actual user name after hydration */}
                  <div className="font-medium text-gray-900">
                    {isHydrated ? (user?.full_name ?? "John Doe") : "\u00A0"}
                  </div>
                  <div className="text-gray-500">Logged</div>
                </div>

                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}

