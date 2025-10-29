import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with actual database calls
const students = [
  { id: 1, email: "student1@hostel.com", name: "John Doe", phone: "9876543211", course: "B.TECH", room: "102" },
  { id: 2, email: "student2@hostel.com", name: "Jane Smith", phone: "9876543212", course: "B.SC", room: "103" },
]

export async function GET() {
  return NextResponse.json({ success: true, data: students })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newStudent = {
      id: Math.max(...students.map((s) => s.id), 0) + 1,
      ...body,
    }
    students.push(newStudent)
    return NextResponse.json({ success: true, data: newStudent }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to register student" }, { status: 500 })
  }
}
