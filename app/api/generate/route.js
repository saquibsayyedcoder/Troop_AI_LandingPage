import Groq from "groq-sdk";
export const runtime = "nodejs";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY, // ✅ FIX ENV NAME
});

export async function POST(req) {
  try {
    const { ad, url } = await req.json();

    // Fetch landing page HTML
    let html = "";
    try {
      const res = await fetch(url);
      html = await res.text();
    } catch {
      html = "Unable to fetch page content";
    }

    const trimmedHtml = html.slice(0, 4000);

    const prompt = `
You are a CRO expert.

Your goal:
Improve landing page text based on ad intent.

Rules:
- Do NOT change layout
- Do NOT add new sections
- Only improve text

Return ONLY valid JSON:
{
  "headline": "",
  "cta": "",
  "banner": ""
}

Ad:
${ad}

Landing Page HTML:
${trimmedHtml}
`;

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant", // ✅ GROQ MODEL
      messages: [
        {
          role: "system",
          content: "Return ONLY valid JSON. No extra text.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const text = completion.choices[0].message.content;

    // ✅ CLEAN JSON (important for Groq)
    const cleaned = text.replace(/```json|```/g, "").trim();

    try {
      return Response.json(JSON.parse(cleaned));
    } catch {
      return Response.json({
        headline: "Parsing failed",
        cta: "",
        banner: "",
        raw: text, // helpful for debugging
      });
    }
  } catch (error) {
    return Response.json({ error: error.message });
  }
}