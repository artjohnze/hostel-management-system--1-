"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useStore, type Course } from "@/lib/store"
import { Trash2, Edit2, Plus } from "lucide-react"

export default function CoursesPage() {
  const router = useRouter()
  const adminAuth = useStore((state) => state.adminAuth)
  const courses = useStore((state) => state.courses)
  const addCourse = useStore((state) => state.addCourse)
  const updateCourse = useStore((state) => state.updateCourse)
  const deleteCourse = useStore((state) => state.deleteCourse)

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: "", duration: "" })

  useEffect(() => {
    if (!adminAuth) {
      router.push("/admin/login")
    }
  }, [adminAuth, router])

  if (!adminAuth) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.duration) return

    if (editingId) {
      updateCourse(editingId, formData)
      setEditingId(null)
    } else {
      addCourse({
        id: Date.now().toString(),
        ...formData,
      })
    }
    setFormData({ name: "", duration: "" })
    setShowForm(false)
  }

  const handleEdit = (course: Course) => {
    setFormData({ name: course.name, duration: course.duration })
    setEditingId(course.id)
    setShowForm(true)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="admin" userName={adminAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Courses</h1>
            <p className="text-slate-400 mt-1">Manage hostel courses</p>
          </div>
          <Button
            onClick={() => {
              setShowForm(!showForm)
              setEditingId(null)
              setFormData({ name: "", duration: "" })
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
          >
            <Plus size={18} />
            Add Course
          </Button>
        </div>

        {showForm && (
          <Card className="bg-slate-800 border-slate-700 mb-8">
            <CardHeader>
              <CardTitle className="text-white">{editingId ? "Edit Course" : "Add New Course"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Course Name</label>
                  <Input
                    type="text"
                    placeholder="e.g., B.Tech Computer Science"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Duration</label>
                  <Input
                    type="text"
                    placeholder="e.g., 4 years"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    {editingId ? "Update" : "Add"} Course
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false)
                      setEditingId(null)
                      setFormData({ name: "", duration: "" })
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
          {courses.map((course) => (
            <Card key={course.id} className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{course.name}</h3>
                    <p className="text-slate-400 text-sm">Duration: {course.duration}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleEdit(course)}
                      variant="outline"
                      size="sm"
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button onClick={() => deleteCourse(course.id)} variant="destructive" size="sm">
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
