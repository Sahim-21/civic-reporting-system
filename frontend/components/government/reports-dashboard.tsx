"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  mockReports,
  getIssueTypeLabel,
  getStatusLabel,
  getStatusColor,
  getDepartmentLabel,
  getDepartmentColor,
  DEPARTMENT_CATEGORIES,
  type Report,
  type ReportStatus,
  type Department,
} from "@/lib/reports"
import { Search, Filter, MapPin, Calendar, User, AlertTriangle, Building2 } from "lucide-react"

export function ReportsDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<ReportStatus | "all">("all")
  const [departmentFilter, setDepartmentFilter] = useState<Department | "all">("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [locationFilter, setLocationFilter] = useState<string>("")
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)

  const filteredReports = mockReports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.address.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || report.status === statusFilter
    const matchesDepartment = departmentFilter === "all" || report.department === departmentFilter
    const matchesType = typeFilter === "all" || report.type === typeFilter
    const matchesLocation = !locationFilter || report.location.address.toLowerCase().includes(locationFilter.toLowerCase())

    return matchesSearch && matchesStatus && matchesDepartment && matchesType && matchesLocation
  })

  const getStatusCounts = () => {
    return {
      total: mockReports.length,
      submitted: mockReports.filter((r) => r.status === "submitted").length,
      acknowledged: mockReports.filter((r) => r.status === "acknowledged").length,
      in_progress: mockReports.filter((r) => r.status === "in_progress").length,
      resolved: mockReports.filter((r) => r.status === "resolved").length,
    }
  }

  const getDepartmentCounts = () => {
    const counts: Record<Department, number> = {
      infrastructure: 0,
      public_health: 0,
      municipality: 0,
      safety_security: 0,
      environment: 0,
    }

    mockReports.forEach((report) => {
      counts[report.department]++
    })

    return counts
  }

  const statusCounts = getStatusCounts()
  const departmentCounts = getDepartmentCounts()

  if (selectedReport) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setSelectedReport(null)}>
            ← Back to Dashboard
          </Button>
        </div>
        <ReportDetailView report={selectedReport} onUpdate={() => setSelectedReport(null)} />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Status Stats Cards */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5" />
          <span>Report Status Overview</span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{statusCounts.total}</div>
              <p className="text-xs text-muted-foreground">Total Reports</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{statusCounts.submitted}</div>
              <p className="text-xs text-muted-foreground">New</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">{statusCounts.acknowledged}</div>
              <p className="text-xs text-muted-foreground">Acknowledged</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">{statusCounts.in_progress}</div>
              <p className="text-xs text-muted-foreground">In Progress</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{statusCounts.resolved}</div>
              <p className="text-xs text-muted-foreground">Resolved</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
          <Building2 className="h-5 w-5" />
          <span>Department Distribution</span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(DEPARTMENT_CATEGORIES).map(([key, config]) => (
            <Card key={key}>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold">{departmentCounts[key as Department]}</div>
                <p className="text-xs text-muted-foreground">{config.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-11"
              />
            </div>

            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Filter by location..."
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="pl-10 h-11"
              />
            </div>

            <Select value={departmentFilter} onValueChange={(value: Department | "all") => setDepartmentFilter(value)}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {Object.entries(DEPARTMENT_CATEGORIES).map(([key, config]) => (
                  <SelectItem key={key} value={key}>
                    {config.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={(value: ReportStatus | "all") => setStatusFilter(value)}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
                <SelectItem value="acknowledged">Acknowledged</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Filter by issue type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Issue Types</SelectItem>
                {departmentFilter !== "all" ? (
                  // Show specific issue types for selected department
                  Object.entries(DEPARTMENT_CATEGORIES[departmentFilter].subcategories).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))
                ) : (
                  // Show all issue types across all departments
                  Object.entries(DEPARTMENT_CATEGORIES).flatMap(([deptKey, deptConfig]) =>
                    Object.entries(deptConfig.subcategories).map(([typeKey, label]) => (
                      <SelectItem key={`${deptKey}-${typeKey}`} value={typeKey}>
                        {label}
                      </SelectItem>
                    ))
                  )
                )}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reports List */}
      <Card>
        <CardHeader>
          <CardTitle>Reports ({filteredReports.length})</CardTitle>
          <CardDescription>Manage and track all civic issue reports</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredReports.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No reports match your filters.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div
                  key={report.id}
                  className="border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedReport(report)}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-medium">{report.title}</h3>
                        {report.priority === "high" && <AlertTriangle className="h-4 w-4 text-red-500" />}
                      </div>
                      <div className="flex items-center space-x-2 flex-wrap gap-2">
                        <Badge className={getDepartmentColor(report.department)}>
                          {getDepartmentLabel(report.department)}
                        </Badge>
                        <Badge variant="outline">{getIssueTypeLabel(report.type)}</Badge>
                        <Badge className={getStatusColor(report.status)}>{getStatusLabel(report.status)}</Badge>
                        <Badge
                          variant={
                            report.priority === "high"
                              ? "destructive"
                              : report.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {report.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{report.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{report.location.address}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{report.submittedAt.toLocaleDateString()}</span>
                        </div>
                        {report.assignedTo && (
                          <div className="flex items-center space-x-1">
                            <User className="h-3 w-3" />
                            <span>Assigned</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function ReportDetailView({ report, onUpdate }: { report: Report; onUpdate: () => void }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Report Details */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-2xl">{report.title}</CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge className={getDepartmentColor(report.department)}>
                    {getDepartmentLabel(report.department)}
                  </Badge>
                  <Badge variant="outline">{getIssueTypeLabel(report.type)}</Badge>
                  <Badge className={getStatusColor(report.status)}>{getStatusLabel(report.status)}</Badge>
                  <Badge
                    variant={
                      report.priority === "high"
                        ? "destructive"
                        : report.priority === "medium"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {report.priority} priority
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-medium mb-2">Description</h3>
              <p className="text-muted-foreground">{report.description}</p>
            </div>

            <div>
              <h3 className="font-medium mb-2">Location</h3>
              <div className="flex items-start space-x-2 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <div>
                  <p>{report.location.address}</p>
                  <p className="text-xs text-muted-foreground">
                    {report.location.latitude.toFixed(6)}, {report.location.longitude.toFixed(6)}
                  </p>
                </div>
              </div>
            </div>

            {report.images.length > 0 && (
              <div>
                <h3 className="font-medium mb-2">Photos</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {report.images.map((image, index) => (
                    <img
                      key={index}
                      src={image || "/placeholder.svg"}
                      alt={`Report image ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border"
                    />
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Actions Panel */}
      <div className="space-y-6">
        <AssignmentPanel report={report} onUpdate={onUpdate} />
        <StatusUpdatePanel report={report} onUpdate={onUpdate} />
      </div>
    </div>
  )
}

function AssignmentPanel({ report, onUpdate }: { report: Report; onUpdate: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Assignment</CardTitle>
      </CardHeader>
      <CardContent>
        {report.assignedTo ? (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Currently assigned to repair worker</p>
            <Button variant="outline" size="sm" className="w-full bg-transparent">
              Reassign
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Not yet assigned</p>
            <Button size="sm" className="w-full">
              Assign to Worker
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function StatusUpdatePanel({ report, onUpdate }: { report: Report; onUpdate: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="text-sm">
            <p className="font-medium">Current Status</p>
            <Badge className={getStatusColor(report.status)}>{getStatusLabel(report.status)}</Badge>
          </div>

          <div className="space-y-2">
            {report.status === "submitted" && (
              <Button size="sm" className="w-full">
                Acknowledge Report
              </Button>
            )}
            {report.status === "acknowledged" && (
              <Button size="sm" className="w-full">
                Mark In Progress
              </Button>
            )}
            {report.status !== "resolved" && report.status !== "rejected" && (
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Mark as Resolved
                </Button>
                <Button variant="destructive" size="sm" className="w-full">
                  Reject Report
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
