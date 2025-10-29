"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { Users, BookOpen, DoorOpen, MessageSquare } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const adminAuth = useStore((state) => state.adminAuth)
  const courses = useStore((state) => state.courses)
  const rooms = useStore((state) => state.rooms)
  const students = useStore((state) => state.students)
  const complaints = useStore((state) => state.complaints)

  useEffect(() => {
    if (!adminAuth) {
      router.push("/admin/login")
    }
  }, [adminAuth, router])

  if (!adminAuth) return null

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "bg-blue-600",
    },
    {
      title: "Total Courses",
      value: courses.length,
      icon: BookOpen,
      color: "bg-green-600",
    },
    {
      title: "Total Rooms",
      value: rooms.length,
      icon: DoorOpen,
      color: "bg-purple-600",
    },
    {
      title: "Pending Complaints",
      value: complaints.filter((c) => c.status === "pending").length,
      icon: MessageSquare,
      color: "bg-red-600",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="admin" userName={adminAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back, {adminAuth.name}!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title} className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">{stat.title}</p>
                      <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <Icon className="text-white" size={24} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Complaints</CardTitle>
              <CardDescription className="text-slate-400">Latest student complaints</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complaints.slice(0, 5).map((complaint) => (
                  <div key={complaint.id} className="p-3 bg-slate-700/50 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-white font-semibold">{complaint.title}</p>
                        <p className="text-slate-400 text-sm">{complaint.studentName}</p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          complaint.status === "pending"
                            ? "bg-yellow-900/30 text-yellow-400"
                            : complaint.status === "in-progress"
                              ? "bg-blue-900/30 text-blue-400"
                              : "bg-green-900/30 text-green-400"
                        }`}
                      >
                        {complaint.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Room Occupancy</CardTitle>
              <CardDescription className="text-slate-400">Current room status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div key={room.id} className="p-3 bg-slate-700/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white font-semibold">Room {room.roomNumber}</p>
                      <p className="text-slate-400 text-sm">
                        {room.occupancy}/{room.capacity}
                      </p>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(room.occupancy / room.capacity) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
