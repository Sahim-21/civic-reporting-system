export type Department = "infrastructure" | "public_health" | "municipality" | "safety_security" | "environment"

export type IssueType =
  // Infrastructure Issues
  | "pothole"
  | "damaged_footpaths_bus_stands"
  | "street_light_malfunction"
  | "water_leakage"
  // Public Health
  | "vector_breeding_sites"
  | "improper_facility_government_hospitals"
  // Municipality
  | "dead_animals"
  | "overflowing_trash"
  | "unsanitary_public_toilet"
  // Safety and Security
  | "street_harassment"
  | "traffic_violation"
  | "fire_hazards"
  | "theft_prone_areas"
  // Environment Issues
  | "pollution_rivers_lakes"
  | "illegal_dumping_waste"

export const DEPARTMENT_CATEGORIES = {
  infrastructure: {
    label: "Infrastructure Issues",
    color: "bg-blue-100 text-blue-800",
    subcategories: {
      pothole: "Pothole",
      damaged_footpaths_bus_stands: "Damaged Footpaths and Bus Stands",
      street_light_malfunction: "Street Light Malfunction",
      water_leakage: "Water Leakage",
    },
  },
  public_health: {
    label: "Public Health",
    color: "bg-green-100 text-green-800",
    subcategories: {
      vector_breeding_sites: "Vector Breeding Sites",
      improper_facility_government_hospitals: "Improper Facility in Government Hospitals",
    },
  },
  municipality: {
    label: "Municipality",
    color: "bg-orange-100 text-orange-800",
    subcategories: {
      dead_animals: "Dead Animals",
      overflowing_trash: "Overflowing Trash",
      unsanitary_public_toilet: "Unsanitary Public Toilet",
    },
  },
  safety_security: {
    label: "Safety and Security",
    color: "bg-red-100 text-red-800",
    subcategories: {
      street_harassment: "Street Harassment",
      traffic_violation: "Traffic Violation",
      fire_hazards: "Fire Hazards",
      theft_prone_areas: "Theft Prone Areas",
    },
  },
  environment: {
    label: "Environment Issues",
    color: "bg-emerald-100 text-emerald-800",
    subcategories: {
      pollution_rivers_lakes: "Pollution in Rivers and Lakes",
      illegal_dumping_waste: "Illegal Dumping of Waste",
    },
  },
} as const

export type ReportStatus = "submitted" | "acknowledged" | "in_progress" | "resolved" | "rejected"

export interface Report {
  id: string
  title: string
  description: string
  type: IssueType
  department: Department
  status: ReportStatus
  priority: "low" | "medium" | "high"
  location: {
    latitude: number
    longitude: number
    address: string
  }
  images: string[]
  submittedBy: string
  submittedAt: Date
  assignedTo?: string
  resolvedAt?: Date
  resolvedImages?: string[]
  notes?: string
}

