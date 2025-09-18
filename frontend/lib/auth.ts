export type UserRole = "citizen" | "government" | "repair_worker" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  status: "pending" | "approved" | "rejected"
  createdAt: Date
  approvedBy?: string
  categories?: string[] // For repair workers - their specializations
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (email: string, password: string, name: string, role: UserRole) => Promise<void>
  loading: boolean
}

// Mock user data for frontend demonstration
export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@city.gov",
    name: "System Administrator",
    role: "admin",
    status: "approved",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    email: "john.citizen@email.com",
    name: "John Citizen",
    role: "citizen",
    status: "approved",
    createdAt: new Date("2024-01-15"),
    approvedBy: "1",
  },
  {
    id: "3",
    email: "gov.staff@city.gov",
    name: "Government Staff",
    role: "government",
    status: "approved",
    createdAt: new Date("2024-01-10"),
    approvedBy: "1",
  },
  {
    id: "4",
    email: "repair.worker@city.gov",
    name: "Repair Worker",
    role: "repair_worker",
    status: "approved",
    createdAt: new Date("2024-01-20"),
    approvedBy: "1",
  },
]

// Mock authentication functions
export const authenticateUser = async (email: string, password: string): Promise<User | null> => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const user = mockUsers.find((u) => u.email === email)
  if (user && user.status === "approved" && password === "demo123") {
    return user
  }
  return null
}

export const registerUser = async (email: string, password: string, name: string, role: UserRole, categories?: string[]): Promise<User> => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const newUser: User = {
    id: Date.now().toString(),
    email,
    name,
    role,
    status: role === "citizen" ? "approved" : "pending", // Citizens auto-approved, others need admin approval
    createdAt: new Date(),
    categories: role === "repair_worker" ? categories : undefined,
  }

  mockUsers.push(newUser)
  return newUser
}
