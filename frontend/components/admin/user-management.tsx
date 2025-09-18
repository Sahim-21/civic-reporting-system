"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { mockUsers, type User, type UserRole } from "@/lib/auth"
import { approveUser, rejectUser, deleteUser } from "@/lib/admin"
import { useAuth } from "@/contexts/auth-context"
import { Search, Filter, Check, X, Trash2, UserIcon, Shield, Wrench, Building } from "lucide-react"

export function UserManagement() {
  const { user: currentUser } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all")
  const [statusFilter, setStatusFilter] = useState<"all" | "approved" | "pending" | "rejected">("all")
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState("")

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = roleFilter === "all" || user.role === roleFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter

    return matchesSearch && matchesRole && matchesStatus
  })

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

  const handleDelete = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      return
    }

    setLoading(userId)
    setError("")

    try {
      await deleteUser(userId)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete user")
    } finally {
      setLoading(null)
    }
  }

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case "admin":
        return <Shield className="h-4 w-4" />
      case "government":
        return <Building className="h-4 w-4" />
      case "repair_worker":
        return <Wrench className="h-4 w-4" />
      default:
        return <UserIcon className="h-4 w-4" />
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

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "approved":
        return "default"
      case "pending":
        return "secondary"
      case "rejected":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>User Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={roleFilter} onValueChange={(value: UserRole | "all") => setRoleFilter(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="citizen">Citizens</SelectItem>
                <SelectItem value="government">Government Staff</SelectItem>
                <SelectItem value="repair_worker">Repair Workers</SelectItem>
                <SelectItem value="admin">Administrators</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Users List */}
      <Card>
        <CardHeader>
          <CardTitle>Users ({filteredUsers.length})</CardTitle>
          <CardDescription>Manage user accounts and permissions</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredUsers.length === 0 ? (
            <div className="text-center py-8">
              <UserIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No users match your filters.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredUsers.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onApprove={() => handleApprove(user.id)}
                  onReject={() => handleReject(user.id)}
                  onDelete={() => handleDelete(user.id)}
                  loading={loading === user.id}
                  getRoleIcon={getRoleIcon}
                  getRoleLabel={getRoleLabel}
                  getStatusBadgeVariant={getStatusBadgeVariant}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

interface UserCardProps {
  user: User
  onApprove: () => void
  onReject: () => void
  onDelete: () => void
  loading: boolean
  getRoleIcon: (role: UserRole) => React.ReactNode
  getRoleLabel: (role: UserRole) => string
  getStatusBadgeVariant: (status: string) => any
}

function UserCard({
  user,
  onApprove,
  onReject,
  onDelete,
  loading,
  getRoleIcon,
  getRoleLabel,
  getStatusBadgeVariant,
}: UserCardProps) {
  return (
    <div className="border rounded-lg p-4">
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <div className="flex items-center space-x-2">
            {getRoleIcon(user.role)}
            <h3 className="font-medium">{user.name}</h3>
            <Badge variant={getStatusBadgeVariant(user.status)}>{user.status}</Badge>
          </div>

          <div className="flex items-center space-x-2">
            <Badge variant="outline">{getRoleLabel(user.role)}</Badge>
          </div>

          <p className="text-sm text-muted-foreground">{user.email}</p>

          <div className="text-xs text-muted-foreground">
            <p>Registered: {user.createdAt.toLocaleDateString()}</p>
            {user.approvedBy && <p>Approved by admin</p>}
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          {user.status === "pending" && (
            <>
              <Button size="sm" onClick={onApprove} disabled={loading}>
                <Check className="h-4 w-4 mr-1" />
                Approve
              </Button>
              <Button variant="outline" size="sm" onClick={onReject} disabled={loading}>
                <X className="h-4 w-4 mr-1" />
                Reject
              </Button>
            </>
          )}

          {user.status === "rejected" && (
            <Button size="sm" onClick={onApprove} disabled={loading}>
              <Check className="h-4 w-4 mr-1" />
              Approve
            </Button>
          )}

          {user.role !== "admin" && (
            <Button variant="destructive" size="sm" onClick={onDelete} disabled={loading}>
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
