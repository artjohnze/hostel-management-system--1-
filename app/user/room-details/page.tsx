"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"

export default function RoomDetailsPage() {
  const router = useRouter()
  const userAuth = useStore((state) => state.userAuth)
  const rooms = useStore((state) => state.rooms)

  useEffect(() => {
    if (!userAuth) {
      router.push("/user/login")
    }
  }, [userAuth, router])

  if (!userAuth) return null

  const userRoom = userAuth.roomId ? rooms.find((r) => r.id === userAuth.roomId) : null

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="user" userName={userAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Room Details</h1>
          <p className="text-slate-400 mb-8">Your booked room information</p>
        </div>

        {userRoom ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Room {userRoom.roomNumber}</CardTitle>
                <CardDescription className="text-slate-400">Your current room</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-slate-400 text-sm">Room Number</p>
                  <p className="text-white font-semibold text-lg">{userRoom.roomNumber}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Capacity</p>
                  <p className="text-white font-semibold text-lg">{userRoom.capacity} persons</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Seaters</p>
                  <p className="text-white font-semibold text-lg">{userRoom.seaters}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Monthly Fee</p>
                  <p className="text-white font-semibold text-lg">₹{userRoom.monthlyFee}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Occupancy Status</CardTitle>
                <CardDescription className="text-slate-400">Current room status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Occupancy</p>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="w-full bg-slate-600 rounded-full h-3">
                        <div
                          className="bg-green-600 h-3 rounded-full"
                          style={{ width: `${(userRoom.occupancy / userRoom.capacity) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-white font-semibold">
                      {userRoom.occupancy}/{userRoom.capacity}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <p className="text-slate-300 text-sm">
                    {userRoom.capacity - userRoom.occupancy} bed(s) available in this room
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-8 text-center">
              <p className="text-slate-400 text-lg">No room booked yet.</p>
              <p className="text-slate-500 text-sm mt-2">Visit the Book Hostel section to reserve a room.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
