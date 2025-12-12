"use client"

import { dataStore } from "@/lib/store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sidebar } from "@/components/sidebar"
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, Users, CheckCircle, Calendar } from "lucide-react"

export default function Dashboard() {
  const leadsThisWeek = dataStore.getLeadsThisWeek()
  const trialConversionRate = dataStore.getTrialConversionRate()
  const topSources = dataStore.getTopLeadSources()
  const upcomingEvents = dataStore.getEventCounter()

  const colors = ["#d4af37", "#6b9e76", "#c9a961", "#5a7d6a", "#d9b878"]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-primary mb-2">Dashboard</h2>
            <p className="text-foreground/70">Welcome back! Here's your academy overview.</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  <span className="text-foreground/90">Leads This Week</span>
                  <Users className="w-5 h-5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{leadsThisWeek}</div>
                <p className="text-xs text-foreground/50 mt-1">New inquiries</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  <span className="text-foreground/90">Trial Conversion</span>
                  <TrendingUp className="w-5 h-5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{trialConversionRate}%</div>
                <p className="text-xs text-foreground/50 mt-1">Of leads qualified</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  <span className="text-foreground/90">Top Lead Source</span>
                  <CheckCircle className="w-5 h-5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary truncate">{topSources[0]?.source || "N/A"}</div>
                <p className="text-xs text-foreground/50 mt-1">{topSources[0]?.count || 0} leads</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  <span className="text-foreground/90">Upcoming Events</span>
                  <Calendar className="w-5 h-5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{upcomingEvents}</div>
                <p className="text-xs text-foreground/50 mt-1">In next 90 days</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary">Lead Sources Distribution</CardTitle>
                <CardDescription className="text-foreground/60">Top sources for new leads</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={topSources} dataKey="count" nameKey="source" cx="50%" cy="50%" outerRadius={100} label>
                      {topSources.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary">Lead Pipeline Overview</CardTitle>
                <CardDescription className="text-foreground/60">Distribution across all stages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dataStore
                    .getLeads()
                    .reduce(
                      (acc, lead) => {
                        const stage = lead.stage
                        const existing = acc.find((s) => s.name === stage)
                        if (existing) {
                          existing.count += 1
                        } else {
                          acc.push({ name: stage, count: 1 })
                        }
                        return acc
                      },
                      [] as Array<{ name: string; count: number }>,
                    )
                    .map((stage, idx) => (
                      <div key={stage.name} className="flex items-center justify-between">
                        <span className="text-sm text-foreground/70">{stage.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${(stage.count / dataStore.getLeads().length) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-primary w-8 text-right">{stage.count}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
