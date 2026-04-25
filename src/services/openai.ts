import OpenAI from "openai";
import { mockAiAnalysis } from "./mockData";

const API_KEY = process.env.OPENAI_API_KEY;

export interface AiAnalysis {
  briefing: string[];
  vibe: "Bullish" | "Defensive" | "Cautiously Optimistic" | "Bearish" | "Volatile";
  brMetric: number;
}

export async function getAiAnalysis(jpmPb: number, bacPb: number, fedFundsRate: number, avgPb: number): Promise<AiAnalysis> {
  // Simple heuristic for sentiment: if avgPb is high despite high Fed Funds, sentiment is strong.
  const sentimentAvg = 1.05; // Mock sentiment score logic for B_r
  const brMetric = Number(((avgPb / fedFundsRate) * sentimentAvg).toFixed(3));

  if (!API_KEY || API_KEY === "mock_key_or_empty") {
    return {
      ...mockAiAnalysis,
      brMetric
    };
  }

  try {
    const openai = new OpenAI({ apiKey: API_KEY });

    const prompt = `
    Act as a Chief Risk Officer for a top tier financial institution.
    Analyze the valuation delta between JPM (P/B: ${jpmPb}) and BAC (P/B: ${bacPb}).
    Given the current Fed Funds rate of ${fedFundsRate}%, provide:
    1. A 'Sector Stability Briefing' covering the implications. Exactly 3 bullet points, concise and institutional tone.
    2. A 'Daily Vibe' rating. The rating should be exactly one of these strings: "Bullish", "Defensive", "Cautiously Optimistic", "Bearish", "Volatile".
    Return the response as JSON with two keys: "briefing" (array of strings) and "vibe" (string).
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "system", content: "You are an expert Chief Risk Officer." }, { role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error("No content from OpenAI");

    const parsed = JSON.parse(content);

    return {
      briefing: parsed.briefing,
      vibe: parsed.vibe,
      brMetric
    };
  } catch (error) {
    console.error("Error fetching OpenAI analysis:", error);
    return {
      ...mockAiAnalysis,
      brMetric
    };
  }
}
