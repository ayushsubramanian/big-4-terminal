import { mockNews } from "./mockData";

const API_KEY = process.env.NEWS_API_KEY;
const BASE_URL = "https://newsapi.org/v2/everything";

export interface NewsItem {
  title: string;
  url: string;
}

export async function getTopNews(): Promise<NewsItem[]> {
  if (!API_KEY || API_KEY === "mock_key_or_empty") {
    return mockNews;
  }

  try {
    const blacklist = "-crypto -bitcoin -surrogate -career -quit";
    const queries = [
      `"JPMorgan" AND (finance OR banking OR investment) ${blacklist}`,
      `"Bank of America" AND (finance OR banking OR investment) ${blacklist}`,
      `"Citigroup" AND (finance OR banking OR investment) ${blacklist}`,
      `"Wells Fargo" AND (finance OR banking OR investment) ${blacklist}`,
      `"Federal Reserve" AND (economy OR rates OR inflation) ${blacklist}`,
      `("Wall Street" OR "Stock Market" OR "Macroeconomics") AND (finance OR economy) ${blacklist}`
    ];

    const fetchPromises = queries.map(async (query) => {
      const q = encodeURIComponent(query);
      const url = `${BASE_URL}?q=${q}&sortBy=relevancy&language=en&pageSize=5&apiKey=${API_KEY}`;
      const res = await fetch(url, { next: { revalidate: 3600 } });
      const data = await res.json();
      
      if (data.status === "error" || !data.articles) return [];
      
      return data.articles.map((a: any) => ({ title: a.title, url: a.url }));
    });

    const results = await Promise.all(fetchPromises);
    
    const seenTitles = new Set<string>();
    const seenUrls = new Set<string>();
    const finalArticles: NewsItem[] = [];

    const isIrrelevant = (title: string) => {
      const t = title.toLowerCase();
      return t.includes("surrogate") || t.includes("i quit") || t.includes("my career") || t.includes("my life") || t.includes("i'm a");
    };

    // Pass 1: Ensure at least one distinct headline per bank/topic
    for (const articleGroup of results) {
      if (articleGroup.length > 0) {
        for (const article of articleGroup) {
          if (!isIrrelevant(article.title) && !seenTitles.has(article.title) && !seenUrls.has(article.url)) {
            seenTitles.add(article.title);
            seenUrls.add(article.url);
            finalArticles.push(article);
            break;
          }
        }
      }
    }

    // Pass 2: Fill remaining slots with the rest of the highly relevant news (up to 15 items)
    for (const articleGroup of results) {
      for (const article of articleGroup) {
        if (finalArticles.length >= 15) break;
        if (!isIrrelevant(article.title) && !seenTitles.has(article.title) && !seenUrls.has(article.url)) {
          seenTitles.add(article.title);
          seenUrls.add(article.url);
          finalArticles.push(article);
        }
      }
    }

    if (finalArticles.length === 0) {
      console.warn("No articles found across inquiries, using mock data.");
      return mockNews;
    }

    return finalArticles;
  } catch (error) {
    console.error("Error fetching news:", error);
    return mockNews;
  }
}
