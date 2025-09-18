"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ImageUpload } from "@/components/reports/image-upload"
import { updateReportStatus } from "@/lib/assignments"
import type { Report } from "@/lib/reports"
import { Loader2, MessageSquare } from "lucide-react"

interface ProgressUpdateFormProps {
  job: Report
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdated: () => void
}

export function ProgressUpdateForm({ job, open, onOpenChange, onUpdated }: ProgressUpdateFormProps) {
  const [progressImages, setProgressImages] = useState<string[]>([])
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleUpdate = async () => {
    if (!notes.trim()) {
      setError("Please provide an update on the progress")
      return
    }

    setLoading(true)
    setError("")

    try {
      // In a real app, this would create a progress update entry
      // For now, we'll just add notes to the report
      await updateReportStatus(job.id, "in_progress", notes)

      onUpdated()
      onOpenChange(false)

      // Reset form
      setProgressImages([])
      setNotes("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add progress update")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add Progress Update</DialogTitle>
          <DialogDescription>Share an update on the current status of this job.</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Job Summary */}
          <div className="p-3 bg-muted rounded-lg">
            <h4 className="font-medium">{job.title}</h4>
            <p className="text-sm text-muted-foreground">{job.location.address}</p>
          </div>

          {/* Progress Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Progress Update *</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the current progress, any challenges, materials needed, or estimated completion time..."
              rows={4}
              required
            />
          </div>

          {/* Progress Photos */}
          <div className="space-y-2">
            <Label>Progress Photos (Recommended)</Label>
            <p className="text-sm text-muted-foreground">
              Upload photos showing the current state of the work in progress. This helps supervisors track progress and provides documentation.
            </p>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Photo Documentation Tips:</strong>
              </p>
              <ul className="text-sm text-blue-700 mt-1 list-disc list-inside">
                <li>Show work in progress from different angles</li>
                <li>Include any materials or tools being used</li>
                <li>Document any challenges or issues encountered</li>
                <li>Capture the overall work area context</li>
              </ul>
            </div>
            <ImageUpload
              images={progressImages}
              onImagesChange={setProgressImages}
              maxImages={5}
              requireGeotag={false}
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={loading} className="flex-1">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Add Update
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
