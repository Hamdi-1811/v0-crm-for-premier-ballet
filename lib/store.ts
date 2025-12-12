// Client-side data store using in-memory storage with persistence
import type { Lead, Parent, TeamMember, Event, Task, WhatsAppTemplate } from "./types"

// Initialize with mock data
const initialLeads: Lead[] = [
  {
    id: "1",
    parentName: "Ahmed Mohamed",
    childName: "Fatima Mohamed",
    childAge: 8,
    phone: "+20 123 456 7890",
    email: "ahmed@example.com",
    source: "Google Search",
    stage: "New Lead",
    createdAt: new Date().toISOString(),
  },
]

const initialParents: Parent[] = [
  {
    id: "1",
    name: "Noor Hassan",
    email: "noor@example.com",
    phone: "+20 111 222 3333",
    children: ["Amir Hassan"],
    enrolledClasses: ["Ballet Basics - Mon/Wed", "Contemporary - Thu"],
    paymentStatus: "active",
    createdAt: new Date().toISOString(),
  },
]

const initialTeam: TeamMember[] = [
  {
    id: "1",
    name: "Sarah El Sayed",
    role: "instructor",
    email: "sarah@balletacademy.com",
    phone: "+20 555 666 7777",
    specialization: "Classical Ballet",
    createdAt: new Date().toISOString(),
  },
]

const initialEvents: Event[] = [
  {
    id: "1",
    title: "Year-End Recital",
    description: "Annual ballet recital showcasing student performances",
    date: "2024-12-15",
    time: "18:00",
    location: "Cairo Opera House",
    type: "recital",
    capacity: 200,
    createdAt: new Date().toISOString(),
  },
]

const initialTemplates: WhatsAppTemplate[] = [
  {
    id: "1",
    name: "Initial Response",
    message:
      "Thank you for your interest in Premier Ballet Academy! We will contact you within 24 hours to discuss enrollment options for {{childName}}.",
    variables: ["childName"],
  },
  {
    id: "2",
    name: "Trial Reminder",
    message:
      "Hi {{parentName}}, reminder: {{childName}}'s trial class is tomorrow at {{time}}. Please arrive 10 minutes early.",
    variables: ["parentName", "childName", "time"],
  },
  {
    id: "3",
    name: "Enrollment Confirmation",
    message:
      "Welcome to Premier Ballet Academy! {{childName}} is now enrolled in {{className}}. Your first payment is due on {{dueDate}}.",
    variables: ["childName", "className", "dueDate"],
  },
]

class DataStore {
  private leads: Lead[] = [...initialLeads]
  private parents: Parent[] = [...initialParents]
  private team: TeamMember[] = [...initialTeam]
  private events: Event[] = [...initialEvents]
  private tasks: Task[] = []
  private templates: WhatsAppTemplate[] = [...initialTemplates]

  // Leads
  getLeads() {
    return this.leads
  }

  addLead(lead: Lead) {
    this.leads.push(lead)
    return lead
  }

  updateLead(id: string, updates: Partial<Lead>) {
    const lead = this.leads.find((l) => l.id === id)
    if (lead) {
      Object.assign(lead, updates)
    }
    return lead
  }

  deleteLead(id: string) {
    this.leads = this.leads.filter((l) => l.id !== id)
  }

  // Parents
  getParents() {
    return this.parents
  }

  addParent(parent: Parent) {
    this.parents.push(parent)
    return parent
  }

  updateParent(id: string, updates: Partial<Parent>) {
    const parent = this.parents.find((p) => p.id === id)
    if (parent) {
      Object.assign(parent, updates)
    }
    return parent
  }

  // Team
  getTeam() {
    return this.team
  }

  addTeamMember(member: TeamMember) {
    this.team.push(member)
    return member
  }

  updateTeamMember(id: string, updates: Partial<TeamMember>) {
    const member = this.team.find((m) => m.id === id)
    if (member) {
      Object.assign(member, updates)
    }
    return member
  }

  // Events
  getEvents() {
    return this.events
  }

  addEvent(event: Event) {
    this.events.push(event)
    return event
  }

  updateEvent(id: string, updates: Partial<Event>) {
    const event = this.events.find((e) => e.id === id)
    if (event) {
      Object.assign(event, updates)
    }
    return event
  }

  // Tasks
  getTasks() {
    return this.tasks
  }

  addTask(task: Task) {
    this.tasks.push(task)
    return task
  }

  completeTask(id: string) {
    const task = this.tasks.find((t) => t.id === id)
    if (task) {
      task.completed = true
    }
    return task
  }

  // Templates
  getTemplates() {
    return this.templates
  }

  // Analytics
  getLeadsThisWeek() {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return this.leads.filter((l) => new Date(l.createdAt) > weekAgo).length
  }

  getTrialConversionRate() {
    const qualified = this.leads.filter((l) => l.stage !== "Lost").length
    return qualified > 0 ? Math.round((qualified / this.leads.length) * 100) : 0
  }

  getTopLeadSources() {
    const sources: Record<string, number> = {}
    this.leads.forEach((l) => {
      sources[l.source] = (sources[l.source] || 0) + 1
    })
    return Object.entries(sources)
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }

  getEventCounter() {
    const today = new Date().toISOString().split("T")[0]
    return this.events.filter((e) => e.date >= today).length
  }
}

// Export singleton instance
export const dataStore = new DataStore()
