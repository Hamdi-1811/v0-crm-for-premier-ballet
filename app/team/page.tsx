"use client"

import { useState } from "react"
import { dataStore } from "@/lib/store"
import type { TeamMember } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sidebar } from "@/components/sidebar"
import { Input } from "@/components/ui/input"
import { Plus, Edit2, Trash2, Mail, Phone } from "lucide-react"

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>(dataStore.getTeam())
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "instructor" as const,
    specialization: "",
  })

  const handleAddMember = () => {
    if (!formData.name || !formData.email) {
      alert("Name and email are required")
      return
    }

    if (editingId) {
      dataStore.updateTeamMember(editingId, formData)
      setEditingId(null)
    } else {
      dataStore.addTeamMember({
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
      })
    }

    setTeam(dataStore.getTeam())
    setFormData({ name: "", email: "", phone: "", role: "instructor", specialization: "" })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure?")) {
      setTeam(team.filter((m) => m.id !== id))
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Team Members</h2>
              <p className="text-foreground/60">Manage your instructors, admin staff, and team</p>
            </div>
            <Button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({ name: "", email: "", phone: "", role: "instructor", specialization: "" })
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Member
            </Button>
          </div>

          {showForm && (
            <Card className="mb-8 bg-card border-border">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Email *"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                    className="px-3 py-2 rounded bg-input text-foreground border border-border"
                  >
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                    <option value="receptionist">Receptionist</option>
                  </select>
                  <Input
                    placeholder="Specialization (e.g., Classical Ballet)"
                    value={formData.specialization}
                    onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                    className="bg-input text-foreground border-border md:col-span-2"
                  />
                </div>
                <div className="mt-4 flex gap-2">
                  <Button onClick={handleAddMember} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    {editingId ? "Update Member" : "Add Member"}
                  </Button>
                  <Button onClick={() => setShowForm(false)} className="bg-muted hover:bg-muted/80 text-foreground">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {team.map((member) => (
              <Card key={member.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="mb-4">
                    <h3 className="font-semibold text-foreground text-lg">{member.name}</h3>
                    <span className="text-xs font-medium px-2 py-1 bg-primary/20 text-primary rounded mt-1 inline-block">
                      {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                    </span>
                  </div>

                  {member.specialization && (
                    <div className="mb-3">
                      <p className="text-xs text-foreground/60">Specialization</p>
                      <p className="text-sm text-foreground">{member.specialization}</p>
                    </div>
                  )}

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-foreground/70">
                      <Mail className="w-4 h-4" />
                      <a href={`mailto:${member.email}`} className="hover:text-primary">
                        {member.email}
                      </a>
                    </div>
                    {member.phone && (
                      <div className="flex items-center gap-2 text-sm text-foreground/70">
                        <Phone className="w-4 h-4" />
                        <a href={`tel:${member.phone}`} className="hover:text-primary">
                          {member.phone}
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        setFormData({
                          name: member.name,
                          email: member.email,
                          phone: member.phone,
                          role: member.role,
                          specialization: member.specialization || "",
                        })
                        setEditingId(member.id)
                        setShowForm(true)
                      }}
                      size="sm"
                      className="flex-1 bg-muted hover:bg-muted/80 text-foreground"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(member.id)}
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
      </main>
    </div>
  )
}
