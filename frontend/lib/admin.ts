import { mockUsers } from "./auth"

export const approveUser = async (userId: string, approvedBy: string): Promise<void> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const user = mockUsers.find((u) => u.id === userId)
  if (user) {
    user.status = "approved"
    user.approvedBy = approvedBy
  }
}

export const rejectUser = async (userId: string): Promise<void> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const user = mockUsers.find((u) => u.id === userId)
  if (user) {
    user.status = "rejected"
  }
}

export const deleteUser = async (userId: string): Promise<void> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const index = mockUsers.findIndex((u) => u.id === userId)
  if (index > -1) {
    mockUsers.splice(index, 1)
  }
}

export const getUserStats = () => {
  return {
    total: mockUsers.length,
    approved: mockUsers.filter((u) => u.status === "approved").length,
    pending: mockUsers.filter((u) => u.status === "pending").length,
    rejected: mockUsers.filter((u) => u.status === "rejected").length,
    citizens: mockUsers.filter((u) => u.role === "citizen").length,
    government: mockUsers.filter((u) => u.role === "government").length,
    repairWorkers: mockUsers.filter((u) => u.role === "repair_worker").length,
    admins: mockUsers.filter((u) => u.role === "admin").length,
  }
}

export const getPendingUsers = () => {
  return mockUsers.filter((u) => u.status === "pending")
}
