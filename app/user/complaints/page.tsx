"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useStore } from "@/lib/store"
import { Plus } from "lucide-react"

export default function ComplaintsPage() {
  const router = useRouter()
  const userAuth = useStore((state) => state.userAuth)
  const complaints = useStore((state) => state.complaints)
  const addComplaint = useStore((state) => state.addComplaint)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ title: "", description: "" })

  useEffect(() => {
    if (!userAuth) {
      router.push("/user/login")
    }
  }, [userAuth, router])

  if (!userAuth) return null

  const userComplaints = complaints.filter((c) => c.studentId === userAuth.id)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.description) return

    addComplaint({
      id: Date.now().toString(),
      studentId: userAuth.id,
      studentName: userAuth.name,
      title: formData.title,
      description: formData.description,
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
    })

    setFormData({ title: "", description: "" })
    setShowForm(false)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="user" userName={userAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Complaints</h1>
            <p className="text-slate-400 mt-1">Register and track your complaints</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
          >
            <Plus size={18} />
            New Complaint
          </Button>
        </div>

        {showForm && (
          <Card className="bg-slate-800 border-slate-700 mb-8">
            <CardHeader>
              <CardTitle className="text-white">Register Complaint</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                  <Input
                    type="text"
                    placeholder="e.g., Water supply issue"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                  <textarea
                    placeholder="Describe your complaint in detail..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 min-h-24"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Submit Complaint
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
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
          {userComplaints.length > 0 ? (
            userComplaints.map((complaint) => (
              <Card key={complaint.id} className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">{complaint.title}</h3>
                      <p className="text-slate-300 mt-2">{complaint.description}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <span
                          className={`px-3 py-1 rounded text-sm font-semibold ${
                            complaint.status === "pending"
                              ? "bg-yellow-900/30 text-yellow-400"
                              : complaint.status === "in-progress"
                                ? "bg-blue-900/30 text-blue-400"
                                : "bg-green-900/30 text-green-400"
                          }`}
                        >
                          {complaint.status}
                        </span>
                        <span className="text-slate-500 text-sm">Reported: {complaint.createdAt}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <p className="text-slate-400">No complaints filed yet.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
