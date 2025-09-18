"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { JobList } from "@/components/repair-worker/job-list"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockReports } from "@/lib/reports"
import { mockAssignments } from "@/lib/assignments"
import { Wrench, Clock, CheckCircle, MapPin } from "lucide-react"
import { useRouter } from "next/navigation"

export default function RepairWorkerDashboard() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && (!user || user.role !== "repair_worker")) {
      router.push("/")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (!user || user.role !== "repair_worker") {
    return null
  }

  const assignedJobs = mockReports.filter((report) => report.assignedTo === user.id)
  const todayJobs = assignedJobs.filter((job) => {
    const assignment = mockAssignments.find((a) => a.reportId === job.id)
    return (
      assignment?.estimatedCompletion && assignment.estimatedCompletion.toDateString() === new Date().toDateString()
    )
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Repair Worker Dashboard</h1>
        <p className="text-muted-foreground">Manage your assigned jobs and track completion progress.</p>
      </div>

      <Tabs defaultValue="jobs" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="jobs" className="flex items-center space-x-2">
            <Wrench className="h-4 w-4" />
            <span>My Jobs</span>
          </TabsTrigger>
          <TabsTrigger value="today" className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>Today</span>
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4" />
            <span>Completed</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="jobs" className="mt-6">
          <JobList />
        </TabsContent>

        <TabsContent value="today" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Jobs scheduled for completion today</CardDescription>
            </CardHeader>
            <CardContent>
              {todayJobs.length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No jobs scheduled for today.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {todayJobs.map((job) => {
                    const assignment = mockAssignments.find((a) => a.reportId === job.id)
                    return (
                      <div key={job.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <h3 className="font-medium">{job.title}</h3>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">{job.type}</Badge>
                              <Badge
                                variant={
                                  job.priority === "high"
                                    ? "destructive"
                                    : job.priority === "medium"
                                      ? "default"
                                      : "secondary"
                                }
                              >
                                {job.priority}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>{job.location.address}</span>
                            </div>
                            {assignment?.notes && <p className="text-sm text-muted-foreground">{assignment.notes}</p>}
                          </div>
                          <Badge variant="outline">Due Today</Badge>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Completed Jobs</CardTitle>
              <CardDescription>Your successfully completed repair jobs</CardDescription>
            </CardHeader>
            <CardContent>
              {assignedJobs.filter((job) => job.status === "resolved").length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No completed jobs yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {assignedJobs
                    .filter((job) => job.status === "resolved")
                    .map((job) => (
                      <div key={job.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <h3 className="font-medium">{job.title}</h3>
                            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>{job.location.address}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Completed on {job.resolvedAt?.toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Completed
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

    </div>
  )
}
