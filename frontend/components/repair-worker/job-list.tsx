"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { mockReports, getIssueTypeLabel, getStatusLabel, getStatusColor, type Report } from "@/lib/reports"
import { mockAssignments } from "@/lib/assignments"
import { useAuth } from "@/contexts/auth-context"
import { CompletionForm } from "./completion-form"
import { ProgressUpdateForm } from "./progress-update-form"
import { MapPin, Calendar, Clock, Navigation, CheckCircle } from "lucide-react"

export function JobList() {
  const { user } = useAuth()
  const [selectedJob, setSelectedJob] = useState<Report | null>(null)
  const [completionFormOpen, setCompletionFormOpen] = useState(false)
  const [progressFormOpen, setProgressFormOpen] = useState(false)

  // Get jobs assigned to current repair worker
  const assignedJobs = mockReports.filter((report) => report.assignedTo === user?.id)

  const getJobsByStatus = () => {
    return {
      pending: assignedJobs.filter((job) => job.status === "acknowledged").length,
      in_progress: assignedJobs.filter((job) => job.status === "in_progress").length,
      completed: assignedJobs.filter((job) => job.status === "resolved").length,
    }
  }

  const jobCounts = getJobsByStatus()

  if (selectedJob) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setSelectedJob(null)}>
            ← Back to Jobs
          </Button>
        </div>
        <JobDetailView 
          job={selectedJob} 
          onUpdate={() => setSelectedJob(null)}
          onComplete={() => setCompletionFormOpen(true)}
          onProgressUpdate={() => setProgressFormOpen(true)}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-yellow-600">{jobCounts.pending}</div>
            <p className="text-xs text-muted-foreground">Pending Jobs</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-600">{jobCounts.in_progress}</div>
            <p className="text-xs text-muted-foreground">In Progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{jobCounts.completed}</div>
            <p className="text-xs text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Jobs List */}
      <Card>
        <CardHeader>
          <CardTitle>Assigned Jobs ({assignedJobs.length})</CardTitle>
          <CardDescription>Your assigned repair tasks and their current status</CardDescription>
        </CardHeader>
        <CardContent>
          {assignedJobs.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No jobs assigned yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {assignedJobs.map((job) => (
                <JobCard key={job.id} job={job} onSelect={() => setSelectedJob(job)} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modals */}
      {selectedJob && (
        <>
          <CompletionForm
            job={selectedJob}
            open={completionFormOpen}
            onOpenChange={setCompletionFormOpen}
            onCompleted={() => {
              setSelectedJob(null)
              setCompletionFormOpen(false)
              // Refresh data
            }}
          />
          <ProgressUpdateForm
            job={selectedJob}
            open={progressFormOpen}
            onOpenChange={setProgressFormOpen}
            onUpdated={() => {
              setSelectedJob(null)
              setProgressFormOpen(false)
              // Refresh data
            }}
          />
        </>
      )}
    </div>
  )
}

function JobCard({ job, onSelect }: { job: Report; onSelect: () => void }) {
  const assignment = mockAssignments.find((a) => a.reportId === job.id)

  const getDirectionsUrl = (lat: number, lng: number) => {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
  }

  return (
    <div className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="space-y-3 flex-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-medium">{job.title}</h3>
            {job.priority === "high" && <Badge variant="destructive">Urgent</Badge>}
          </div>

          <div className="flex items-center space-x-2">
            <Badge variant="outline">{getIssueTypeLabel(job.type)}</Badge>
            <Badge className={getStatusColor(job.status)}>{getStatusLabel(job.status)}</Badge>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>

          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>{job.location.address}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>Assigned {assignment?.assignedAt.toLocaleDateString()}</span>
            </div>
            {assignment?.estimatedCompletion && (
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>Due {assignment.estimatedCompletion.toLocaleDateString()}</span>
              </div>
            )}
          </div>

          {assignment?.notes && (
            <div className="p-2 bg-muted rounded text-sm">
              <p className="font-medium text-xs text-muted-foreground mb-1">Instructions:</p>
              <p>{assignment.notes}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col space-y-2 ml-4">
          <Button variant="outline" size="sm" onClick={onSelect}>
            View Details
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(getDirectionsUrl(job.location.latitude, job.location.longitude), "_blank")}
          >
            <Navigation className="h-4 w-4 mr-1" />
            Directions
          </Button>
        </div>
      </div>
    </div>
  )
}

function JobDetailView({ job, onUpdate, onComplete, onProgressUpdate }: { 
  job: Report; 
  onUpdate: () => void;
  onComplete: () => void;
  onProgressUpdate: () => void;
}) {
  const assignment = mockAssignments.find((a) => a.reportId === job.id)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Job Details */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-2xl">{job.title}</CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">{getIssueTypeLabel(job.type)}</Badge>
                  <Badge className={getStatusColor(job.status)}>{getStatusLabel(job.status)}</Badge>
                  <Badge
                    variant={
                      job.priority === "high" ? "destructive" : job.priority === "medium" ? "default" : "secondary"
                    }
                  >
                    {job.priority} priority
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-medium mb-2">Description</h3>
              <p className="text-muted-foreground">{job.description}</p>
            </div>

            <div>
              <h3 className="font-medium mb-2">Location</h3>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-2 text-sm">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <div>
                    <p>{job.location.address}</p>
                    <p className="text-xs text-muted-foreground">
                      {job.location.latitude.toFixed(6)}, {job.location.longitude.toFixed(6)}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    window.open(
                      `https://www.google.com/maps/dir/?api=1&destination=${job.location.latitude},${job.location.longitude}`,
                      "_blank",
                    )
                  }
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Get Directions
                </Button>
              </div>
            </div>

            {assignment?.notes && (
              <div>
                <h3 className="font-medium mb-2">Special Instructions</h3>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm">{assignment.notes}</p>
                </div>
              </div>
            )}

            {job.images.length > 0 && (
              <div>
                <h3 className="font-medium mb-2">Issue Photos</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {job.images.map((image, index) => (
                    <img
                      key={index}
                      src={image || "/placeholder.svg"}
                      alt={`Issue photo ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border"
                    />
                  ))}
                </div>
              </div>
            )}

            {job.resolvedImages && job.resolvedImages.length > 0 && (
              <div>
                <h3 className="font-medium mb-2">Completion Photos</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {job.resolvedImages.map((image, index) => (
                    <img
                      key={index}
                      src={image || "/placeholder.svg"}
                      alt={`Completion photo ${index + 1}`}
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
        <JobActionsPanel job={job} onUpdate={onUpdate} onComplete={onComplete} onProgressUpdate={onProgressUpdate} />
        <JobTimelinePanel job={job} assignment={assignment} />
      </div>
    </div>
  )
}

function JobActionsPanel({ job, onUpdate, onComplete, onProgressUpdate }: { 
  job: Report; 
  onUpdate: () => void;
  onComplete: () => void;
  onProgressUpdate: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Job Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {job.status === "acknowledged" && (
          <Button 
            className="w-full" 
            onClick={() => {
              // Update status to in_progress
              job.status = "in_progress"
              onUpdate()
            }}
          >
            Start Working
          </Button>
        )}

        {job.status === "in_progress" && (
          <div className="space-y-2">
            <Button className="w-full" onClick={onComplete}>
              Mark as Complete
            </Button>
            <Button variant="outline" className="w-full bg-transparent" onClick={onProgressUpdate}>
              Add Progress Update
            </Button>
          </div>
        )}

        {job.status === "resolved" && (
          <div className="text-center py-4">
            <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Job completed successfully</p>
          </div>
        )}

        <Button variant="outline" className="w-full bg-transparent">
          Contact Supervisor
        </Button>
      </CardContent>
    </Card>
  )
}

function JobTimelinePanel({
  job,
  assignment,
}: {
  job: Report
  assignment: (typeof mockAssignments)[0] | undefined
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Reported on {job.submittedAt.toLocaleDateString()}</span>
          </div>

          {assignment && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span>Assigned on {assignment.assignedAt.toLocaleDateString()}</span>
            </div>
          )}

          {job.status === "in_progress" && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span>Work started</span>
            </div>
          )}

          {job.resolvedAt && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Completed on {job.resolvedAt.toLocaleDateString()}</span>
            </div>
          )}

          {assignment?.estimatedCompletion && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span>Due by {assignment.estimatedCompletion.toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
