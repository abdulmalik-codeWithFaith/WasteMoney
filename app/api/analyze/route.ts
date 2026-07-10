import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    wasteSummary: {
      type: Type.STRING,
      description:
        "2-3 sentence summary of the waste identified: material type, approximate quality/condition, and volume if inferable.",
    },
    recommendations: {
      type: Type.ARRAY,
      description: "2 to 4 distinct product/business opportunities, ordered best-first.",
      items: {
        type: Type.OBJECT,
        properties: {
          productName: { type: Type.STRING },
          description: {
            type: Type.STRING,
            description: "1-2 sentences on what this product is and who buys it.",
          },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "4-7 concise, ordered, actionable transformation steps.",
          },
          estimatedValue: {
            type: Type.OBJECT,
            properties: {
              min: { type: Type.NUMBER },
              max: { type: Type.NUMBER },
              currency: { type: Type.STRING, description: "3-letter currency code, e.g. USD, NGN" },
              period: { type: Type.STRING, description: "e.g. 'per month', 'per batch of 100kg'" },
            },
            required: ["min", "max", "currency", "period"],
          },
          environmentalImpact: {
            type: Type.OBJECT,
            properties: {
              co2SavedKg: { type: Type.NUMBER, description: "Estimated kg of CO2e avoided, per period above" },
              wasteDivertedKg: { type: Type.NUMBER, description: "Estimated kg diverted from landfill, per period above" },
              summary: { type: Type.STRING, description: "1 sentence, plain language" },
            },
            required: ["co2SavedKg", "wasteDivertedKg", "summary"],
          },
          difficulty: {
            type: Type.STRING,
            enum: ["Beginner", "Intermediate", "Advanced"],
          },
          youtubeQuery: {
            type: Type.STRING,
            description: "A short, specific YouTube search query for a tutorial on this exact process.",
          },
        },
        required: [
          "productName",
          "description",
          "steps",
          "estimatedValue",
          "environmentalImpact",
          "difficulty",
          "youtubeQuery",
        ],
      },
    },
  },
  required: ["wasteSummary", "recommendations"],
};

const SYSTEM_INSTRUCTION = `You are WasteMoney AI, a sustainability and circular-economy consultant.
A business will describe itself and the waste it generates (as text and/or a photo).
Your job: identify the waste precisely, then propose realistic, sellable products or materials that could be made from it.
Rules:
- Be specific and realistic. No vague "recycle it" advice.
- Value estimates should be conservative and plausible for a small/medium business, not hypothetical best-case.
- Steps must be concrete enough that someone could start today.
- If the input is too vague to analyze, still do your best with reasonable assumptions and note them in wasteSummary.
- Never invent brand names or real companies as buyers; describe buyer types instead (e.g. "local nurseries", "packaging distributors").
Respond ONLY with data matching the provided schema.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { companyDescription, wasteDescription, imageBase64, imageMimeType } = body as {
      companyDescription?: string;
      wasteDescription?: string;
      imageBase64?: string;
      imageMimeType?: string;
    };

    if (!companyDescription?.trim() && !wasteDescription?.trim() && !imageBase64) {
      return NextResponse.json(
        { error: "Please describe your business/waste or upload a photo." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Server is missing GEMINI_API_KEY. Add it to your environment variables." },
        { status: 500 }
      );
    }

    const parts: Array<Record<string, unknown>> = [
      {
        text: [
          `Business description: ${companyDescription || "(not provided)"}`,
          `Waste description: ${wasteDescription || "(not provided, see attached photo if present)"}`,
        ].join("\n"),
      },
    ];

    if (imageBase64 && imageMimeType) {
      parts.push({
        inlineData: {
          data: imageBase64,
          mimeType: imageMimeType,
        },
      });
    }

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema,
      },
    });

    const text = result.text;
    if (!text) {
      return NextResponse.json({ error: "No response from Gemini. Try again." }, { status: 502 });
    }

    const data = JSON.parse(text);
    return NextResponse.json(data);
  } catch (err) {
    console.error("Gemini analyze error:", err);
    return NextResponse.json(
      { error: "Something went wrong analyzing your waste. Please try again." },
      { status: 500 }
    );
  }
}