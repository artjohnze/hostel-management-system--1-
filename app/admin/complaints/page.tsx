"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"

export default function ComplaintsPage() {
  const router = useRouter()
  const adminAuth = useStore((state) => state.adminAuth)
  const complaints = useStore((state) => state.complaints)
  const updateComplaint = useStore((state) => state.updateComplaint)

  useEffect(() => {
    if (!adminAuth) {
      router.push("/admin/login")
    }
  }, [adminAuth, router])

  if (!adminAuth) return null

  const handleStatusChange = (id: string, status: "pending" | "in-progress" | "resolved") => {
    updateComplaint(id, {
      status,
      resolvedAt: status === "resolved" ? new Date().toISOString().split("T")[0] : undefined,
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <AlertCircle className="text-yellow-400" size={20} />
      case "in-progress":
        return <Clock className="text-blue-400" size={20} />
      case "resolved":
        return <CheckCircle className="text-green-400" size={20} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar userType="admin" userName={adminAuth.name} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Complaints</h1>
          <p className="text-slate-400 mb-8">Manage student complaints</p>
        </div>

        <div className="grid gap-4">
          {complaints.map((complaint) => (
            <Card key={complaint.id} className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">{getStatusIcon(complaint.status)}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">{complaint.title}</h3>
                      <p className="text-slate-400 text-sm mt-1">{complaint.studentName}</p>
                      <p className="text-slate-300 mt-3">{complaint.description}</p>
                      <p className="text-slate-500 text-xs mt-2">Reported on: {complaint.createdAt}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleStatusChange(complaint.id, "pending")}
                      variant={complaint.status === "pending" ? "default" : "outline"}
                      size="sm"
                      className={
                        complaint.status === "pending"
                          ? "bg-yellow-600 hover:bg-yellow-700"
                          : "border-slate-600 text-slate-300"
                      }
                    >
                      Pending
                    </Button>
                    <Button
                      onClick={() => handleStatusChange(complaint.id, "in-progress")}
                      variant={complaint.status === "in-progress" ? "default" : "outline"}
                      size="sm"
                      className={
                        complaint.status === "in-progress"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "border-slate-600 text-slate-300"
                      }
                    >
                      In Progress
                    </Button>
                    <Button
                      onClick={() => handleStatusChange(complaint.id, "resolved")}
                      variant={complaint.status === "resolved" ? "default" : "outline"}
                      size="sm"
                      className={
                        complaint.status === "resolved"
                          ? "bg-green-600 hover:bg-green-700"
                          : "border-slate-600 text-slate-300"
                      }
                    >
                      Resolved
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
