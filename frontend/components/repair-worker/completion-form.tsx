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
import { Loader2, CheckCircle } from "lucide-react"

interface CompletionFormProps {
  job: Report
  open: boolean
  onOpenChange: (open: boolean) => void
  onCompleted: () => void
}

export function CompletionForm({ job, open, onOpenChange, onCompleted }: CompletionFormProps) {
  const [completionImages, setCompletionImages] = useState<string[]>([])
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleComplete = async () => {
    if (completionImages.length === 0) {
      setError("Please upload at least one completion photo to verify the work. This is required for quality assurance.")
      return
    }

    if (completionImages.length < 2) {
      setError("Please upload at least 2 photos showing different angles of the completed work for proper verification.")
      return
    }

    setLoading(true)
    setError("")

    try {
      // Update report status to resolved
      await updateReportStatus(job.id, "resolved", notes || undefined)

      // Add completion images to the report (in real app, this would be an API call)
      job.resolvedImages = completionImages
      job.resolvedAt = new Date()

      onCompleted()
      onOpenChange(false)

      // Reset form
      setCompletionImages([])
      setNotes("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to mark job as complete")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Mark Job as Complete</DialogTitle>
          <DialogDescription>Upload verification photos and add completion notes.</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Job Summary */}
          <div className="p-3 bg-muted rounded-lg">
            <h4 className="font-medium">{job.title}</h4>
            <p className="text-sm text-muted-foreground">{job.location.address}</p>
          </div>

          {/* Completion Photos */}
          <div className="space-y-2">
            <Label>Completion Photos * (Minimum 2 required)</Label>
            <p className="text-sm text-muted-foreground">
              Upload at least 2 photos showing the completed work from different angles. These photos are required for quality verification and will be reviewed by supervisors.
            </p>
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>Verification Requirements:</strong>
              </p>
              <ul className="text-sm text-amber-700 mt-1 list-disc list-inside">
                <li>Show the issue has been completely resolved</li>
                <li>Include before/after comparison if possible</li>
                <li>Capture different angles for thorough documentation</li>
                <li>Ensure photos are clear and well-lit</li>
              </ul>
            </div>
            <ImageUpload
              images={completionImages}
              onImagesChange={setCompletionImages}
              maxImages={10}
              requireGeotag={true}
            />
            {completionImages.length > 0 && completionImages.length < 2 && (
              <p className="text-sm text-amber-600">
                Please upload at least 2 photos for proper verification.
              </p>
            )}
          </div>

          {/* Completion Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Completion Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the work completed, any challenges encountered, or additional observations..."
              rows={4}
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
            <Button 
              onClick={handleComplete} 
              disabled={loading || completionImages.length < 2} 
              className="flex-1"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Completing...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Mark Complete
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
