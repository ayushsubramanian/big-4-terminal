export const mockBankingData = {
  JPM: {
    price: 195.42,
    change: 1.2,
    priceToBook: 1.75,
    dividendYield: 2.35,
    peRatio: 11.5,
    history: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 86400000).toISOString().split("T")[0],
      close: 190 + Math.random() * 10
    }))
  },
  BAC: {
    price: 36.85,
    change: -0.4,
    priceToBook: 1.05,
    dividendYield: 2.6,
    peRatio: 12.1,
    history: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 86400000).toISOString().split("T")[0],
      close: 35 + Math.random() * 3
    }))
  },
  C: {
    price: 63.20,
    change: 0.8,
    priceToBook: 0.65,
    dividendYield: 3.3,
    peRatio: 9.8,
    history: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 86400000).toISOString().split("T")[0],
      close: 60 + Math.random() * 5
    }))
  },
  WFC: {
    price: 58.75,
    change: 2.1,
    priceToBook: 1.25,
    dividendYield: 2.4,
    peRatio: 11.9,
    history: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 86400000).toISOString().split("T")[0],
      close: 55 + Math.random() * 6
    }))
  }
};

export const mockFredData = {
  fedFunds: 5.33,
  yieldSpread: Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split("T")[0],
    value: -0.85 + Math.random() * 0.4 // Negative yield spread hovering around -0.6 to -0.8
  }))
};

export const mockNews = [
  { title: "Federal Reserve signals potential rate cut citing stable inflation metrics.", url: "#" },
  { title: "JPMorgan CEO warns of commercial real estate vulnerabilities in regional banking.", url: "#" },
  { title: "Banking Sector Resilience: Big Four post strong earnings despite macro headwinds.", url: "#" },
  { title: "Yield curve inversion persists for record duration, raising recession concerns.", url: "#" },
  { title: "Bank of America expands digital footprint with new AI-driven analytics tools.", url: "#" }
];

export const mockAiAnalysis = {
  briefing: [
    "JPM commands a substantial valuation premium (P/B 1.75) over BAC (P/B 1.05) driven by superior NIM realization and diversified capital markets revenue.",
    "Current Fed Funds trajectory (5.33%) structurally limits BAC's long-duration asset portfolio upside, while JPM's aggressive repricing strategy demonstrates resilience.",
    "Sector stability remains robust across tier-1 institutions, though yield curve inversion continues to compress core lending margins."
  ],
  vibe: "Cautiously Optimistic" as const,
  brMetric: 0.87
};
