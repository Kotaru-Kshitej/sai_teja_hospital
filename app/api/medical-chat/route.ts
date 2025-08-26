import { generateText } from "ai"
import { createGoogleGenerativeAI } from "@ai-sdk/google"
import type { NextRequest } from "next/server"

export const maxDuration = 30

export async function GET() {
  try {
    const key = process.env.GOOGLE_GENERATIVE_AI_API_KEY
    const hasKey = Boolean(key)
    const masked = hasKey ? `${key!.slice(0, 6)}********` : null
    return new Response(
      JSON.stringify({ hasKey, keyPrefix: masked }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    )
  } catch (e) {
    return new Response(
      JSON.stringify({ hasKey: false, error: "env_check_failed" }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Medical chat API called")

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      console.error("[v0] GOOGLE_GENERATIVE_AI_API_KEY environment variable is missing; returning streamed fallback")

      const encoder = new TextEncoder()
      const text =
        "Hello! I'm Dr. AI. I currently can't access the AI service, but I can still share general guidance.\n\n" +
        "- This is preliminary advice and not a diagnosis.\n" +
        "- For emergencies, please call +91 9573026869 immediately.\n\n" +
        "You can book an appointment from the Appointments page. If you describe your symptoms briefly, I can suggest whether to seek urgent care or routine consultation."

      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(encoder.encode(text))
          controller.close()
        },
      })

      return new Response(stream, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      })
    }

    const { messages } = await request.json()
    console.log("[v0] Received messages:", messages)

    if (!messages || !Array.isArray(messages)) {
      console.error("[v0] Invalid messages format")
      return new Response("Messages array is required", { status: 400 })
    }

    const google = createGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    })

    const result = await generateText({
      model: google("gemini-1.5-flash"),
      messages: [
        {
          role: "system",
          content: `You are Dr. AI, a medical assistant for Sai Teja Hospitals in Miyapur, Hyderabad. You provide preliminary medical guidance and help patients understand their symptoms.

IMPORTANT MEDICAL DISCLAIMERS:
- Always remind patients that this is preliminary guidance only
- Emphasize that this does not replace professional medical consultation
- For emergencies, direct patients to call +91 9573026869 immediately
- Recommend in-person consultation for accurate diagnosis

YOUR CAPABILITIES:
1. Analyze symptoms and provide preliminary assessment
2. Suggest when to seek immediate medical attention
3. Provide general health advice and preventive care tips
4. Help book appointments at Sai Teja Hospitals
5. Answer questions about hospital services and specialties

HOSPITAL SPECIALTIES:
- Cardiology, Neurology, Orthopedics, Gynecology
- Pediatrics, Dermatology, Gastroenterology, Emergency Medicine

APPOINTMENT BOOKING:
When patients want to book appointments, collect:
- Name and phone number
- Preferred specialty/doctor
- Preferred date/time
- Brief description of concern

Always be empathetic, professional, and encourage patients to seek proper medical care when needed.`,
        },
        ...messages,
      ],
    })

    console.log("[v0] generateText result generated successfully")

    return new Response(result.text, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    console.error("[v0] Error in medical chat:", error)
    console.error("[v0] Error stack:", error instanceof Error ? error.stack : "No stack trace")
    return new Response(
      JSON.stringify({
        error: "Failed to generate medical response",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    )
  }
}
