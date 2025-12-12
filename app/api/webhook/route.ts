import { type NextRequest, NextResponse } from "next/server"

// This would connect to your database in production
// For now, we're logging to demonstrate the endpoint works

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    console.log("[v0] Webhook received:", {
      parentName: data.parentName,
      childName: data.childName,
      phone: data.phone,
      source: data.source,
      utm: {
        source: data.utmSource,
        medium: data.utmMedium,
        campaign: data.utmCampaign,
      },
      timestamp: new Date().toISOString(),
    })

    // In production, you would:
    // 1. Create a new lead in your Supabase/database
    const leadData = {
      parentName: data.parentName,
      childName: data.childName,
      childAge: data.childAge,
      phone: data.phone,
      email: data.email || "",
      source: data.source,
      stage: "New Lead",
      utmSource: data.utmSource,
      utmMedium: data.utmMedium,
      utmCampaign: data.utmCampaign,
      createdAt: new Date().toISOString(),
    }

    // 2. Auto-create task: "Call within 2 hours"
    const taskData = {
      leadId: data.parentName, // Would be actual lead ID
      title: `Call ${data.parentName} within 2 hours - ${data.childName}'s inquiry`,
      dueDate: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      priority: "high",
      completed: false,
      createdAt: new Date().toISOString(),
    }

    // 3. Send WhatsApp message
    // Example using a service like Twilio or WhatsApp Business API
    const whatsappMessage = `Thank you ${data.parentName}! We received your inquiry for ${data.childName}. Our team will contact you within 24 hours to discuss enrollment. We look forward to welcoming ${data.childName} to Premier Ballet Academy!`

    console.log("[v0] WhatsApp would be sent to:", data.phone)
    console.log("[v0] Message:", whatsappMessage)

    // 4. Track GA4 event (if GA4 is configured)
    console.log("[v0] GA4 generate_lead event would be triggered")

    return NextResponse.json(
      {
        success: true,
        message: "Lead received successfully",
        lead: leadData,
        task: taskData,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Webhook error:", error)
    return NextResponse.json({ error: "Failed to process lead" }, { status: 400 })
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Webhook endpoint for Premier Ballet CRM",
    endpoints: {
      POST: "Submit new lead from external form",
    },
  })
}
