"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { getNotificationsForUser, getUnreadCount, type Notification } from "@/lib/notifications"

export function useNotifications() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      const userNotifications = getNotificationsForUser(user.id)
      const unread = getUnreadCount(user.id)
      setNotifications(userNotifications)
      setUnreadCount(unread)
      setLoading(false)

      // In a real app, you would set up WebSocket or polling here
      // to get real-time updates
      const interval = setInterval(() => {
        const updatedNotifications = getNotificationsForUser(user.id)
        const updatedUnread = getUnreadCount(user.id)
        setNotifications(updatedNotifications)
        setUnreadCount(updatedUnread)
      }, 30000) // Check every 30 seconds

      return () => clearInterval(interval)
    } else {
      setNotifications([])
      setUnreadCount(0)
      setLoading(false)
    }
  }, [user])

  return {
    notifications,
    unreadCount,
    loading,
    refreshNotifications: () => {
      if (user) {
        const userNotifications = getNotificationsForUser(user.id)
        const unread = getUnreadCount(user.id)
        setNotifications(userNotifications)
        setUnreadCount(unread)
      }
    },
  }
}
