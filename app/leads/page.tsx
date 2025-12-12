"use client"

import { useState } from "react"
import { dataStore } from "@/lib/store"
import { type Lead, LEAD_STAGES } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sidebar } from "@/components/sidebar"
import { Input } from "@/components/ui/input"
import { Plus, Edit2, Trash2, Phone, Mail, Globe } from "lucide-react"

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(dataStore.getLeads())
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    parentName: "",
    childName: "",
    childAge: "",
    phone: "",
    email: "",
    source: "",
    stage: "New Lead" as const,
  })

  const handleAddLead = () => {
    if (!formData.parentName || !formData.phone) {
      alert("Parent name and phone are required")
      return
    }

    if (editingId) {
      dataStore.updateLead(editingId, {
        ...formData,
        childAge: Number.parseInt(formData.childAge),
      })
      setEditingId(null)
    } else {
      dataStore.addLead({
        id: Date.now().toString(),
        ...formData,
        childAge: Number.parseInt(formData.childAge),
        createdAt: new Date().toISOString(),
      })
    }

    setLeads(dataStore.getLeads())
    setFormData({
      parentName: "",
      childName: "",
      childAge: "",
      phone: "",
      email: "",
      source: "",
      stage: "New Lead",
    })
    setShowForm(false)
  }

  const handleEdit = (lead: Lead) => {
    setFormData({
      parentName: lead.parentName,
      childName: lead.childName,
      childAge: lead.childAge.toString(),
      phone: lead.phone,
      email: lead.email,
      source: lead.source,
      stage: lead.stage,
    })
    setEditingId(lead.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure?")) {
      dataStore.deleteLead(id)
      setLeads(dataStore.getLeads())
    }
  }

  const handleStageChange = (leadId: string, newStage: string) => {
    dataStore.updateLead(leadId, { stage: newStage as any })
    setLeads(dataStore.getLeads())
  }

  const stageColors: Record<string, string> = {
    "New Lead": "bg-blue-100 text-blue-800",
    Contacted: "bg-yellow-100 text-yellow-800",
    Qualified: "bg-purple-100 text-purple-800",
    "Trial Booked": "bg-orange-100 text-orange-800",
    "Trial Completed": "bg-cyan-100 text-cyan-800",
    "Hot Lead": "bg-red-100 text-red-800",
    Enrolled: "bg-green-100 text-green-800",
    Lost: "bg-gray-100 text-gray-800",
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Lead Pipeline</h2>
              <p className="text-foreground/60">Manage and track your leads through the sales pipeline</p>
            </div>
            <Button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({
                  parentName: "",
                  childName: "",
                  childAge: "",
                  phone: "",
                  email: "",
                  source: "",
                  stage: "New Lead",
                })
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Lead
            </Button>
          </div>

          {/* Add Lead Form */}
          {showForm && (
            <Card className="mb-8 bg-card border-border">
              <CardHeader>
                <CardTitle>{editingId ? "Edit Lead" : "Add New Lead"}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Parent Name *"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Child Name"
                    value={formData.childName}
                    onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Child Age"
                    type="number"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="WhatsApp/Phone *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Lead Source"
                    value={formData.source}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                </div>
                <div className="mt-4 flex gap-2">
                  <Button onClick={handleAddLead} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    {editingId ? "Update Lead" : "Create Lead"}
                  </Button>
                  <Button
                    onClick={() => {
                      setShowForm(false)
                      setEditingId(null)
                    }}
                    className="bg-muted hover:bg-muted/80 text-foreground"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Lead Cards by Stage */}
          <div className="space-y-6">
            {LEAD_STAGES.map((stage) => {
              const stageLeads = leads.filter((l) => l.stage === stage)
              return (
                <div key={stage}>
                  <h3 className="text-sm font-semibold text-foreground/60 uppercase tracking-wide mb-3">
                    {stage} ({stageLeads.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {stageLeads.map((lead) => (
                      <Card key={lead.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                        <CardContent className="pt-6">
                          <div className="mb-4">
                            <h4 className="font-semibold text-foreground">{lead.parentName}</h4>
                            <p className="text-sm text-foreground/70">
                              {lead.childName}, Age {lead.childAge}
                            </p>
                          </div>

                          <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-sm text-foreground/70">
                              <Phone className="w-4 h-4" />
                              <a href={`tel:${lead.phone}`} className="hover:text-primary">
                                {lead.phone}
                              </a>
                            </div>
                            {lead.email && (
                              <div className="flex items-center gap-2 text-sm text-foreground/70">
                                <Mail className="w-4 h-4" />
                                <a href={`mailto:${lead.email}`} className="hover:text-primary">
                                  {lead.email}
                                </a>
                              </div>
                            )}
                            <div className="flex items-center gap-2 text-sm text-foreground/70">
                              <Globe className="w-4 h-4" />
                              <span>{lead.source}</span>
                            </div>
                          </div>

                          <div className="mb-4">
                            <label className="text-xs font-medium text-foreground/60">Pipeline Stage</label>
                            <select
                              value={lead.stage}
                              onChange={(e) => handleStageChange(lead.id, e.target.value)}
                              className="w-full mt-1 px-3 py-2 rounded bg-input text-foreground border border-border text-sm"
                            >
                              {LEAD_STAGES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              onClick={() => handleEdit(lead)}
                              size="sm"
                              className="flex-1 bg-muted hover:bg-muted/80 text-foreground"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              onClick={() => handleDelete(lead.id)}
                              size="sm"
                              className="flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
