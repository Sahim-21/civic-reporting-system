"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockReports } from "@/lib/reports"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, Clock, CheckCircle, AlertTriangle } from "lucide-react"

export function AnalyticsDashboard() {
  const getReportsByType = () => {
    const types = mockReports.reduce(
      (acc, report) => {
        acc[report.type] = (acc[report.type] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(types).map(([type, count]) => ({
      type: type.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      count,
    }))
  }

  const getReportsByStatus = () => {
    const statuses = mockReports.reduce(
      (acc, report) => {
        acc[report.status] = (acc[report.status] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(statuses).map(([status, count]) => ({
      status: status.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      count,
    }))
  }

  const getReportsByPriority = () => {
    const priorities = mockReports.reduce(
      (acc, report) => {
        acc[report.priority] = (acc[report.priority] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(priorities).map(([priority, count]) => ({
      priority: priority.charAt(0).toUpperCase() + priority.slice(1),
      count,
    }))
  }

  const getResolutionTime = () => {
    const resolved = mockReports.filter((r) => r.status === "resolved" && r.resolvedAt)
    const avgTime =
      resolved.reduce((acc, report) => {
        const days = Math.floor((report.resolvedAt!.getTime() - report.submittedAt.getTime()) / (1000 * 60 * 60 * 24))
        return acc + days
      }, 0) / resolved.length

    return Math.round(avgTime) || 0
  }

  const reportsByType = getReportsByType()
  const reportsByStatus = getReportsByStatus()
  const reportsByPriority = getReportsByPriority()
  const avgResolutionTime = getResolutionTime()

  const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"]

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-2xl font-bold">{mockReports.length}</div>
                <p className="text-xs text-muted-foreground">Total Reports</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-2xl font-bold">{avgResolutionTime}</div>
                <p className="text-xs text-muted-foreground">Avg Resolution (days)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-2xl font-bold">{mockReports.filter((r) => r.status === "resolved").length}</div>
                <p className="text-xs text-muted-foreground">Resolved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-2xl font-bold">{mockReports.filter((r) => r.priority === "high").length}</div>
                <p className="text-xs text-muted-foreground">High Priority</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reports by Type */}
        <Card>
          <CardHeader>
            <CardTitle>Reports by Type</CardTitle>
            <CardDescription>Distribution of issue types reported</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={reportsByType}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Reports by Status */}
        <Card>
          <CardHeader>
            <CardTitle>Reports by Status</CardTitle>
            <CardDescription>Current status distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={reportsByStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, percent }) => `${status} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {reportsByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Priority Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Priority Distribution</CardTitle>
            <CardDescription>Reports categorized by priority level</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportsByPriority.map((item, index) => (
                <div key={item.priority} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        item.priority === "High" ? "destructive" : item.priority === "Medium" ? "default" : "secondary"
                      }
                    >
                      {item.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-muted rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-primary"
                        style={{
                          width: `${(item.count / mockReports.length) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest report submissions and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockReports
                .sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime())
                .slice(0, 5)
                .map((report) => (
                  <div key={report.id} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{report.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {report.submittedAt.toLocaleDateString()} • {report.location.address}
                      </p>
                    </div>
                    <Badge className={getStatusColor(report.status)} variant="outline">
                      {getStatusLabel(report.status)}
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    submitted: "Submitted",
    acknowledged: "Acknowledged",
    in_progress: "In Progress",
    resolved: "Resolved",
    rejected: "Rejected",
  }
  return labels[status] || status
}

function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    submitted: "bg-blue-100 text-blue-800",
    acknowledged: "bg-yellow-100 text-yellow-800",
    in_progress: "bg-orange-100 text-orange-800",
    resolved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  }
  return colors[status] || "bg-gray-100 text-gray-800"
}
