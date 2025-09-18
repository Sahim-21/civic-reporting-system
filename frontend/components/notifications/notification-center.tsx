"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import {
  getNotificationsForUser,
  markAsRead,
  markAllAsRead,
  formatTimeAgo,
  getNotificationColor,
  type Notification,
  type NotificationType,
} from "@/lib/notifications"
import { Bell, CheckCheck, FileText, Wrench, UserCheck, Settings } from "lucide-react"
import { useRouter } from "next/navigation"

export function NotificationCenter() {
  const { user } = useAuth()
  const router = useRouter()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [activeTab, setActiveTab] = useState("all")

  useEffect(() => {
    if (user) {
      const userNotifications = getNotificationsForUser(user.id)
      setNotifications(userNotifications)
    }
  }, [user])

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.read) {
      await markAsRead(notification.id)
      setNotifications((prev) => prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n)))
    }

    if (notification.actionUrl) {
      router.push(notification.actionUrl)
    }
  }

  const handleMarkAllRead = async () => {
    if (user) {
      await markAllAsRead(user.id)
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    }
  }

  const getFilteredNotifications = () => {
    switch (activeTab) {
      case "unread":
        return notifications.filter((n) => !n.read)
      case "report_update":
        return notifications.filter((n) => n.type === "report_update")
      case "assignment":
        return notifications.filter((n) => n.type === "assignment")
      case "approval":
        return notifications.filter((n) => n.type === "approval")
      default:
        return notifications
    }
  }

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case "report_update":
        return <FileText className="h-4 w-4" />
      case "assignment":
        return <Wrench className="h-4 w-4" />
      case "approval":
        return <UserCheck className="h-4 w-4" />
      case "system":
        return <Settings className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length
  const filteredNotifications = getFilteredNotifications()

  if (!user) return null

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">Stay updated on your reports and system activities</p>
        </div>
        {unreadCount > 0 && (
          <Button onClick={handleMarkAllRead}>
            <CheckCheck className="h-4 w-4 mr-2" />
            Mark all read ({unreadCount})
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Notification Center</span>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount} unread
              </Badge>
            )}
          </CardTitle>
          <CardDescription>Manage your notifications and stay informed</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread</TabsTrigger>
              <TabsTrigger value="report_update">Reports</TabsTrigger>
              <TabsTrigger value="assignment">Jobs</TabsTrigger>
              <TabsTrigger value="approval">Approvals</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">No notifications</h3>
                  <p className="text-muted-foreground">
                    {activeTab === "unread" ? "All caught up! No unread notifications." : "No notifications to show."}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredNotifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleNotificationClick(notification)}
                      getIcon={getNotificationIcon}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

interface NotificationItemProps {
  notification: Notification
  onClick: () => void
  getIcon: (type: NotificationType) => React.ReactNode
}

function NotificationItem({ notification, onClick, getIcon }: NotificationItemProps) {
  return (
    <div
      className={`p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors ${
        !notification.read ? "bg-blue-50/50 border-blue-200" : ""
      }`}
      onClick={onClick}
    >
      <div className="flex items-start space-x-3">
        <div className={`mt-0.5 ${getNotificationColor(notification.type)}`}>{getIcon(notification.type)}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h3 className="text-sm font-medium">{notification.title}</h3>
            {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />}
          </div>
          <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">{formatTimeAgo(notification.createdAt)}</p>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs">
                {notification.type.replace("_", " ")}
              </Badge>
              {notification.actionUrl && (
                <Badge variant="outline" className="text-xs">
                  Click to view
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
