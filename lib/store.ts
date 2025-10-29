// Global state management for the application
import { create } from "zustand"

export interface Admin {
  id: string
  email: string
  name: string
  phone: string
}

export interface User {
  id: string
  email: string
  name: string
  phone: string
  rollNumber: string
  course: string
  roomId?: string
}

export interface Course {
  id: string
  name: string
  duration: string
}

export interface Room {
  id: string
  roomNumber: string
  capacity: number
  seaters: number
  monthlyFee: number
  occupancy: number
}

export interface Student {
  id: string
  name: string
  email: string
  phone: string
  rollNumber: string
  course: string
  roomId?: string
  registrationDate: string
}

export interface Complaint {
  id: string
  studentId: string
  studentName: string
  title: string
  description: string
  status: "pending" | "in-progress" | "resolved"
  createdAt: string
  resolvedAt?: string
}

export interface Feedback {
  id: string
  studentId: string
  studentName: string
  message: string
  rating: number
  createdAt: string
}

interface StoreState {
  // Auth
  adminAuth: Admin | null
  userAuth: User | null
  setAdminAuth: (admin: Admin | null) => void
  setUserAuth: (user: User | null) => void

  // Admin data
  courses: Course[]
  rooms: Room[]
  students: Student[]
  complaints: Complaint[]
  feedbacks: Feedback[]

  // Admin actions
  addCourse: (course: Course) => void
  updateCourse: (id: string, course: Partial<Course>) => void
  deleteCourse: (id: string) => void

  addRoom: (room: Room) => void
  updateRoom: (id: string, room: Partial<Room>) => void
  deleteRoom: (id: string) => void

  addStudent: (student: Student) => void
  updateStudent: (id: string, student: Partial<Student>) => void
  deleteStudent: (id: string) => void

  addComplaint: (complaint: Complaint) => void
  updateComplaint: (id: string, complaint: Partial<Complaint>) => void

  addFeedback: (feedback: Feedback) => void
}

export const useStore = create<StoreState>((set) => ({
  adminAuth: null,
  userAuth: null,
  setAdminAuth: (admin) => set({ adminAuth: admin }),
  setUserAuth: (user) => set({ userAuth: user }),

  courses: [
    { id: "1", name: "B.Tech Computer Science", duration: "4 years" },
    { id: "2", name: "B.Tech Mechanical Engineering", duration: "4 years" },
    { id: "3", name: "B.Tech Civil Engineering", duration: "4 years" },
  ],
  rooms: [
    { id: "1", roomNumber: "101", capacity: 2, seaters: 2, monthlyFee: 5000, occupancy: 1 },
    { id: "2", roomNumber: "102", capacity: 3, seaters: 3, monthlyFee: 6000, occupancy: 2 },
    { id: "3", roomNumber: "201", capacity: 2, seaters: 1, monthlyFee: 5000, occupancy: 1 },
  ],
  students: [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      phone: "9876543210",
      rollNumber: "CS001",
      course: "B.Tech Computer Science",
      roomId: "1",
      registrationDate: "2024-01-15",
    },
  ],
  complaints: [
    {
      id: "1",
      studentId: "1",
      studentName: "John Doe",
      title: "Water Supply Issue",
      description: "No water supply in room 101",
      status: "pending",
      createdAt: "2024-01-20",
    },
  ],
  feedbacks: [
    {
      id: "1",
      studentId: "1",
      studentName: "John Doe",
      message: "Great hostel facilities",
      rating: 4,
      createdAt: "2024-01-22",
    },
  ],

  addCourse: (course) =>
    set((state) => ({
      courses: [...state.courses, course],
    })),
  updateCourse: (id, course) =>
    set((state) => ({
      courses: state.courses.map((c) => (c.id === id ? { ...c, ...course } : c)),
    })),
  deleteCourse: (id) =>
    set((state) => ({
      courses: state.courses.filter((c) => c.id !== id),
    })),

  addRoom: (room) =>
    set((state) => ({
      rooms: [...state.rooms, room],
    })),
  updateRoom: (id, room) =>
    set((state) => ({
      rooms: state.rooms.map((r) => (r.id === id ? { ...r, ...room } : r)),
    })),
  deleteRoom: (id) =>
    set((state) => ({
      rooms: state.rooms.filter((r) => r.id !== id),
    })),

  addStudent: (student) =>
    set((state) => ({
      students: [...state.students, student],
    })),
  updateStudent: (id, student) =>
    set((state) => ({
      students: state.students.map((s) => (s.id === id ? { ...s, ...student } : s)),
    })),
  deleteStudent: (id) =>
    set((state) => ({
      students: state.students.filter((s) => s.id !== id),
    })),

  addComplaint: (complaint) =>
    set((state) => ({
      complaints: [...state.complaints, complaint],
    })),
  updateComplaint: (id, complaint) =>
    set((state) => ({
      complaints: state.complaints.map((c) => (c.id === id ? { ...c, ...complaint } : c)),
    })),

  addFeedback: (feedback) =>
    set((state) => ({
      feedbacks: [...state.feedbacks, feedback],
    })),
}))
