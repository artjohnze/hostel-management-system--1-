"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const router = useRouter()
  const [userType, setUserType] = useState<"admin" | "user" | null>(null)

  const handleAdminLogin = () => {
    router.push("/admin/login")
  }

  const handleUserLogin = () => {
    router.push("/user/login")
  }

  const handleUserRegister = () => {
    router.push("/user/register")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">StreamLine</h1>
          <p className="text-slate-300">Hostel Management System</p>
        </div>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="text-center">
            <CardTitle className="text-white">Welcome</CardTitle>
            <CardDescription className="text-slate-400">Select your role to continue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleAdminLogin} className="w-full bg-blue-600 hover:bg-blue-700 text-white" size="lg">
              Admin Login
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-600"></span>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-slate-800 text-slate-400">or</span>
              </div>
            </div>
            <Button
              onClick={handleUserLogin}
              variant="outline"
              className="w-full border-slate-600 text-white hover:bg-slate-700 bg-transparent"
              size="lg"
            >
              User Login
            </Button>
            <Button
              onClick={handleUserRegister}
              variant="ghost"
              className="w-full text-slate-300 hover:text-white hover:bg-slate-700"
              size="lg"
            >
              New User? Register
            </Button>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-slate-400 text-sm">
          <p>© 2025 StreamLine Hostel Management. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
