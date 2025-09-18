import { mockUsers } from "./auth"
import { mockReports } from "./reports"
import type { ReportStatus } from "./reports"

export interface Assignment {
  id: string
  reportId: string
  assignedTo: string
  assignedBy: string
  assignedAt: Date
  notes?: string
  estimatedCompletion?: Date
}

export const mockAssignments: Assignment[] = [
  {
    id: "1",
    reportId: "1",
    assignedTo: "4", // repair worker
    assignedBy: "3", // government staff
    assignedAt: new Date("2024-01-21"),
    notes: "High priority - causing traffic issues",
    estimatedCompletion: new Date("2024-01-25"),
  },
]

export const assignReport = async (
  reportId: string,
  assignedTo: string,
  assignedBy: string,
  notes?: string,
  estimatedCompletion?: Date,
): Promise<Assignment> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const assignment: Assignment = {
    id: Date.now().toString(),
    reportId,
    assignedTo,
    assignedBy,
    assignedAt: new Date(),
    notes,
    estimatedCompletion,
  }

  mockAssignments.push(assignment)

  // Update report status and assignment
  const report = mockReports.find((r) => r.id === reportId)
  if (report) {
    report.status = "acknowledged"
    report.assignedTo = assignedTo
  }

  return assignment
}

export const updateReportStatus = async (reportId: string, status: ReportStatus, notes?: string): Promise<void> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 500))

  const report = mockReports.find((r) => r.id === reportId)
  if (report) {
    report.status = status
    if (notes) {
      report.notes = notes
    }
    if (status === "resolved") {
      report.resolvedAt = new Date()
    }
  }
}

export const getRepairWorkers = () => {
  return mockUsers.filter((user) => user.role === "repair_worker" && user.status === "approved")
}