// Mock reports data
export const mockReports: Report[] = [
  {
    id: "1",
    title: "Large pothole on Main Street",
    description: "Deep pothole causing damage to vehicles",
    type: "pothole",
    department: "infrastructure",
    status: "in_progress",
    priority: "high",
    location: {
      latitude: 23.3441,
      longitude: 85.3096,
      address: "123 MG Road, Ranchi, Jharkhand 834001",
    },
    images: ["/street-pothole.png"],
    submittedBy: "2",
    submittedAt: new Date("2024-01-20"),
    assignedTo: "4",
  },
  {
    id: "2",
    title: "Broken streetlight",
    description: "Streetlight not working, area is dark at night",
    type: "street_light_malfunction",
    department: "infrastructure",
    status: "submitted",
    priority: "medium",
    location: {
      latitude: 12.9716,
      longitude: 77.5946,
      address: "456 Brigade Road, Bangalore, Karnataka 560001",
    },
    images: ["/broken-streetlight-night.png"],
    submittedBy: "2",
    submittedAt: new Date("2024-01-22"),
  },
  {
    id: "3",
    title: "Damaged footpath near bus stand",
    description: "Cracked and uneven footpath causing inconvenience to pedestrians",
    type: "damaged_footpaths_bus_stands",
    department: "infrastructure",
    status: "acknowledged",
    priority: "medium",
    location: {
      latitude: 23.3441,
      longitude: 85.3096,
      address: "789 Lalpur Chowk, Ranchi, Jharkhand 834001",
    },
    images: ["/placeholder.jpg"],
    submittedBy: "2",
    submittedAt: new Date("2024-01-25"),
    assignedTo: "4",
  },
  {
    id: "4",
    title: "Water leakage from main pipe",
    description: "Continuous water leakage from main supply pipe causing water wastage",
    type: "water_leakage",
    department: "infrastructure",
    status: "resolved",
    priority: "high",
    location: {
      latitude: 12.9716,
      longitude: 77.5946,
      address: "321 Koramangala, Bangalore, Karnataka 560034",
    },
    images: ["/placeholder.jpg"],
    submittedBy: "2",
    submittedAt: new Date("2024-01-15"),
    assignedTo: "4",
    resolvedAt: new Date("2024-01-28"),
    resolvedImages: ["/placeholder.jpg"],
  },
  {
    id: "5",
    title: "Overflowing garbage bin",
    description: "Garbage bin overflowing with waste, causing foul smell and health hazard",
    type: "overflowing_trash",
    department: "municipality",
    status: "submitted",
    priority: "medium",
    location: {
      latitude: 23.3441,
      longitude: 85.3096,
      address: "555 Hinoo, Ranchi, Jharkhand 834002",
    },
    images: ["/placeholder.jpg"],
    submittedBy: "2",
    submittedAt: new Date("2024-01-30"),
  },
  {
    id: "6",
    title: "Dead animal on roadside",
    description: "Dead dog on the roadside near residential area, needs immediate removal",
    type: "dead_animals",
    department: "municipality",
    status: "in_progress",
    priority: "high",
    location: {
      latitude: 12.9716,
      longitude: 77.5946,
      address: "777 Indiranagar, Bangalore, Karnataka 560008",
    },
    images: ["/placeholder.jpg"],
    submittedBy: "2",
    submittedAt: new Date("2024-01-29"),
    assignedTo: "4",
  },
  {
    id: "7",
    title: "Unsanitary public toilet",
    description: "Public toilet in poor condition, no water supply and very dirty",
    type: "unsanitary_public_toilet",
    department: "municipality",
    status: "submitted",
    priority: "medium",
    location: {
      latitude: 23.3441,
      longitude: 85.3096,
      address: "999 Station Road, Jamshedpur, Jharkhand 831001",
    },
    images: ["/placeholder.jpg"],
    submittedBy: "2",
    submittedAt: new Date("2024-01-31"),
  },
  {
    id: "8",
    title: "Traffic signal not working",
    description: "Traffic signal at busy intersection not functioning, causing traffic chaos",
    type: "traffic_violation",
    department: "safety_security",
    status: "acknowledged",
    priority: "high",
    location: {
      latitude: 12.9716,
      longitude: 77.5946,
      address: "111 MG Road, Mysore, Karnataka 570001",
    },
    images: ["/placeholder.jpg"],
    submittedBy: "2",
    submittedAt: new Date("2024-01-28"),
    assignedTo: "4",
  },
]

export const getDepartmentFromIssueType = (type: IssueType): Department => {
  for (const [dept, config] of Object.entries(DEPARTMENT_CATEGORIES)) {
    if (Object.keys(config.subcategories).includes(type)) {
      return dept as Department
    }
  }
  return "infrastructure" // fallback
}

export const getIssueTypeLabel = (type: IssueType): string => {
  for (const config of Object.values(DEPARTMENT_CATEGORIES)) {
    if (type in config.subcategories) {
      return config.subcategories[type as keyof typeof config.subcategories]
    }
  }
  return type
}

export const getDepartmentLabel = (department: Department): string => {
  return DEPARTMENT_CATEGORIES[department].label
}

export const getDepartmentColor = (department: Department): string => {
  return DEPARTMENT_CATEGORIES[department].color
}

export const getStatusLabel = (status: ReportStatus): string => {
  const labels: Record<ReportStatus, string> = {
    submitted: "Submitted",
    acknowledged: "Acknowledged",
    in_progress: "In Progress",
    resolved: "Resolved",
    rejected: "Rejected",
  }
  return labels[status]
}

export const getStatusColor = (status: ReportStatus): string => {
  const colors: Record<ReportStatus, string> = {
    submitted: "bg-blue-100 text-blue-800",
    acknowledged: "bg-yellow-100 text-yellow-800",
    in_progress: "bg-orange-100 text-orange-800",
    resolved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  }
  return colors[status]
}

export const getStatusCounts = () => {
  return {
    total: mockReports.length,
    submitted: mockReports.filter((r) => r.status === "submitted").length,
    acknowledged: mockReports.filter((r) => r.status === "acknowledged").length,
    in_progress: mockReports.filter((r) => r.status === "in_progress").length,
    resolved: mockReports.filter((r) => r.status === "resolved").length,
    rejected: mockReports.filter((r) => r.status === "rejected").length,
  }
}

export const getReportsByDepartment = (department: Department): Report[] => {
  return mockReports.filter((report) => report.department === department)
}

export const getDepartmentCounts = () => {
  const counts: Record<Department, number> = {
    infrastructure: 0,
    public_health: 0,
    municipality: 0,
    safety_security: 0,
    environment: 0,
  }

  mockReports.forEach((report) => {
    counts[report.department]++
  })

  return counts
}
