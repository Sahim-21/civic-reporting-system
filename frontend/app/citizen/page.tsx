"use client"

import { useAuth } from "@/contexts/auth-context"
import { ReportForm } from "@/components/reports/report-form"
import { ReportList } from "@/components/reports/report-list"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlusCircle, List } from "lucide-react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function CitizenDashboard() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && (!user || user.role !== "citizen")) {
      router.push("/")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (!user || user.role !== "citizen") {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Citizen Dashboard</h1>
        <p className="text-muted-foreground">Report issues and track their progress in your community.</p>
      </div>

      <Tabs defaultValue="report" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="report" className="flex items-center space-x-2">
            <PlusCircle className="h-4 w-4" />
            <span>New Report</span>
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center space-x-2">
            <List className="h-4 w-4" />
            <span>My Reports</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="report" className="mt-6">
          <ReportForm />
        </TabsContent>

        <TabsContent value="reports" className="mt-6">
          <ReportList />
        </TabsContent>
      </Tabs>
    </div>
  )
}
