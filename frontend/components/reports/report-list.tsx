"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { mockReports, getIssueTypeLabel, getStatusLabel, getStatusColor, type Report } from "@/lib/reports"
import { useAuth } from "@/contexts/auth-context"
import { MapPin, Calendar, Eye } from "lucide-react"
import { useState } from "react"

export function ReportList() {
  const { user } = useAuth()
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)

  // Filter reports for current user if they're a citizen
  const userReports =
    user?.role === "citizen" ? mockReports.filter((report) => report.submittedBy === user.id) : mockReports

  if (selectedReport) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <Button variant="outline" onClick={() => setSelectedReport(null)}>
            ← Back to Reports
          </Button>
        </div>
        <ReportDetail report={selectedReport} />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{user?.role === "citizen" ? "My Reports" : "All Reports"}</h2>
        <Badge variant="outline">{userReports.length} reports</Badge>
      </div>

      {userReports.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">No reports found.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {userReports.map((report) => (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Badge variant="outline">{getIssueTypeLabel(report.type)}</Badge>
                      <Badge className={getStatusColor(report.status)}>{getStatusLabel(report.status)}</Badge>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setSelectedReport(report)}>
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{report.description}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{report.location.address}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{report.submittedAt.toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

function ReportDetail({ report }: { report: Report }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-2xl">{report.title}</CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">{getIssueTypeLabel(report.type)}</Badge>
              <Badge className={getStatusColor(report.status)}>{getStatusLabel(report.status)}</Badge>
              <Badge
                variant={
                  report.priority === "high" ? "destructive" : report.priority === "medium" ? "default" : "secondary"
                }
              >
                {report.priority} priority
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Description */}
        <div>
          <h3 className="font-medium mb-2">Description</h3>
          <p className="text-muted-foreground">{report.description}</p>
        </div>

        {/* Location */}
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

        {/* Images */}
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

        {/* Resolution Images */}
        {report.resolvedImages && report.resolvedImages.length > 0 && (
          <div>
            <h3 className="font-medium mb-2">Resolution Photos</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {report.resolvedImages.map((image, index) => (
                <img
                  key={index}
                  src={image || "/placeholder.svg"}
                  alt={`Resolution image ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg border"
                />
              ))}
            </div>
          </div>
        )}

        {/* Timeline */}
        <div>
          <h3 className="font-medium mb-2">Timeline</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Submitted on {report.submittedAt.toLocaleDateString()}</span>
            </div>
            {report.assignedTo && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>Assigned to repair worker</span>
              </div>
            )}
            {report.resolvedAt && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Resolved on {report.resolvedAt.toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        {report.notes && (
          <div>
            <h3 className="font-medium mb-2">Notes</h3>
            <p className="text-sm text-muted-foreground">{report.notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
