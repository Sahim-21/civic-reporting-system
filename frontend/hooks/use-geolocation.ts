"use client"

import { useState } from "react"

interface GeolocationState {
  latitude: number | null
  longitude: number | null
  address: string | null
  loading: boolean
  error: string | null
}

export function useGeolocation() {
  const [location, setLocation] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    address: null,
    loading: false,
    error: null,
  })

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        error: "Geolocation is not supported by this browser",
      }))
      return
    }

    setLocation((prev) => ({ ...prev, loading: true, error: null }))

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords

        try {
          // Reverse geocoding to get address (mock implementation)
          const address = await reverseGeocode(latitude, longitude)

          setLocation({
            latitude,
            longitude,
            address,
            loading: false,
            error: null,
          })
        } catch (error) {
          setLocation({
            latitude,
            longitude,
            address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
            loading: false,
            error: null,
          })
        }
      },
      (error) => {
        let errorMessage = "Unable to retrieve location"
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied by user"
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information unavailable"
            break
          case error.TIMEOUT:
            errorMessage = "Location request timed out"
            break
        }

        setLocation((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      },
    )
  }

  return {
    ...location,
    getCurrentLocation,
  }
}

// Mock reverse geocoding function
async function reverseGeocode(lat: number, lng: number): Promise<string> {
  // In a real app, you would use a service like Google Maps API
  // For demo purposes, we'll return a mock address
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const mockAddresses = [
    "123 Main Street, New York, NY 10001",
    "456 Oak Avenue, Brooklyn, NY 11201",
    "789 Pine Road, Queens, NY 11101",
    "321 Elm Street, Manhattan, NY 10002",
  ]

  return mockAddresses[Math.floor(Math.random() * mockAddresses.length)]
}
