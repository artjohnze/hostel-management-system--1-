"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  BookOpen,
  DoorOpen,
  Users,
  MessageSquare,
  MessageCircle,
  LogOut,
  Menu,
  X,
  User,
  Home,
} from "lucide-react"

interface SidebarProps {
  userType: "admin" | "user"
  userName: string
}

export function Sidebar({ userType, userName }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(true)
  const pathname = usePathname()
  const router = useRouter()

  const adminMenuItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/courses", label: "Courses", icon: BookOpen },
    { href: "/admin/rooms", label: "Rooms", icon: DoorOpen },
    { href: "/admin/students", label: "Students", icon: Users },
    { href: "/admin/complaints", label: "Complaints", icon: MessageSquare },
    { href: "/admin/feedback", label: "Feedback", icon: MessageCircle },
    { href: "/admin/profile", label: "Profile", icon: User },
  ]

  const userMenuItems = [
    { href: "/user/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/user/book-hostel", label: "Book Hostel", icon: DoorOpen },
    { href: "/user/room-details", label: "Room Details", icon: Home },
    { href: "/user/complaints", label: "Complaints", icon: MessageSquare },
    { href: "/user/feedback", label: "Feedback", icon: MessageCircle },
    { href: "/user/profile", label: "Profile", icon: User },
  ]

  const menuItems = userType === "admin" ? adminMenuItems : userMenuItems

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-slate-800 text-white p-2 rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-slate-900 border-r border-slate-700 transition-all duration-300 z-40 ${
          isOpen ? "w-64" : "w-0 overflow-hidden"
        } lg:w-64`}
      >
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold text-white">StreamLine</h1>
          <p className="text-slate-400 text-sm mt-1">Hostel Management</p>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <button
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700 bg-slate-900">
          <div className="mb-4 px-4 py-2 bg-slate-800 rounded-lg">
            <p className="text-slate-400 text-xs">Logged in as</p>
            <p className="text-white font-semibold truncate">{userName}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="destructive"
            className="w-full flex items-center justify-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main content offset */}
      <div className={`transition-all duration-300 ${isOpen ? "lg:ml-64" : ""}`} />
    </>
  )
}
