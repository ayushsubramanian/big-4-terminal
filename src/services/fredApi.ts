import { mockFredData } from "./mockData";

const API_KEY = process.env.FRED_API_KEY;
const BASE_URL = "https://api.stlouisfed.org/fred/series/observations";

export interface FredData {
  fedFunds: number;
  yieldSpread: Array<{ date: string; value: number }>;
}

export async function getFredData(): Promise<FredData> {
  if (!API_KEY || API_KEY === "mock_key_or_empty") {
    return mockFredData;
  }

  try {
    const today = new Date();
    const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000);
    const observationStart = thirtyDaysAgo.toISOString().split("T")[0];

    const [spreadRes, fedFundsRes] = await Promise.all([
      fetch(`${BASE_URL}?series_id=T10Y2Y&api_key=${API_KEY}&file_type=json&observation_start=${observationStart}`, { next: { revalidate: 86400 } }),
      fetch(`${BASE_URL}?series_id=FEDFUNDS&api_key=${API_KEY}&file_type=json&sort_order=desc&limit=1`, { next: { revalidate: 86400 } })
    ]);

    const spreadData = await spreadRes.json();
    const fedFundsData = await fedFundsRes.json();

    if (spreadData.error_code || fedFundsData.error_code) {
      console.warn("FRED API limit/error reached. Using mock data.");
      return mockFredData;
    }

    const yieldSpread = (spreadData.observations || [])
      .filter((o: any) => o.value !== ".")
      .map((o: any) => ({
        date: o.date,
        value: parseFloat(o.value)
      }));

    const fedFunds = fedFundsData.observations?.[0]?.value !== "." 
      ? parseFloat(fedFundsData.observations[0].value) 
      : 5.33; // Default fallback

    return {
      fedFunds,
      yieldSpread
    };

  } catch (error) {
    console.error("Error fetching FRED data:", error);
    return mockFredData;
  }
}
