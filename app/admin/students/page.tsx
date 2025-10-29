"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useStore, type Student } from "@/lib/store"
import { Trash2, Edit2, Plus, Download } from "lucide-react"

export default function StudentsPage() {
  const router = useRouter()
  const adminAuth = useStore((state) => state.adminAuth)
  const students = useStore((state) => state.students)
  const rooms = useStore((state) => state.rooms)
  const courses = useStore((state) => state.courses)
  const addStudent = useStore((state) => state.addStudent)
  const updateStudent = useStore((state) => state.updateStudent)
  const deleteStudent = useStore((state) => state.deleteStudent)

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    rollNumber: "",
    course: "",
    roomId: "",
  })

  useEffect(() => {
    if (!adminAuth) {
      router.push("/admin/login")
    }
  }, [adminAuth, router])

  if (!adminAuth) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.rollNumber || !formData.course) return

    if (editingId) {
      updateStudent(editingId, {
        ...formData,
        roomId: formData.roomId || undefined,
      })
      setEditingId(null)
    } else {
      addStudent({
        id: Date.now().toString(),
        ...formData,
        roomId: formData.roomId || undefined,
        registrationDate: new Date().toISOString().split("T")[0],
      })
    }
    setFormData({ name: "", email: "", phone: "", rollNumber: "", course: "", roomId: "" })
    setShowForm(false)
  }

  const handleEdit = (student: Student) => {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      rollNumber: student.rollNumber,
      course: student.course,
      roomId: student.roomId || "",
    })
    setEditingId(student.id)
    setShowForm(true)
  }

  const handlePrint = () => {
    const printContent = `
      <html>
        <head>
          <title>Student Profiles</title>
          <style>
            body { font-family: Arial; margin: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #4CAF50; color: white; }
          </style>
        </head>
        <body>
          <h1>Student Profiles Report</h1>
          <table>
            <tr>
              <th>Name</th>
              <th>Roll Number</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Room</th>
            </tr>
            ${students
              .map(
                (s) => `
              <tr>
                <td>${s.name}</td>
                <td>${s.rollNumber}</td>
                <td>${s.email}</td>
                <td>${s.phone}</td>
                <td>${s.course}</td>
                <td>${s.roomId ? `Room ${rooms.find((r) => r.id === s.roomId)?.roomNumber}` : "Not Assigned"}</td>
              </tr>
            `,
              )
              .join("")}
          </table>
        </body>
      </html>
    `
    const printWindow = window.open("", "", "height=400,width=800")
    printWindow?.document.write(printContent)
    printWindow?.document.close()
    printWindow?.print()
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="admin" userName={adminAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Students</h1>
            <p className="text-slate-400 mt-1">Manage student registrations</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handlePrint}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700 flex items-center gap-2 bg-transparent"
            >
              <Download size={18} />
              Print
            </Button>
            <Button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  rollNumber: "",
                  course: "",
                  roomId: "",
                })
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
            >
              <Plus size={18} />
              Add Student
            </Button>
          </div>
        </div>

        {showForm && (
          <Card className="bg-slate-800 border-slate-700 mb-8">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                    <Input
                      type="text"
                      placeholder="Student name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                    <Input
                      type="email"
                      placeholder="student@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
                    <Input
                      type="tel"
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Roll Number</label>
                    <Input
                      type="text"
                      placeholder="CS001"
                      value={formData.rollNumber}
                      onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Course</label>
                    <select
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2"
                    >
                      <option value="">Select Course</option>
                      {courses.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Room</label>
                    <select
                      value={formData.roomId}
                      onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2"
                    >
                      <option value="">Select Room (Optional)</option>
                      {rooms.map((r) => (
                        <option key={r.id} value={r.id}>
                          Room {r.roomNumber}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    {editingId ? "Update" : "Add"} Student
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false)
                      setEditingId(null)
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        rollNumber: "",
                        course: "",
                        roomId: "",
                      })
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
          {students.map((student) => (
            <Card key={student.id} className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">{student.name}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2 text-sm">
                      <div>
                        <p className="text-slate-400">Roll Number</p>
                        <p className="text-white font-semibold">{student.rollNumber}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Email</p>
                        <p className="text-white font-semibold">{student.email}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Course</p>
                        <p className="text-white font-semibold">{student.course}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Room</p>
                        <p className="text-white font-semibold">
                          {student.roomId
                            ? `Room ${rooms.find((r) => r.id === student.roomId)?.roomNumber}`
                            : "Not Assigned"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleEdit(student)}
                      variant="outline"
                      size="sm"
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button onClick={() => deleteStudent(student.id)} variant="destructive" size="sm">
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
