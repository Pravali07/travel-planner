import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

const PORT = process.env.PORT || 3001;

const allowedOrigins = [
  "http://localhost:5174",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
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

app.post("/api/ai/compare", async (req, res) => {
  const { country1, country2 } = req.body;

  if (!country1 || !country2) {
    return res.status(400).json({
      error: "We need to countries to compare against",
    });
  }

  try {
    const prompt = `
You are a travel comparison assistant.

Compare ${country1} and ${country2} as travel destinations.

Return the comparison in the following JSON format:

{
  "country1": {
    "name": "${country1}",
    "attractions": "Short description",
    "culture": "Short description",
    "food": "Short description",
    "budget": "Short description",
    "bestFor": "Short description"
  },
  "country2": {
    "name": "${country2}",
    "attractions": "Short description",
    "culture": "Short description",
    "food": "Short description",
    "budget": "Short description",
    "bestFor": "Short description"
  },
  "recommendation": "A short recommendation explaining which country suits different types of travellers."
}

Rules:
- Return valid JSON only. No Markdown or code fences.
- Use very simple English.
- Keep each category to one short sentence.
- Use the same categories for both countries.
- Focus on experiences that travellers can enjoy.
- For budget, give only a general comparison. Do not invent exact prices.
- Do not include visa requirements or live travel information.
- Avoid unnecessary explanations.
- Make the recommendation concise and practical.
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
            maxOutputTokens: 400,
            responseMimeType: "application/json",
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

    const result = JSON.parse(reply);

    return res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Comparison failed", error);

    return res.status(500).json({
      error: "Unable to compare countries.",
    });
  }
});

// Generate a structured day-by-day itinerary and budget in one Gemini request.
app.post("/api/ai/itinerary", async (req, res) => {
  const {
    startDate,
    endDate,
    destinations,
    travellers = 1,
    travelStyle = "mid-range",
    pace = "balanced",
    currency = "INR",
  } = req.body ?? {};

  const isValidDate = (value) => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
      return false;
    const date = new Date(`${value}T00:00:00.000Z`);
    return (
      !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
    );
  };

  if (!isValidDate(startDate) || !isValidDate(endDate) || endDate < startDate) {
    return res.status(400).json({
      error: "Valid start and end dates are required.",
    });
  }

  const start = new Date(`${startDate}T00:00:00.000Z`);
  const end = new Date(`${endDate}T00:00:00.000Z`);
  const dayCount = Math.floor((end.getTime() - start.getTime()) / 86400000) + 1;

  if (dayCount > 14) {
    return res.status(400).json({
      error: "AI itinerary generation currently supports trips up to 14 days.",
    });
  }

  if (
    !Array.isArray(destinations) ||
    destinations.length === 0 ||
    destinations.length > 8 ||
    destinations.some(
      (destination) =>
        !destination ||
        typeof destination.title !== "string" ||
        !destination.title.trim() ||
        typeof destination.country !== "string" ||
        !destination.country.trim(),
    )
  ) {
    return res.status(400).json({
      error: "Select between 1 and 8 valid destinations.",
    });
  }

  const travellerCount = Number(travellers);
  if (
    !Number.isInteger(travellerCount) ||
    travellerCount < 1 ||
    travellerCount > 10
  ) {
    return res.status(400).json({
      error: "Travellers must be between 1 and 10.",
    });
  }

  const allowedStyles = ["budget", "mid-range", "comfortable"];
  const allowedPaces = ["relaxed", "balanced", "packed"];
  if (!allowedStyles.includes(travelStyle) || !allowedPaces.includes(pace)) {
    return res.status(400).json({
      error: "Choose a valid travel style and daily pace.",
    });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: "Gemini API key is not configured.",
    });
  }

  const dateList = Array.from({ length: dayCount }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(date.getUTCDate() + index);
    return date.toISOString().slice(0, 10);
  });

  const destinationList = destinations
    .map(
      (destination, index) =>
        `${index + 1}. ${destination.title.trim()}, ${destination.country.trim()}`,
    )
    .join("\n");

  const prompt = `
You are a practical travel planner. Create a realistic, easy-to-follow itinerary and a rough budget.

TRIP DETAILS
- Start date: ${startDate}
- End date: ${endDate}
- Number of days: ${dayCount}
- Travellers: ${travellerCount}
- Travel style: ${travelStyle}
- Daily pace: ${pace}
- Currency: INR
- Destinations, in the traveller's preferred order:
${destinationList}

Return valid JSON only in this exact structure:
{
  "days": [
    {
      "title": "Short day title",
      "activities": [
        {
          "time": "Morning",
          "title": "Short activity name",
          "description": "One short, useful sentence.",
          "category": "sightseeing"
        }
      ]
    }
  ],
  "budget": {
    "accommodation": { "min": 0, "max": 0 },
    "food": { "min": 0, "max": 0 },
    "transport": { "min": 0, "max": 0 },
    "activities": { "min": 0, "max": 0 },
    "miscellaneous": { "min": 0, "max": 0 },
    "assumptions": ["Short assumption"]
  }
}

ITINERARY RULES
- Return exactly ${dayCount} day objects, one for each date from ${startDate} through ${endDate}.
- Keep the destinations in the selected order unless a short practical adjustment clearly helps.
- Group nearby sights together; avoid unnecessary backtracking between distant areas.
- Suggest 2 to 4 activities per day depending on the selected pace.
- Use plain, simple English and short descriptions.
- Include sensible travel or rest time when changing cities.
- Do not assume flight arrival/departure times or bookings that were not provided.
- Do not invent exact opening hours, ticket prices, schedules or availability.
- Use category values only from: food, sightseeing, transport, shopping, accommodation, activity, other.
- Avoid repeating the same attraction.

BUDGET RULES
- Provide approximate INR ranges per person for the entire trip, not per day.
- Accommodation must be the per-person share for this group size (${travellerCount} travellers).
- Include local and intercity ground transport in transport; exclude international flights.
- Do not include visa fees or international flights.
- Adjust the ranges to the selected travel style and trip length.
- Use sensible broad estimates, not false precision. If uncertain, make the range wider.
- All min/max values must be numeric, non-negative, and max must be greater than or equal to min.
- Give 1 to 3 short assumptions.
- Do not return a group total; the application calculates it.
- No Markdown, no code fences, no introductory text.
`;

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
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 3500,
            responseMimeType: "application/json",
          },
        }),
        signal: AbortSignal.timeout(90000),
      },
    );

    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini itinerary API error:", data.error);
      return res.status(response.status).json({
        error: data.error?.message || "Unable to generate the itinerary.",
      });
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return res.status(502).json({
        error: "Gemini returned an empty itinerary. Please try again.",
      });
    }

    const generated = JSON.parse(reply);
    if (!Array.isArray(generated.days) || generated.days.length !== dayCount) {
      return res.status(502).json({
        error: "The generated itinerary was incomplete. Please try again.",
      });
    }

    const categoryIcons = {
      food: "🍜",
      sightseeing: "🏯",
      transport: "🚆",
      shopping: "🛍️",
      accommodation: "🛎️",
      activity: "✨",
      other: "📍",
    };
    const validCategories = Object.keys(categoryIcons);

    const days = generated.days.map((day, dayIndex) => {
      const dayItem = day && typeof day === "object" ? day : {};
      const activities = Array.isArray(dayItem.activities)
        ? dayItem.activities
        : [];
      return {
        id: `day-${dayIndex + 1}`,
        label: `Day ${dayIndex + 1}`,
        date: dateList[dayIndex],
        title:
          typeof dayItem.title === "string" && dayItem.title.trim()
            ? dayItem.title.trim().slice(0, 100)
            : "Explore & discover",
        activities: activities.slice(0, 4).map((activity, activityIndex) => {
          const item = activity && typeof activity === "object" ? activity : {};
          const category = validCategories.includes(item.category)
            ? item.category
            : "other";
          const title =
            typeof item.title === "string" && item.title.trim()
              ? item.title.trim().slice(0, 120)
              : "Explore the destination";
          const description =
            typeof item.description === "string"
              ? item.description.trim().slice(0, 240)
              : "";
          return {
            id: `day-${dayIndex + 1}-activity-${activityIndex + 1}`,
            time:
              typeof item.time === "string"
                ? item.time.trim().slice(0, 40)
                : "",
            title,
            description,
            category,
            icon: categoryIcons[category],
            isHighlight: ["sightseeing", "activity"].includes(category),
          };
        }),
      };
    });

    if (days.some((day) => day.activities.length === 0)) {
      return res.status(502).json({
        error: "The generated itinerary had an empty day. Please try again.",
      });
    }

    const categoryKeys = [
      "accommodation",
      "food",
      "transport",
      "activities",
      "miscellaneous",
    ];
    const normaliseRange = (range) => {
      const min = Number(range?.min);
      const max = Number(range?.max);
      if (
        !Number.isFinite(min) ||
        !Number.isFinite(max) ||
        min < 0 ||
        max < 0
      ) {
        return { min: 0, max: 0 };
      }
      return {
        min: Math.round(Math.min(min, max)),
        max: Math.round(Math.max(min, max)),
      };
    };

    const categories = Object.fromEntries(
      categoryKeys.map((key) => [key, normaliseRange(generated.budget?.[key])]),
    );
    const perPerson = categoryKeys.reduce(
      (total, key) => ({
        min: total.min + categories[key].min,
        max: total.max + categories[key].max,
      }),
      { min: 0, max: 0 },
    );

    if (perPerson.max <= 0) {
      return res.status(502).json({
        error:
          "Gemini could not produce a usable budget estimate. Please try again.",
      });
    }

    const assumptions = Array.isArray(generated.budget?.assumptions)
      ? generated.budget.assumptions
          .filter((item) => typeof item === "string")
          .slice(0, 3)
      : [];

    const result = {
      days,
      budget: {
        currency: "INR",
        travellers: travellerCount,
        perPerson,
        groupTotal: {
          min: perPerson.min * travellerCount,
          max: perPerson.max * travellerCount,
        },
        categories,
        assumptions,
        exclusions: ["International flights", "Visa fees"],
      },
    };

    return res.json({
      success: true,
      result,
      usage: data.usageMetadata,
    });
  } catch (error) {
    console.error("Itinerary generation failed:", error);
    return res.status(500).json({
      error:
        error instanceof SyntaxError
          ? "Gemini returned an invalid itinerary. Please try again."
          : "Unable to generate the itinerary. Please try again.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
