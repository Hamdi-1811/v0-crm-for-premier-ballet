"use client"

import { useState } from "react"
import { dataStore } from "@/lib/store"
import type { Parent } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sidebar } from "@/components/sidebar"
import { Input } from "@/components/ui/input"
import { Plus, Edit2, Trash2, DollarSign } from "lucide-react"

export default function ParentsPage() {
  const [parents, setParents] = useState<Parent[]>(dataStore.getParents())
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    children: "",
    enrolledClasses: "",
    paymentStatus: "active" as const,
  })

  const handleAddParent = () => {
    if (!formData.name || !formData.phone) {
      alert("Name and phone are required")
      return
    }

    if (editingId) {
      dataStore.updateParent(editingId, {
        ...formData,
        children: formData.children.split(",").map((c) => c.trim()),
        enrolledClasses: formData.enrolledClasses.split(",").map((c) => c.trim()),
      })
      setEditingId(null)
    } else {
      dataStore.addParent({
        id: Date.now().toString(),
        ...formData,
        children: formData.children.split(",").map((c) => c.trim()),
        enrolledClasses: formData.enrolledClasses.split(",").map((c) => c.trim()),
        createdAt: new Date().toISOString(),
      })
    }

    setParents(dataStore.getParents())
    setFormData({ name: "", email: "", phone: "", children: "", enrolledClasses: "", paymentStatus: "active" })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure?")) {
      dataStore.updateParent(id, {})
      setParents(dataStore.getParents())
    }
  }

  const paymentStatusColor = {
    active: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    overdue: "bg-red-100 text-red-800",
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Current Parents</h2>
              <p className="text-foreground/60">Manage enrolled student parents and their information</p>
            </div>
            <Button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  children: "",
                  enrolledClasses: "",
                  paymentStatus: "active",
                })
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Parent
            </Button>
          </div>

          {showForm && (
            <Card className="mb-8 bg-card border-border">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Parent Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                    placeholder="Phone *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Children (comma-separated)"
                    value={formData.children}
                    onChange={(e) => setFormData({ ...formData, children: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Classes (comma-separated)"
                    value={formData.enrolledClasses}
                    onChange={(e) => setFormData({ ...formData, enrolledClasses: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <select
                    value={formData.paymentStatus}
                    onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value as any })}
                    className="px-3 py-2 rounded bg-input text-foreground border border-border"
                  >
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button onClick={handleAddParent} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    {editingId ? "Update Parent" : "Add Parent"}
                  </Button>
                  <Button onClick={() => setShowForm(false)} className="bg-muted hover:bg-muted/80 text-foreground">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {parents.map((parent) => (
              <Card key={parent.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="mb-4">
                    <h3 className="font-semibold text-foreground">{parent.name}</h3>
                    <p className="text-sm text-foreground/70">{parent.phone}</p>
                    {parent.email && <p className="text-sm text-foreground/70">{parent.email}</p>}
                  </div>

                  <div className="mb-4">
                    <p className="text-xs font-medium text-foreground/60 mb-1">Children</p>
                    <div className="flex flex-wrap gap-1">
                      {parent.children.map((child, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">
                          {child}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs font-medium text-foreground/60 mb-1">Classes</p>
                    <div className="flex flex-wrap gap-1">
                      {parent.enrolledClasses.map((cls, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 bg-muted text-foreground rounded">
                          {cls}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-foreground/60" />
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded ${paymentStatusColor[parent.paymentStatus]}`}
                    >
                      {parent.paymentStatus.charAt(0).toUpperCase() + parent.paymentStatus.slice(1)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        setFormData({
                          name: parent.name,
                          email: parent.email,
                          phone: parent.phone,
                          children: parent.children.join(", "),
                          enrolledClasses: parent.enrolledClasses.join(", "),
                          paymentStatus: parent.paymentStatus,
                        })
                        setEditingId(parent.id)
                        setShowForm(true)
                      }}
                      size="sm"
                      className="flex-1 bg-muted hover:bg-muted/80 text-foreground"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(parent.id)}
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
