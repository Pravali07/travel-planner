import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

const PORT = process.env.PORT || 3001;

app.use(
  cors({
    origin: "http://localhost:5174",
  }),
);

app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Travel Planner API is running!",
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

app.post("/api/ai/test", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      error: "A valid prompt is required.",
    });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: "Gemini API key is not configured.",
    });
  }

  try {
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: prompt.trim() }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 150,
          },
        }),
        signal: AbortSignal.timeout(30000),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data.error);

      return res.status(response.status).json({
        error: data.error?.message || "Gemini request failed.",
      });
    }

    const generatedText = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!generatedText) {
      return res.status(502).json({
        error: "Gemini returned an empty response.",
      });
    }

    return res.json({
      success: true,
      reply: generatedText,
      usage: data.usageMetadata,
    });
  } catch (error) {
    console.error("Gemini request failed:", error);

    return res.status(500).json({
      error: "Unable to connect to Gemini.",
    });
  }
});

app.post("/api/ai/highlights", async (req, res) => {
  const { city, country } = req.body;

  if (!city || !country) {
    return res.status(400).json({
      error: "City and country are required.",
    });
  }

  try {
    const prompt = `
      You are a travel assistant.

      Suggest exactly 5 highlights for ${city}, ${country}.

      Rules:
      - Return exactly 5 bullet points.
      - Use very simple English.
      - Each point must be one short sentence.
      - Mention interesting places or experiences.
      - No introduction, headings, tips or conclusion.
    `;

    const model = process.env.GEMINI_MODEL;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 150,
          },
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data.error);
      return res.status(response.status).json({
        error: "Unable to generate destination highlights.",
      });
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("") || "";

    const highlights = reply
      .split(/\r?\n/)
      .map((line) => line.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim())
      .filter(Boolean)
      .slice(0, 5);

    return res.json({
      success: true,
      highlights,
    });
  } catch (error) {
    console.error("Highlights generation failed:", error);

    return res.status(500).json({
      error: "Unable to generate destination highlights.",
    });
  }
});
