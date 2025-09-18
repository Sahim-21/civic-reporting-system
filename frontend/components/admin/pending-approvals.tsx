"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getPendingUsers, approveUser, rejectUser } from "@/lib/admin"
import { useAuth } from "@/contexts/auth-context"
import type { UserRole } from "@/lib/auth"
import { Check, X, Clock, Building, Wrench } from "lucide-react"

export function PendingApprovals() {
  const { user: currentUser } = useAuth()
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState("")

  const pendingUsers = getPendingUsers()

  const handleApprove = async (userId: string) => {
    setLoading(userId)
    setError("")

    try {
      await approveUser(userId, currentUser!.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to approve user")
    } finally {
      setLoading(null)
    }
  }

  const handleReject = async (userId: string) => {
    setLoading(userId)
    setError("")

    try {
      await rejectUser(userId)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reject user")
    } finally {
      setLoading(null)
    }
  }

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case "government":
        return <Building className="h-4 w-4 text-blue-500" />
      case "repair_worker":
        return <Wrench className="h-4 w-4 text-orange-500" />
      default:
        return null
    }
  }

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case "repair_worker":
        return "Repair Worker"
      case "government":
        return "Government Staff"
      default:
        return role.charAt(0).toUpperCase() + role.slice(1)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Pending Approvals ({pendingUsers.length})</span>
          </CardTitle>
          <CardDescription>Review and approve new government staff and repair worker accounts</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {pendingUsers.length === 0 ? (
            <div className="text-center py-8">
              <Check className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">All caught up!</h3>
              <p className="text-muted-foreground">No pending user approvals at this time.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingUsers.map((user) => (
                <div key={user.id} className="border rounded-lg p-4 bg-yellow-50 border-yellow-200">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center space-x-2">
                        {getRoleIcon(user.role)}
                        <h3 className="font-medium">{user.name}</h3>
                        <Badge variant="secondary">Pending Approval</Badge>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{getRoleLabel(user.role)}</Badge>
                      </div>

                      <p className="text-sm text-muted-foreground">{user.email}</p>

                      <div className="text-xs text-muted-foreground">
                        <p>Registered: {user.createdAt.toLocaleDateString()}</p>
                        <p>
                          Waiting for approval since{" "}
                          {Math.ceil((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24))} days
                        </p>
                      </div>

                      {user.role === "government" && (
                        <div className="p-2 bg-blue-50 rounded text-xs">
                          <p className="font-medium text-blue-800">Government Staff Account</p>
                          <p className="text-blue-600">
                            This user will have access to the administrative dashboard and can manage civic reports.
                          </p>
                        </div>
                      )}

                      {user.role === "repair_worker" && (
                        <div className="p-2 bg-orange-50 rounded text-xs">
                          <p className="font-medium text-orange-800">Repair Worker Account</p>
                          <p className="text-orange-600">
                            This user will receive job assignments and can update repair progress.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <Button
                        size="sm"
                        onClick={() => handleApprove(user.id)}
                        disabled={loading === user.id}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReject(user.id)}
                        disabled={loading === user.id}
                        className="border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <X className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
