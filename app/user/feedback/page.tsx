"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { Plus, Star } from "lucide-react"

export default function FeedbackPage() {
  const router = useRouter()
  const userAuth = useStore((state) => state.userAuth)
  const feedbacks = useStore((state) => state.feedbacks)
  const addFeedback = useStore((state) => state.addFeedback)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ message: "", rating: 5 })

  useEffect(() => {
    if (!userAuth) {
      router.push("/user/login")
    }
  }, [userAuth, router])

  if (!userAuth) return null

  const userFeedbacks = feedbacks.filter((f) => f.studentId === userAuth.id)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.message) return

    addFeedback({
      id: Date.now().toString(),
      studentId: userAuth.id,
      studentName: userAuth.name,
      message: formData.message,
      rating: formData.rating,
      createdAt: new Date().toISOString().split("T")[0],
    })

    setFormData({ message: "", rating: 5 })
    setShowForm(false)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="user" userName={userAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Feedback</h1>
            <p className="text-slate-400 mt-1">Share your feedback about the hostel</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
          >
            <Plus size={18} />
            Give Feedback
          </Button>
        </div>

        {showForm && (
          <Card className="bg-slate-800 border-slate-700 mb-8">
            <CardHeader>
              <CardTitle className="text-white">Submit Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="focus:outline-none"
                      >
                        <Star
                          size={32}
                          className={star <= formData.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-600"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                  <textarea
                    placeholder="Share your feedback..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 min-h-24"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Submit Feedback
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
          {userFeedbacks.length > 0 ? (
            userFeedbacks.map((feedback) => (
              <Card key={feedback.id} className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className={i < feedback.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-600"}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-300">{feedback.message}</p>
                      <p className="text-slate-500 text-xs mt-2">Submitted: {feedback.createdAt}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <p className="text-slate-400">No feedback submitted yet.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
