"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { Star } from "lucide-react"

export default function FeedbackPage() {
  const router = useRouter()
  const adminAuth = useStore((state) => state.adminAuth)
  const feedbacks = useStore((state) => state.feedbacks)

  useEffect(() => {
    if (!adminAuth) {
      router.push("/admin/login")
    }
  }, [adminAuth, router])

  if (!adminAuth) return null

  const averageRating =
    feedbacks.length > 0 ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1) : 0

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="admin" userName={adminAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Feedback</h1>
          <p className="text-slate-400">Student feedback and ratings</p>
        </div>

        <Card className="bg-slate-800 border-slate-700 mb-8">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-slate-400 text-sm">Average Rating</p>
                <p className="text-4xl font-bold text-white">{averageRating}</p>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className={
                      i < Math.round(Number.parseFloat(averageRating as string))
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-slate-600"
                    }
                  />
                ))}
              </div>
              <div className="ml-auto text-right">
                <p className="text-slate-400 text-sm">Total Feedbacks</p>
                <p className="text-3xl font-bold text-white">{feedbacks.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {feedbacks.map((feedback) => (
            <Card key={feedback.id} className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-white">{feedback.studentName}</h3>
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
                    <p className="text-slate-500 text-xs mt-2">Submitted on: {feedback.createdAt}</p>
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
