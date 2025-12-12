"use client"

import { useState } from "react"
import { dataStore } from "@/lib/store"
import type { Event } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sidebar } from "@/components/sidebar"
import { Input } from "@/components/ui/input"
import { Plus, Edit2, Trash2, MapPin, Users, Clock } from "lucide-react"

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(dataStore.getEvents())
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    type: "class" as const,
    capacity: "",
  })

  const handleAddEvent = () => {
    if (!formData.title || !formData.date) {
      alert("Title and date are required")
      return
    }

    if (editingId) {
      dataStore.updateEvent(editingId, {
        ...formData,
        capacity: formData.capacity ? Number.parseInt(formData.capacity) : undefined,
      })
      setEditingId(null)
    } else {
      dataStore.addEvent({
        id: Date.now().toString(),
        ...formData,
        capacity: formData.capacity ? Number.parseInt(formData.capacity) : undefined,
        createdAt: new Date().toISOString(),
      })
    }

    setEvents(dataStore.getEvents())
    setFormData({ title: "", description: "", date: "", time: "", location: "", type: "class", capacity: "" })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure?")) {
      dataStore.updateEvent(id, {})
      setEvents(dataStore.getEvents())
    }
  }

  const eventTypeColor = {
    class: "bg-blue-100 text-blue-800",
    recital: "bg-pink-100 text-pink-800",
    workshop: "bg-purple-100 text-purple-800",
    audition: "bg-orange-100 text-orange-800",
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Events</h2>
              <p className="text-foreground/60">Manage classes, recitals, workshops, and auditions</p>
            </div>
            <Button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({
                  title: "",
                  description: "",
                  date: "",
                  time: "",
                  location: "",
                  type: "class",
                  capacity: "",
                })
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Event
            </Button>
          </div>

          {showForm && (
            <Card className="mb-8 bg-card border-border">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Event Title *"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="bg-input text-foreground border-border md:col-span-2"
                  />
                  <Input
                    placeholder="Date *"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                  <Input
                    placeholder="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="bg-input text-foreground border-border md:col-span-2"
                  />
                  <Input
                    placeholder="Description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="bg-input text-foreground border-border md:col-span-2"
                  />
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="px-3 py-2 rounded bg-input text-foreground border border-border"
                  >
                    <option value="class">Class</option>
                    <option value="recital">Recital</option>
                    <option value="workshop">Workshop</option>
                    <option value="audition">Audition</option>
                  </select>
                  <Input
                    placeholder="Capacity"
                    type="number"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    className="bg-input text-foreground border-border"
                  />
                </div>
                <div className="mt-4 flex gap-2">
                  <Button onClick={handleAddEvent} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    {editingId ? "Update Event" : "Create Event"}
                  </Button>
                  <Button onClick={() => setShowForm(false)} className="bg-muted hover:bg-muted/80 text-foreground">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.map((event) => (
              <Card key={event.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="mb-4">
                    <h3 className="font-semibold text-foreground text-lg">{event.title}</h3>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded mt-2 inline-block ${eventTypeColor[event.type]}`}
                    >
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </span>
                  </div>

                  {event.description && <p className="text-sm text-foreground/70 mb-3">{event.description}</p>}

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-foreground/70">
                      <Clock className="w-4 h-4" />
                      <span>
                        {event.date} {event.time && `at ${event.time}`}
                      </span>
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-2 text-sm text-foreground/70">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                    )}
                    {event.capacity && (
                      <div className="flex items-center gap-2 text-sm text-foreground/70">
                        <Users className="w-4 h-4" />
                        <span>Capacity: {event.capacity}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        setFormData({
                          title: event.title,
                          description: event.description,
                          date: event.date,
                          time: event.time,
                          location: event.location,
                          type: event.type,
                          capacity: event.capacity?.toString() || "",
                        })
                        setEditingId(event.id)
                        setShowForm(true)
                      }}
                      size="sm"
                      className="flex-1 bg-muted hover:bg-muted/80 text-foreground"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(event.id)}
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
