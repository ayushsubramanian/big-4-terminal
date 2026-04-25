# BIG-4 TERMINAL

A high-fidelity, real-time Banking Sector Analytics Dashboard built specifically for chief risk officers, financial executives, and institutional analysis of the "Big Four" US banks.

## Architecture & Technology Stack

- **Framework**: Next.js 15 (App Router with Server Components)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, utilizing specialized institutional glassmorphism aesthetics.
- **Components & Icons**: Recharts for live-data SVG visualizations, `lucide-react` for dynamic SVG iconography.
- **Animations**: Native JavaScript `requestAnimationFrame` for a highly performant, scroll-hijack-free marquee engine.
- **Data Pipeline**: Server-side fetching pipelines connected to Finnhub, NewsAPI, FRED, and OpenAI, including multi-query data deduplication.

## Dashboard Components & Visualizations

- **Live News Marquee**: A dynamically scrolling, pause-on-hover banner displaying deduplicated, breaking institutional headlines across the "Big Four" and Federal Reserve.
- **Tier-1 Bank Modules**: Live data tiles tracking JPMorgan Chase, Bank of America, Citigroup, and Wells Fargo. Displays real-time equity pricing, fundamental metrics, and a 7-day trailing sparkline to visualize recent pricing action.
- **Valuation Matrix (Scatter Plot)**
  - *What it shows*: Maps Price-to-Book (P/B) ratio (x-axis) against Dividend Yield (y-axis). Bubble size represents P/E Ratio magnitude.
  - *How to read it*: Quickly isolates "Value Plays" (high yield, low valuation risk bottom-right) from "Premium Growth" (top-right) and "Value Traps" (cheap but yielding less).
- **Macro Context: Yield Curve (Line Chart)**
  - *What it shows*: Tracks the T10Y2Y Treasury Yield Spread continuously over the last 30 days.
  - *How to read it*: A positive value signals normal lending environments. A dip below the 0% yellow threshold indicates an "inverted" yield curve warning, acting as a leading indicator for recessions and compressed banking Net Interest Margins (NIM).
- **Strategic Risk Intel (AI Module)**
  - *What it shows*: GPT-4o acts as a synthetic Chief Risk Officer, digesting the live macro environment variables to output a 3-point bulleted risk briefing, an overarching "Sector Vibe", and the proprietary $B_r$ Metric score.

## API Integration & Logic

This dashboard focuses heavily on the valuation matrix of the "Big Four" US Banks (JPMorgan Chase, Bank of America, Citigroup, Wells Fargo) relative to the macroeconomic yield environment.

### 1. Finnhub (Live Banking Equity Data)
Fetches real-time price quotes, historical candle charts for sparkline rendering, and deep valuation metrics (Price to Book, Dividend Yield, P/E Ratio).

### 2. FRED (Federal Reserve Economic Data)
Pulls the current Fed Funds Rate and the 30-day trailing timeline of the T10Y2Y Spread (the 10-Year minus 2-Year Treasury spread). Plotted dynamically, an inverted yield curve (negative spread dipping below the 0% yellow threshold) flashes macro recessionary warnings that compress core banking Net Interest Margins (NIM).

### 3. NewsAPI (Targeted Institutional Intelligence)
Utilizes a multi-threaded request pool sending explicitly crafted queries for each of the Big 4 banks and the Federal Reserve, aggressively excluding cryptocurrency and irrelevant clickbait. A dual-pass deduplication algorithm guarantees unique, highly relevant headline variety for the marquee and scrolling news tiles.

### 4. OpenAI (Strategic Risk Intel)
GPT-4o acts as a synthetic "Chief Risk Officer". It analyzes the active valuation delta between top tier banks against the macroeconomic Fed Funds rate to generate a terse, 3-point Sector Stability Briefing outlining systemic vulnerabilities or growth trajectories.

---

### The Banking Resilience Metric ($B_r$)

The system calculates a custom heuristic Banking Resilience Metric using the following logic formula:
$$B_r = \left( \frac{\overline{P/B}_{Big4}}{\text{FedFunds}} \right) \times \text{Sentiment}_{avg}$$

This metric evaluates if current banking valuations are justified given the risk-free rate alternative. 
- **>0.8 (Green):** High Conviction. Valuations are supported by the yielding landscape.
- **0.5 - 0.8 (Yellow):** Balanced Risk.
- **<0.5 (Red):** Systemic Vulnerability. Valuations are detached from monetary policy reality.

## IT Risk Management & System Resilience

Given standard constraints on public API tiers, this application implements rigorous IT Risk Management strategies:

- **Mock Data Fallbacks (Graceful Degradation)**: If an upstream data provider hits a rate limit or blocks the IP, the Next.js service module automatically injects localized, historically-representative mock data. This guarantees that the dashboard never crashes. The dashboard actively validates live API integrity and explicitly triggers a red `REAL-TIME DATA FEED: NOT ACTIVE` badge if it resorts to mock data.
- **Edge Caching**: Next.js Data Cache (`revalidate: 3600`) minimizes redundant outbound requests for relatively stable data (like daily historical prices and news), protecting against Distributed Denial of Service (DDoS) self-infliction on your paid API endpoints.
- **Zero-Trust Architecture**: No API keys are ever shipped to the browser. All interactions happen strictly within edge/server components.

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Configure your local environment file: Create a `.env.local` file in the root directory.
   ```env
   FINNHUB_API_KEY=your_key
   NEWS_API_KEY=your_key
   FRED_API_KEY=your_key
   OPENAI_API_KEY=your_key
   ```
   *(Note: If you leave these blank, the app will gracefully boot using the built-in mock data).*
4. Run the development server: `npm run dev`
