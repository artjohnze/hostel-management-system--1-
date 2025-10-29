import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with actual database calls
const rooms = [
  {
    id: 1,
    room_number: "101",
    capacity: 1,
    current_occupancy: 0,
    seater_type: "single",
    monthly_fees: 5000,
    status: "available",
  },
  {
    id: 2,
    room_number: "102",
    capacity: 2,
    current_occupancy: 1,
    seater_type: "double",
    monthly_fees: 8000,
    status: "available",
  },
  {
    id: 3,
    room_number: "103",
    capacity: 3,
    current_occupancy: 3,
    seater_type: "triple",
    monthly_fees: 10000,
    status: "full",
  },
  {
    id: 4,
    room_number: "104",
    capacity: 4,
    current_occupancy: 2,
    seater_type: "quad",
    monthly_fees: 12000,
    status: "available",
  },
]

export async function GET() {
  return NextResponse.json({ success: true, data: rooms })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newRoom = {
      id: Math.max(...rooms.map((r) => r.id), 0) + 1,
      ...body,
    }
    rooms.push(newRoom)
    return NextResponse.json({ success: true, data: newRoom }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create room" }, { status: 500 })
  }
}
