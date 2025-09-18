export type NotificationType = "report_update" | "assignment" | "approval" | "system"

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  createdAt: Date
  actionUrl?: string
  metadata?: Record<string, any>
}

// Mock notifications data
export const mockNotifications: Notification[] = [
  {
    id: "1",
    userId: "2", // citizen
    type: "report_update",
    title: "Report Status Updated",
    message: "Your pothole report on Main Street has been assigned to a repair worker.",
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    actionUrl: "/citizen",
    metadata: { reportId: "1" },
  },
  {
    id: "2",
    userId: "4", // repair worker
    type: "assignment",
    title: "New Job Assignment",
    message: "You have been assigned to repair a pothole on Main Street.",
    read: false,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    actionUrl: "/repair-worker",
    metadata: { reportId: "1" },
  },
  {
    id: "3",
    userId: "3", // government
    type: "report_update",
    title: "New Report Submitted",
    message: "A new streetlight issue has been reported on Oak Avenue.",
    read: true,
    createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    actionUrl: "/government",
    metadata: { reportId: "2" },
  },
  {
    id: "4",
    userId: "1", // admin
    type: "approval",
    title: "User Approval Required",
    message: "A new government staff member is waiting for approval.",
    read: false,
    createdAt: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    actionUrl: "/admin",
  },
]

export const getNotificationsForUser = (userId: string): Notification[] => {
  return mockNotifications
    .filter((notification) => notification.userId === userId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export const getUnreadCount = (userId: string): number => {
  return mockNotifications.filter((notification) => notification.userId === userId && !notification.read).length
}

export const markAsRead = async (notificationId: string): Promise<void> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 300))

  const notification = mockNotifications.find((n) => n.id === notificationId)
  if (notification) {
    notification.read = true
  }
}

export const markAllAsRead = async (userId: string): Promise<void> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 500))

  mockNotifications
    .filter((notification) => notification.userId === userId)
    .forEach((notification) => {
      notification.read = true
    })
}

export const createNotification = async (notification: Omit<Notification, "id" | "createdAt">): Promise<void> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 300))

  const newNotification: Notification = {
    ...notification,
    id: Date.now().toString(),
    createdAt: new Date(),
  }

  mockNotifications.push(newNotification)
}

export const getNotificationIcon = (type: NotificationType): string => {
  switch (type) {
    case "report_update":
      return "📋"
    case "assignment":
      return "🔧"
    case "approval":
      return "👤"
    case "system":
      return "⚙️"
    default:
      return "📢"
  }
}

export const getNotificationColor = (type: NotificationType): string => {
  switch (type) {
    case "report_update":
      return "text-blue-600"
    case "assignment":
      return "text-orange-600"
    case "approval":
      return "text-green-600"
    case "system":
      return "text-gray-600"
    default:
      return "text-gray-600"
  }
}

export const formatTimeAgo = (date: Date): string => {
  const now = new Date()
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

  if (diffInMinutes < 1) return "Just now"
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`

  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) return `${diffInHours}h ago`

  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 7) return `${diffInDays}d ago`

  return date.toLocaleDateString()
}
