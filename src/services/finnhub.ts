import { mockBankingData } from "./mockData";

const API_KEY = process.env.FINNHUB_API_KEY;
const BASE_URL = "https://finnhub.io/api/v1";

export interface BankingMetrics {
  price: number;
  change: number;
  priceToBook: number;
  dividendYield: number;
  peRatio: number;
  history: Array<{ date: string; close: number }>;
}

export async function getBankingData(ticker: string): Promise<BankingMetrics> {
  if (!API_KEY || API_KEY === "mock_key_or_empty") {
    // @ts-ignore
    return mockBankingData[ticker] || mockBankingData.JPM;
  }

  try {
    const to = Math.floor(Date.now() / 1000);
    const from = to - (10 * 86400); // 10 days ago to ensure we have at least 7 trading days

    const [quoteRes, metricRes, candleRes] = await Promise.all([
      fetch(`${BASE_URL}/quote?symbol=${ticker}&token=${API_KEY}`, { next: { revalidate: 3600 } }),
      fetch(`${BASE_URL}/stock/metric?symbol=${ticker}&metric=all&token=${API_KEY}`, { next: { revalidate: 86400 } }),
      fetch(`${BASE_URL}/stock/candle?symbol=${ticker}&resolution=D&from=${from}&to=${to}&token=${API_KEY}`, { next: { revalidate: 3600 } })
    ]);

    const quoteData = await quoteRes.json();
    const metricData = await metricRes.json();
    const candleData = await candleRes.json();

    // Check for API errors
    if (quoteData.error || metricData.error || candleData.s === "no_data") {
      console.warn(`Finnhub API limit/error reached for ${ticker}. Using mock data.`);
      // @ts-ignore
      return mockBankingData[ticker];
    }

    const metric = metricData.metric || {};
    
    let history: Array<{ date: string; close: number }> = [];
    if (candleData.s === "ok" && candleData.t && candleData.c) {
      history = candleData.t.map((timestamp: number, index: number) => ({
        date: new Date(timestamp * 1000).toISOString().split("T")[0],
        close: candleData.c[index]
      })).slice(-7).reverse(); // Get latest 7 days
    }

    return {
      price: quoteData.c || 0,
      // Finnhub quote change gives percentage in dp
      change: quoteData.dp || 0,
      priceToBook: metric.pbAnnual || metric.pbQuarterly || 0,
      dividendYield: metric.currentDividendYieldTTM || metric.dividendYieldIndicatedAnnual || 0, 
      peRatio: metric.peInclExtraTTM || metric.peAnnual || 0,
      history
    };
  } catch (error) {
    console.error(`Error fetching data for ${ticker}:`, error);
    // @ts-ignore
    return mockBankingData[ticker];
  }
}
