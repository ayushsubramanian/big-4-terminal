"use client";

import { BankingMetrics } from "@/services/finnhub";
import { AreaChart, Area, ResponsiveContainer, YAxis } from "recharts";
import { TrendingUp, TrendingDown, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface BankCardProps {
  ticker: string;
  name: string;
  data: BankingMetrics;
}

export function BankCard({ ticker, name, data }: BankCardProps) {
  const isPositive = data.change >= 0;
  
  const minClose = Math.min(...data.history.map(d => d.close));
  const maxClose = Math.max(...data.history.map(d => d.close));
  const pbRatioClass = data.priceToBook > 1.5 ? "text-red-400" : (data.priceToBook < 1.0 ? "text-green-400" : "text-yellow-400");

  return (
    <div className="glass-navy p-4 rounded-xl text-white transition-all duration-300 hover:shadow-lg hover:shadow-black/50 hover:-translate-y-1 group relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-slate-500/10 rounded-full blur-2xl group-hover:bg-[#d4af37]/10 transition-colors" />

      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-slate-400" />
            <h3 className="text-xl font-bold tracking-tight">{ticker}</h3>
          </div>
          <p className="text-xs text-slate-400 font-medium mt-0.5">{name}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-light">${data.price.toFixed(2)}</div>
          <div className={cn("text-xs font-semibold flex items-center justify-end mt-1", isPositive ? "text-green-400" : "text-red-400")}>
            {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {isPositive ? "+" : ""}{data.change.toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="h-12 w-full my-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.history}>
            <defs>
              <linearGradient id={`gradient-${ticker}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isPositive ? "#4ade80" : "#f87171"} stopOpacity={0.3} />
                <stop offset="100%" stopColor={isPositive ? "#4ade80" : "#f87171"} stopOpacity={0} />
              </linearGradient>
            </defs>
            <YAxis domain={[minClose * 0.98, maxClose * 1.02]} hide />
            <Area 
              type="monotone" 
              dataKey="close" 
              stroke={isPositive ? "#4ade80" : "#f87171"} 
              strokeWidth={2}
              fillOpacity={1} 
              fill={`url(#gradient-${ticker})`} 
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-white/10">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-slate-400">P/B Ratio</span>
          <span className={cn("text-sm font-semibold", pbRatioClass)}>{data.priceToBook.toFixed(2)}</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-[10px] uppercase tracking-wider text-slate-400">Div Yield</span>
          <span className="text-sm font-semibold">{data.dividendYield.toFixed(2)}%</span>
        </div>
      </div>
    </div>
  );
}
