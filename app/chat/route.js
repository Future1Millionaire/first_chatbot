import { GoogleGenAI } from "@google/genai"

export async function POST(request) {
  let body

  try {
    body = await request.json()
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON." },
      { status: 400 }
    )
  }

  const message = typeof body?.message === "string" ? body.message.trim() : ""

  if (!message) {
    return Response.json(
      { error: "A non-empty message is required." },
      { status: 400 }
    )
  }

  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    return Response.json(
      { error: "GEMINI_API_KEY is not configured. Add it to .env.local and restart the dev server." },
      { status: 503 }
    )
  }

  try {
    const ai = new GoogleGenAI({ apiKey })
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
    })

    if (!response.text?.trim()) {
      return Response.json(
        { error: "Gemini returned an empty response." },
        { status: 502 }
      )
    }

    return Response.json({ reply: response.text })
  } catch (error) {
    console.error("Gemini API request failed:", error)

    return Response.json(
      { error: "Gemini API request failed. Check the server logs for details." },
      { status: 502 }
    )
  }
}