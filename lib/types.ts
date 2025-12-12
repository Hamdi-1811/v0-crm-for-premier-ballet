// Lead pipeline stages
export const LEAD_STAGES = [
  "New Lead",
  "Contacted",
  "Qualified",
  "Trial Booked",
  "Trial Completed",
  "Hot Lead",
  "Enrolled",
  "Lost",
] as const

export type LeadStage = (typeof LEAD_STAGES)[number]

export interface Lead {
  id: string
  parentName: string
  childName: string
  childAge: number
  phone: string
  email: string
  source: string
  stage: LeadStage
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  createdAt: string
  notes?: string
}

export interface Parent {
  id: string
  name: string
  email: string
  phone: string
  children: string[]
  enrolledClasses: string[]
  paymentStatus: "active" | "pending" | "overdue"
  createdAt: string
}

export interface TeamMember {
  id: string
  name: string
  role: "instructor" | "admin" | "receptionist"
  email: string
  phone: string
  specialization?: string
  createdAt: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  type: "class" | "recital" | "workshop" | "audition"
  capacity?: number
  attendees?: string[]
  createdAt: string
}

export interface Task {
  id: string
  leadId: string
  title: string
  dueDate: string
  completed: boolean
  priority: "high" | "medium" | "low"
  createdAt: string
}

export interface WhatsAppTemplate {
  id: string
  name: string
  message: string
  variables: string[]
}

export interface Dashboard {
  leadsThisWeek: number
  trialConversionRate: number
  topLeadSources: Array<{ source: string; count: number }>
  eventCounter: number
}
