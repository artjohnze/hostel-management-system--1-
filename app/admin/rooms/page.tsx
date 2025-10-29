"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useStore, type Room } from "@/lib/store"
import { Trash2, Edit2, Plus } from "lucide-react"

export default function RoomsPage() {
  const router = useRouter()
  const adminAuth = useStore((state) => state.adminAuth)
  const rooms = useStore((state) => state.rooms)
  const addRoom = useStore((state) => state.addRoom)
  const updateRoom = useStore((state) => state.updateRoom)
  const deleteRoom = useStore((state) => state.deleteRoom)

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    roomNumber: "",
    capacity: "",
    seaters: "",
    monthlyFee: "",
  })

  useEffect(() => {
    if (!adminAuth) {
      router.push("/admin/login")
    }
  }, [adminAuth, router])

  if (!adminAuth) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.roomNumber || !formData.capacity || !formData.seaters || !formData.monthlyFee) return

    if (editingId) {
      updateRoom(editingId, {
        roomNumber: formData.roomNumber,
        capacity: Number.parseInt(formData.capacity),
        seaters: Number.parseInt(formData.seaters),
        monthlyFee: Number.parseInt(formData.monthlyFee),
      })
      setEditingId(null)
    } else {
      addRoom({
        id: Date.now().toString(),
        roomNumber: formData.roomNumber,
        capacity: Number.parseInt(formData.capacity),
        seaters: Number.parseInt(formData.seaters),
        monthlyFee: Number.parseInt(formData.monthlyFee),
        occupancy: 0,
      })
    }
    setFormData({ roomNumber: "", capacity: "", seaters: "", monthlyFee: "" })
    setShowForm(false)
  }

  const handleEdit = (room: Room) => {
    setFormData({
      roomNumber: room.roomNumber,
      capacity: room.capacity.toString(),
      seaters: room.seaters.toString(),
      monthlyFee: room.monthlyFee.toString(),
    })
    setEditingId(room.id)
    setShowForm(true)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="admin" userName={adminAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Rooms</h1>
            <p className="text-slate-400 mt-1">Manage hostel rooms</p>
          </div>
          <Button
            onClick={() => {
              setShowForm(!showForm)
              setEditingId(null)
              setFormData({ roomNumber: "", capacity: "", seaters: "", monthlyFee: "" })
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
          >
            <Plus size={18} />
            Add Room
          </Button>
        </div>

        {showForm && (
          <Card className="bg-slate-800 border-slate-700 mb-8">
            <CardHeader>
              <CardTitle className="text-white">{editingId ? "Edit Room" : "Add New Room"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Room Number</label>
                    <Input
                      type="text"
                      placeholder="e.g., 101"
                      value={formData.roomNumber}
                      onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Capacity</label>
                    <Input
                      type="number"
                      placeholder="e.g., 2"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Seaters</label>
                    <Input
                      type="number"
                      placeholder="e.g., 2"
                      value={formData.seaters}
                      onChange={(e) => setFormData({ ...formData, seaters: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Monthly Fee</label>
                    <Input
                      type="number"
                      placeholder="e.g., 5000"
                      value={formData.monthlyFee}
                      onChange={(e) => setFormData({ ...formData, monthlyFee: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    {editingId ? "Update" : "Add"} Room
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false)
                      setEditingId(null)
                      setFormData({ roomNumber: "", capacity: "", seaters: "", monthlyFee: "" })
                    }}
                    className="border-slate-600 text-slate-300"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4">
          {rooms.map((room) => (
            <Card key={room.id} className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">Room {room.roomNumber}</h3>
                    <div className="grid grid-cols-3 gap-4 mt-2 text-sm">
                      <div>
                        <p className="text-slate-400">Capacity</p>
                        <p className="text-white font-semibold">{room.capacity} persons</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Seaters</p>
                        <p className="text-white font-semibold">{room.seaters}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Monthly Fee</p>
                        <p className="text-white font-semibold">₹{room.monthlyFee}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleEdit(room)}
                      variant="outline"
                      size="sm"
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button onClick={() => deleteRoom(room.id)} variant="destructive" size="sm">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
