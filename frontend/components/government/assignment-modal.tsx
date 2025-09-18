"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getRepairWorkers, assignReport } from "@/lib/assignments"
import { useAuth } from "@/contexts/auth-context"
import type { Report } from "@/lib/reports"
import { CalendarIcon, Loader2 } from "lucide-react"
import { format } from "date-fns"

interface AssignmentModalProps {
  report: Report
  open: boolean
  onOpenChange: (open: boolean) => void
  onAssigned: () => void
}

export function AssignmentModal({ report, open, onOpenChange, onAssigned }: AssignmentModalProps) {
  const { user } = useAuth()
  const [selectedWorker, setSelectedWorker] = useState("")
  const [notes, setNotes] = useState("")
  const [estimatedCompletion, setEstimatedCompletion] = useState<Date>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const repairWorkers = getRepairWorkers()

  const handleAssign = async () => {
    if (!selectedWorker) {
      setError("Please select a repair worker")
      return
    }

    setLoading(true)
    setError("")

    try {
      await assignReport(report.id, selectedWorker, user!.id, notes || undefined, estimatedCompletion)

      onAssigned()
      onOpenChange(false)

      // Reset form
      setSelectedWorker("")
      setNotes("")
      setEstimatedCompletion(undefined)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to assign report")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Report</DialogTitle>
          <DialogDescription>Assign this report to a repair worker for resolution.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Report Summary */}
          <div className="p-3 bg-muted rounded-lg">
            <h4 className="font-medium">{report.title}</h4>
            <p className="text-sm text-muted-foreground">{report.location.address}</p>
          </div>

          {/* Worker Selection */}
          <div className="space-y-2">
            <Label>Assign to Repair Worker</Label>
            <Select value={selectedWorker} onValueChange={setSelectedWorker}>
              <SelectTrigger>
                <SelectValue placeholder="Select a repair worker" />
              </SelectTrigger>
              <SelectContent>
                {repairWorkers.map((worker) => (
                  <SelectItem key={worker.id} value={worker.id}>
                    {worker.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Estimated Completion */}
          <div className="space-y-2">
            <Label>Estimated Completion Date (Optional)</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {estimatedCompletion ? format(estimatedCompletion, "PPP") : "Select date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={estimatedCompletion}
                  onSelect={setEstimatedCompletion}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any special instructions or notes for the repair worker..."
              rows={3}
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
            <Button onClick={handleAssign} disabled={loading} className="flex-1">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Assigning...
                </>
              ) : (
                "Assign Report"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
