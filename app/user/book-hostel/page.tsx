"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { Check } from "lucide-react"

export default function BookHostelPage() {
  const router = useRouter()
  const userAuth = useStore((state) => state.userAuth)
  const rooms = useStore((state) => state.rooms)
  const updateStudent = useStore((state) => state.updateStudent)
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (!userAuth) {
      router.push("/user/login")
    }
  }, [userAuth, router])

  if (!userAuth) return null

  const handleBookRoom = (roomId: string) => {
    updateStudent(userAuth.id, { roomId })
    setMessage("Room booked successfully!")
    setTimeout(() => {
      router.push("/user/dashboard")
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="user" userName={userAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Book Hostel</h1>
          <p className="text-slate-400 mb-8">Select and book your room</p>
        </div>

        {message && (
          <div className="mb-4 p-3 bg-green-900/20 border border-green-700 rounded-lg text-green-400 text-sm">
            {message}
          </div>
        )}

        {userAuth.roomId && (
          <Card className="bg-blue-900/20 border-blue-700 mb-8">
            <CardContent className="p-4 flex items-center gap-2 text-blue-400">
              <Check size={20} />
              <span>You have already booked a room. You can change it by booking another room.</span>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <Card key={room.id} className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Room {room.roomNumber}</CardTitle>
                <CardDescription className="text-slate-400">
                  {room.occupancy}/{room.capacity} occupied
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Capacity</span>
                    <span className="text-white font-semibold">{room.capacity} persons</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Seaters</span>
                    <span className="text-white font-semibold">{room.seaters}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Monthly Fee</span>
                    <span className="text-white font-semibold">₹{room.monthlyFee}</span>
                  </div>
                </div>

                <div className="w-full bg-slate-600 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(room.occupancy / room.capacity) * 100}%` }}
                  ></div>
                </div>

                <Button
                  onClick={() => handleBookRoom(room.id)}
                  disabled={room.occupancy >= room.capacity}
                  className={`w-full ${
                    room.occupancy >= room.capacity
                      ? "bg-slate-600 text-slate-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
                >
                  {room.occupancy >= room.capacity ? "Room Full" : "Book Room"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
