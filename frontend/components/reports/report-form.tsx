"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ImageUpload } from "./image-upload"
import { useGeolocation } from "@/hooks/use-geolocation"
import { useAuth } from "@/contexts/auth-context"
import type { IssueType, Report, Department } from "@/lib/reports"
import { mockReports, DEPARTMENT_CATEGORIES } from "@/lib/reports"
import { MapPin, Loader2, CheckCircle } from "lucide-react"

export function ReportForm() {
  const { user } = useAuth()
  const {
    latitude,
    longitude,
    address,
    loading: locationLoading,
    error: locationError,
    getCurrentLocation,
  } = useGeolocation()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState<Department | "">("")
  const [type, setType] = useState<IssueType | "">("")
  const [images, setImages] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleDepartmentChange = (department: Department) => {
    setSelectedDepartment(department)
    setType("") // Reset subcategory when department changes
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSubmitting(true)

    try {
      if (!latitude || !longitude) {
        throw new Error("Location is required. Please enable location services.")
      }

      if (images.length === 0) {
        throw new Error("At least one image is required.")
      }

      if (!selectedDepartment || !type) {
        throw new Error("Please select both department and issue type.")
      }

      // Create new report
      const newReport: Report = {
        id: Date.now().toString(),
        title,
        description,
        type: type as IssueType,
        department: selectedDepartment,
        status: "submitted",
        priority: "medium",
        location: {
          latitude,
          longitude,
          address: address || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
        },
        images,
        submittedBy: user!.id,
        submittedAt: new Date(),
      }

      // Add to mock data (in real app, this would be an API call)
      mockReports.push(newReport)

      setSuccess(true)
      // Reset form
      setTitle("")
      setDescription("")
      setSelectedDepartment("")
      setType("")
      setImages([])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit report")
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">Report Submitted Successfully!</h2>
            <p className="text-muted-foreground">
              Your report has been submitted and will be reviewed by our team. You will receive updates on the progress.
            </p>
            <Button onClick={() => setSuccess(false)}>Submit Another Report</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Report a Civic Issue</CardTitle>
        <CardDescription>Help improve your community by reporting issues that need attention.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Location Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-medium">Location</Label>
              <Button type="button" variant="outline" size="sm" onClick={getCurrentLocation} disabled={locationLoading}>
                {locationLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Getting location...
                  </>
                ) : (
                  <>
                    <MapPin className="mr-2 h-4 w-4" />
                    Get Current Location
                  </>
                )}
              </Button>
            </div>

            {locationError && (
              <Alert variant="destructive">
                <AlertDescription>{locationError}</AlertDescription>
              </Alert>
            )}

            {address && (
              <div className="p-3 bg-muted rounded-lg">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{address}</p>
                    <p className="text-xs text-muted-foreground">
                      {latitude?.toFixed(6)}, {longitude?.toFixed(6)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="department" className="text-base font-medium">
                Department Category
              </Label>
              <Select value={selectedDepartment} onValueChange={handleDepartmentChange}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select the relevant department" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(DEPARTMENT_CATEGORIES).map(([key, config]) => (
                    <SelectItem key={key} value={key}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedDepartment && (
              <div className="space-y-3">
                <Label htmlFor="type" className="text-base font-medium">
                  Specific Issue Type
                </Label>
                <Select value={type} onValueChange={(value: IssueType) => setType(value)}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select the specific issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(DEPARTMENT_CATEGORIES[selectedDepartment].subcategories).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Title */}
          <div className="space-y-3">
            <Label htmlFor="title" className="text-base font-medium">
              Issue Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief description of the issue"
              className="h-11"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-3">
            <Label htmlFor="description" className="text-base font-medium">
              Detailed Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide more details about the issue, including any safety concerns or urgency"
              rows={4}
              className="min-h-[100px]"
              required
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Photos</Label>
            <ImageUpload images={images} onImagesChange={setImages} requireGeotag={true} />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full h-12 text-base"
            disabled={submitting || !latitude || !longitude || !selectedDepartment || !type}
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting Report...
              </>
            ) : (
              "Submit Report"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
