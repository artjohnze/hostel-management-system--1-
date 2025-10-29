import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with actual database calls
const users = [
  { id: 1, email: "admin@hostel.com", password: "admin123", name: "Admin User", role: "admin" },
  { id: 2, email: "student@hostel.com", password: "student123", name: "Student User", role: "student" },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Find user (replace with database query)
    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Return user data (in production, create JWT token)
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
