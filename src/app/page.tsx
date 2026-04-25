import { getBankingData } from "@/services/finnhub";
import { getTopNews } from "@/services/newsApi";
import { getFredData } from "@/services/fredApi";
import { getAiAnalysis } from "@/services/openai";
import { MarqueeNews } from "@/components/MarqueeNews";
import { BankCard } from "@/components/BankCard";
import { ValuationScatterPlot } from "@/components/ValuationScatterPlot";
import { MacroTimeline } from "@/components/MacroTimeline";
import { AIBriefing } from "@/components/AIBriefing";
import { mockNews, mockBankingData, mockFredData } from "@/services/mockData";

export const revalidate = 3600; // Revalidate every hour by default

export default async function DashboardPage() {
  // 1. Fetch News
  const news = await getTopNews();

  // 2. Fetch Banking Data
  const tickers = ["JPM", "BAC", "C", "WFC"];
  const names = {
    JPM: "JPMorgan Chase & Co.",
    BAC: "Bank of America Corp.",
    C: "Citigroup Inc.",
    WFC: "Wells Fargo & Co."
  };
  
  const bankDataPromises = tickers.map(ticker => getBankingData(ticker));
  const bankDataResults = await Promise.all(bankDataPromises);
  
  const banks = tickers.map((ticker, index) => ({
    ticker,
    name: names[ticker as keyof typeof names],
    data: bankDataResults[index]
  }));

  // 3. Fetch Macro Data
  const fredData = await getFredData();

  // 4. Calculate inputs for AI
  const jpmData = banks.find(b => b.ticker === "JPM")!.data;
  const bacData = banks.find(b => b.ticker === "BAC")!.data;
  const avgPb = banks.reduce((sum, b) => sum + b.data.priceToBook, 0) / banks.length;

  // 5. Fetch AI Analysis
  const aiAnalysis = await getAiAnalysis(jpmData.priceToBook, bacData.priceToBook, fredData.fedFunds, avgPb);

  const isLive = news !== mockNews && jpmData !== mockBankingData.JPM && fredData !== mockFredData;

  // Prepare Scatter Plot Data
  const scatterData = banks.map(b => ({
    ticker: b.ticker,
    pbRatio: b.data.priceToBook,
    divYield: b.data.dividendYield,
    peRatio: b.data.peRatio
  }));

  return (
    <main className="h-screen overflow-hidden bg-[#0f172a] text-slate-50 flex flex-col font-sans selection:bg-[#d4af37]/30">
      <header>
        <MarqueeNews news={news} />
        <div className="py-3 px-8 border-b border-white/5 bg-[#002147]/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                BIG-4 TERMINAL
              </h1>
              <p className="text-[#d4af37] text-sm font-medium tracking-wide mt-1">
                AI-Driven Analytics & Risk Oversight for Tier-1 US Banks
              </p>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-xs text-slate-400 font-mono">LIVE // {new Date().toISOString().split("T")[0]}</p>
              <div className="flex items-center justify-end space-x-2 mt-1">
                <div className={`w-2 h-2 rounded-full animate-pulse ${isLive ? "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" : "bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.5)]"}`} />
                <p className="text-sm font-bold text-slate-300">
                  REAL-TIME FEED: <span className={isLive ? "text-green-400" : "text-red-400"}>{isLive ? "ACTIVE" : "NOT ACTIVE"}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl mx-auto w-full p-4 flex flex-col gap-4 min-h-0 overflow-hidden">
        
        {/* Tier 1: Bank Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {banks.map((bank) => (
            <BankCard key={bank.ticker} ticker={bank.ticker} name={bank.name} data={bank.data} />
          ))}
        </section>

        {/* Tier 2: Deep Analytics & AI */}
        <section className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1 h-full min-h-0">
            <ValuationScatterPlot data={scatterData} />
          </div>
          <div className="lg:col-span-1 h-full min-h-0">
            <MacroTimeline data={fredData.yieldSpread} />
          </div>
          <div className="lg:col-span-1 h-full min-h-0">
            <AIBriefing analysis={aiAnalysis} />
          </div>
        </section>

      </div>
    </main>
  );
}
