"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { DoorOpen, FileText, MessageSquare, Clock } from "lucide-react"

export default function UserDashboard() {
  const router = useRouter()
  const userAuth = useStore((state) => state.userAuth)
  const rooms = useStore((state) => state.rooms)
  const complaints = useStore((state) => state.complaints)
  const feedbacks = useStore((state) => state.feedbacks)

  useEffect(() => {
    if (!userAuth) {
      router.push("/user/login")
    }
  }, [userAuth, router])

  if (!userAuth) return null

  const userRoom = userAuth.roomId ? rooms.find((r) => r.id === userAuth.roomId) : null
  const userComplaints = complaints.filter((c) => c.studentId === userAuth.id)
  const userFeedbacks = feedbacks.filter((f) => f.studentId === userAuth.id)

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="user" userName={userAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back, {userAuth.name}!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Booked Room</p>
                  <p className="text-2xl font-bold text-white mt-2">
                    {userRoom ? `Room ${userRoom.roomNumber}` : "Not Booked"}
                  </p>
                </div>
                <DoorOpen className="text-blue-400" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Monthly Fee</p>
                  <p className="text-2xl font-bold text-white mt-2">{userRoom ? `₹${userRoom.monthlyFee}` : "-"}</p>
                </div>
                <FileText className="text-green-400" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">My Complaints</p>
                  <p className="text-2xl font-bold text-white mt-2">{userComplaints.length}</p>
                </div>
                <MessageSquare className="text-yellow-400" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">My Feedbacks</p>
                  <p className="text-2xl font-bold text-white mt-2">{userFeedbacks.length}</p>
                </div>
                <Clock className="text-purple-400" size={32} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Room Information</CardTitle>
              <CardDescription className="text-slate-400">Your current room details</CardDescription>
            </CardHeader>
            <CardContent>
              {userRoom ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-slate-400 text-sm">Room Number</p>
                    <p className="text-white font-semibold">Room {userRoom.roomNumber}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Capacity</p>
                    <p className="text-white font-semibold">{userRoom.capacity} persons</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Monthly Fee</p>
                    <p className="text-white font-semibold">₹{userRoom.monthlyFee}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Current Occupancy</p>
                    <p className="text-white font-semibold">{userRoom.occupancy} persons</p>
                  </div>
                </div>
              ) : (
                <p className="text-slate-400">No room booked yet. Visit Book Hostel to reserve a room.</p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Complaints</CardTitle>
              <CardDescription className="text-slate-400">Your complaint status</CardDescription>
            </CardHeader>
            <CardContent>
              {userComplaints.length > 0 ? (
                <div className="space-y-3">
                  {userComplaints.slice(0, 3).map((complaint) => (
                    <div key={complaint.id} className="p-3 bg-slate-700/50 rounded-lg">
                      <p className="text-white font-semibold text-sm">{complaint.title}</p>
                      <span
                        className={`inline-block mt-1 px-2 py-1 rounded text-xs font-semibold ${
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
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">No complaints filed yet.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
