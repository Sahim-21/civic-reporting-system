"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getUserStats } from "@/lib/admin"
import { mockReports } from "@/lib/reports"
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Users, FileText, CheckCircle, Clock, TrendingUp, AlertTriangle } from "lucide-react"

export function SystemStats() {
  const userStats = getUserStats()

  const getUserRoleData = () => [
    { role: "Citizens", count: userStats.citizens, color: "#8b5cf6" },
    { role: "Government", count: userStats.government, color: "#06b6d4" },
    { role: "Repair Workers", count: userStats.repairWorkers, color: "#10b981" },
    { role: "Admins", count: userStats.admins, color: "#f59e0b" },
  ]

  const getReportStats = () => {
    const total = mockReports.length
    const resolved = mockReports.filter((r) => r.status === "resolved").length
    const pending = mockReports.filter((r) => r.status === "submitted").length
    const inProgress = mockReports.filter((r) => r.status === "in_progress").length

    return { total, resolved, pending, inProgress }
  }

  const reportStats = getReportStats()
  const userRoleData = getUserRoleData()

  const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"]

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-2xl font-bold">{userStats.total}</div>
                <p className="text-xs text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-2xl font-bold text-yellow-600">{userStats.pending}</div>
                <p className="text-xs text-muted-foreground">Pending Approval</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-2xl font-bold">{reportStats.total}</div>
                <p className="text-xs text-muted-foreground">Total Reports</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-2xl font-bold text-green-600">{reportStats.resolved}</div>
                <p className="text-xs text-muted-foreground">Resolved Issues</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>User Distribution</CardTitle>
            <CardDescription>Users by role type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={userRoleData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ role, percent }) => `${role} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {userRoleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">User Approval Rate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-green-500"
                      style={{
                        width: `${(userStats.approved / userStats.total) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium">
                    {Math.round((userStats.approved / userStats.total) * 100)}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Report Resolution Rate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{
                        width: `${(reportStats.resolved / reportStats.total) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium">
                    {Math.round((reportStats.resolved / reportStats.total) * 100)}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Active Issues</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">{reportStats.pending + reportStats.inProgress}</Badge>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Pending User Approvals</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={userStats.pending > 0 ? "destructive" : "outline"}>{userStats.pending}</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity Summary */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>System Overview</CardTitle>
            <CardDescription>Current system status and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="font-medium text-sm">System Status</span>
                </div>
                <p className="text-2xl font-bold text-green-600">Healthy</p>
                <p className="text-xs text-muted-foreground">All systems operational</p>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  <span className="font-medium text-sm">Alerts</span>
                </div>
                <p className="text-2xl font-bold text-yellow-600">{userStats.pending}</p>
                <p className="text-xs text-muted-foreground">Pending user approvals</p>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="h-4 w-4 text-blue-500" />
                  <span className="font-medium text-sm">Active Users</span>
                </div>
                <p className="text-2xl font-bold text-blue-600">{userStats.approved}</p>
                <p className="text-xs text-muted-foreground">Approved and active</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
