import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with actual database calls
const complaints = [
  {
    id: 1,
    student_id: 1,
    complaint_title: "Water Issue",
    complaint_description: "No water in room",
    complaint_status: "pending",
    priority: "high",
    admin_response: null,
  },
  {
    id: 2,
    student_id: 2,
    complaint_title: "Electricity Problem",
    complaint_description: "Light not working",
    complaint_status: "in_progress",
    priority: "medium",
    admin_response: "Electrician assigned",
  },
]

export async function GET() {
  return NextResponse.json({ success: true, data: complaints })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newComplaint = {
      id: Math.max(...complaints.map((c) => c.id), 0) + 1,
      ...body,
      complaint_status: "pending",
    }
    complaints.push(newComplaint)
    return NextResponse.json({ success: true, data: newComplaint }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create complaint" }, { status: 500 })
  }
}
