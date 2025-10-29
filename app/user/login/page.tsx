"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useStore } from "@/lib/store"
import Link from "next/link"

export default function UserLogin() {
  const router = useRouter()
  const setUserAuth = useStore((state) => state.setUserAuth)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Demo credentials
    if (email === "student@hostel.com" && password === "student123") {
      setUserAuth({
        id: "1",
        email,
        name: "John Doe",
        phone: "9876543210",
        rollNumber: "CS001",
        course: "B.Tech Computer Science",
        roomId: "1",
      })
      router.push("/user/dashboard")
    } else {
      setError("Invalid email or password. Use student@hostel.com / student123")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">StreamLine</h1>
          <p className="text-slate-300">Student Login</p>
        </div>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Student Access</CardTitle>
            <CardDescription className="text-slate-400">Enter your credentials to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-900/20 border border-red-700 rounded-lg text-red-400 text-sm">{error}</div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="student@hostel.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Login
              </Button>
            </form>

            <div className="mt-4 text-center space-y-2">
              <Link href="/user/register" className="block text-blue-400 hover:text-blue-300 text-sm">
                New User? Register
              </Link>
              <Link href="/" className="block text-blue-400 hover:text-blue-300 text-sm">
                Back to Home
              </Link>
            </div>

            <div className="mt-4 p-3 bg-slate-700/50 rounded-lg text-slate-300 text-xs">
              <p className="font-semibold mb-1">Demo Credentials:</p>
              <p>Email: student@hostel.com</p>
              <p>Password: student123</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
