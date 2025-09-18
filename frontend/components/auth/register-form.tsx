"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/contexts/auth-context"
import type { UserRole } from "@/lib/auth"
import { DEPARTMENT_CATEGORIES } from "@/lib/reports"
import { Loader2, CheckCircle } from "lucide-react"

export function RegisterForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [role, setRole] = useState<UserRole>("citizen")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const { register, loading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    try {
      const newUser = await register(email, password, name, role, selectedCategories)
      if (newUser.status === "pending") {
        setSuccess("Registration successful! Your account is pending admin approval.")
      } else {
        setSuccess("Registration successful! You are now logged in.")
      }
      // Reset form
      setEmail("")
      setPassword("")
      setName("")
      setRole("citizen")
      setSelectedCategories([])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed")
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
        <CardDescription>Join the civic reporting platform</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter your full name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Create a password"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Account Type</Label>
            <Select value={role} onValueChange={(value: UserRole) => setRole(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="citizen">Citizen</SelectItem>
                <SelectItem value="repair_worker">Repair Worker</SelectItem>
                <SelectItem value="government">Government Staff</SelectItem>
              </SelectContent>
            </Select>
            {(role === "repair_worker" || role === "government") && (
              <p className="text-sm text-muted-foreground">
                {role === "repair_worker" ? "Repair worker" : "Government staff"} accounts require admin approval.
              </p>
            )}
          </div>
          
          {role === "repair_worker" && (
            <div className="space-y-2">
              <Label>Specialization Categories</Label>
              <p className="text-sm text-muted-foreground">
                Select the types of issues you can handle (you can select multiple):
              </p>
              <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto border rounded-md p-3">
                {Object.entries(DEPARTMENT_CATEGORIES).map(([deptKey, deptConfig]) => (
                  <div key={deptKey} className="space-y-1">
                    <h4 className="font-medium text-sm text-muted-foreground">{deptConfig.label}</h4>
                    <div className="space-y-1 ml-2">
                      {Object.entries(deptConfig.subcategories).map(([typeKey, label]) => (
                        <label key={typeKey} className="flex items-center space-x-2 text-sm">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(typeKey)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedCategories([...selectedCategories, typeKey])
                              } else {
                                setSelectedCategories(selectedCategories.filter(cat => cat !== typeKey))
                              }
                            }}
                            className="rounded"
                          />
                          <span>{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {selectedCategories.length === 0 && role === "repair_worker" && (
                <p className="text-sm text-amber-600">
                  Please select at least one specialization category.
                </p>
              )}
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {success && (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}
          <Button 
            type="submit" 
            className="w-full" 
            disabled={loading || (role === "repair_worker" && selectedCategories.length === 0)}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              "Create Account"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
