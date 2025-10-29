import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with actual database calls
const courses = [
  {
    id: 1,
    course_name: "Bachelor of Technology",
    course_code: "B.TECH",
    description: "Engineering Degree Program",
    duration: 48,
  },
  {
    id: 2,
    course_name: "Bachelor of Science",
    course_code: "B.SC",
    description: "Science Degree Program",
    duration: 36,
  },
  {
    id: 3,
    course_name: "Bachelor of Commerce",
    course_code: "B.COM",
    description: "Commerce Degree Program",
    duration: 36,
  },
]

export async function GET() {
  return NextResponse.json({ success: true, data: courses })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newCourse = {
      id: Math.max(...courses.map((c) => c.id), 0) + 1,
      ...body,
    }
    courses.push(newCourse)
    return NextResponse.json({ success: true, data: newCourse }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create course" }, { status: 500 })
  }
}
