"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X, Camera, Upload } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface ImageUploadProps {
  images: string[]
  onImagesChange: (images: string[]) => void
  maxImages?: number
  requireGeotag?: boolean
}

export function ImageUpload({ images, onImagesChange, maxImages = 5, requireGeotag = true }: ImageUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFiles = async (files: FileList) => {
    setError("")

    if (images.length + files.length > maxImages) {
      setError(`Maximum ${maxImages} images allowed`)
      return
    }

    const newImages: string[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]

      if (!file.type.startsWith("image/")) {
        setError("Only image files are allowed")
        continue
      }

      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
        setError("Image size must be less than 10MB")
        continue
      }

      // Check for geolocation data (mock implementation)
      if (requireGeotag) {
        const hasGeotag = await checkImageGeotag(file)
        if (!hasGeotag) {
          setError("Images must contain location data. Please enable location services on your camera.")
          continue
        }
      }

      // Convert to base64 for demo purposes
      const reader = new FileReader()
      reader.onload = (e) => {
        if (e.target?.result) {
          newImages.push(e.target.result as string)
          if (newImages.length === files.length) {
            onImagesChange([...images, ...newImages])
          }
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files)
    }
  }

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    onImagesChange(newImages)
  }

  const openCamera = () => {
    if (fileInputRef.current) {
      fileInputRef.current.setAttribute("capture", "environment")
      fileInputRef.current.click()
    }
  }

  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.removeAttribute("capture")
      fileInputRef.current.click()
    }
  }

  return (
    <div className="space-y-4">
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          dragActive ? "border-primary bg-primary/5" : "border-border"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="space-y-4">
          <div className="flex justify-center space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={openCamera}
              className="flex items-center space-x-2 bg-transparent"
            >
              <Camera className="h-4 w-4" />
              <span>Take Photo</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={openFileDialog}
              className="flex items-center space-x-2 bg-transparent"
            >
              <Upload className="h-4 w-4" />
              <span>Upload Image</span>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Or drag and drop images here. Maximum {maxImages} images, 10MB each.
          </p>
          {requireGeotag && (
            <p className="text-xs text-muted-foreground">
              Images must contain location data for verification purposes.
            </p>
          )}
        </div>
      </div>

      <input ref={fileInputRef} type="file" multiple accept="image/*" onChange={handleFileInput} className="hidden" />

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <Card key={index} className="relative overflow-hidden">
              <img src={image || "/placeholder.svg"} alt={`Upload ${index + 1}`} className="w-full h-32 object-cover" />
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2 h-6 w-6 p-0"
                onClick={() => removeImage(index)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

// Mock function to check if image has geolocation data
async function checkImageGeotag(file: File): Promise<boolean> {
  // In a real implementation, you would use EXIF.js or similar library
  // to check for GPS data in the image metadata
  await new Promise((resolve) => setTimeout(resolve, 500))

  // For demo purposes, randomly return true/false
  // In production, this would actually check EXIF GPS data
  return Math.random() > 0.3 // 70% chance of having geotag
}
