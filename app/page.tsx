"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, BarChart3, Users, Calendar, Zap, ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">Premier Ballet</div>
          <Link href="/dashboard">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Go to CRM Dashboard</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Ballet Academy CRM</h1>
          <p className="text-xl text-foreground/70 mb-8 text-balance">
            Complete management system for leads, parents, team members, and events. Built specifically for Premier
            Ballet Academy in Egypt.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/dashboard">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                Open CRM Dashboard
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/leads">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-6 text-lg">
                Manage Leads
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <BarChart3 className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Lead Pipeline</h3>
                <p className="text-foreground/70">
                  8-stage pipeline from New Lead to Enrolled. Track every prospect through their journey.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <Users className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Parent Management</h3>
                <p className="text-foreground/70">
                  Manage current parents, children, enrolled classes, and payment status in one place.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <Users className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Team Management</h3>
                <p className="text-foreground/70">
                  Organize instructors, admin staff, and support team with roles and specializations.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <Calendar className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Event Calendar</h3>
                <p className="text-foreground/70">
                  Schedule and manage classes, recitals, workshops, and auditions with capacity tracking.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <Zap className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Smart Automation</h3>
                <p className="text-foreground/70">
                  Auto-create tasks, send WhatsApp templates, and track UTM parameters automatically.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <CheckCircle className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Analytics</h3>
                <p className="text-foreground/70">
                  Track key metrics: leads this week, trial conversion rate, top sources, and events.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Lead Stages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Lead Pipeline Stages</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "New Lead",
              "Contacted",
              "Qualified",
              "Trial Booked",
              "Trial Completed",
              "Hot Lead",
              "Enrolled",
              "Lost",
            ].map((stage) => (
              <div key={stage} className="p-4 bg-secondary rounded-lg text-center border border-border">
                <p className="text-sm font-semibold text-foreground">{stage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Manage Your Academy?</h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            Start using the complete CRM system now. All features are ready to use.
          </p>
          <Link href="/dashboard">
            <Button className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-8 py-6 text-lg">
              Launch Dashboard
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-6xl mx-auto text-center text-foreground/60">
          <p>Premier Ballet Academy CRM • Built with Next.js, React & Tailwind CSS</p>
        </div>
      </footer>
    </main>
  )
}
