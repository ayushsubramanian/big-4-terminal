"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

interface MacroTimelineProps {
  data: Array<{ date: string; value: number }>;
}

const CustomMacroTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const isNegative = payload[0].value < 0;
    return (
      <div className="bg-slate-900 p-3 rounded shadow-lg text-sm border border-slate-700">
        <p className="font-semibold text-slate-300 mb-1">{label}</p>
        <p className="text-sm">
          Yield Spread: <span className={`font-bold ${isNegative ? 'text-red-400' : 'text-green-400'}`}>{payload[0].value.toFixed(2)}%</span>
        </p>
        {isNegative && <p className="text-[10px] text-red-300/80 mt-1 uppercase tracking-wider">Inversion Warning</p>}
      </div>
    );
  }
  return null;
};

export function MacroTimeline({ data }: MacroTimelineProps) {
  const minVal = Math.min(...data.map(d => d.value));
  const maxVal = Math.max(...data.map(d => d.value));

  return (
    <div className="glass p-6 rounded-2xl flex flex-col h-full w-full relative">
      <div className="mb-4 flex justify-between items-start">
        <div className="group relative cursor-help w-max">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-bold text-white tracking-wide">Macro Context: Yield Curve</h2>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 group-hover:text-[#d4af37] transition-colors"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
          </div>
          <p className="text-xs text-slate-400">T10Y2Y Spread (30 Days)</p>
          
          <div className="absolute top-full left-0 mt-2 w-80 bg-slate-900 border border-[#d4af37]/40 rounded-lg p-4 text-xs text-slate-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] shadow-2xl pointer-events-none text-left">
            <strong className="text-[#d4af37] block mb-2 text-sm">What it shows</strong>
            <p className="mb-3">The 10-Year minus 2-Year Treasury yield spread over the last 30 days.</p>
            <strong className="text-white block mb-1">How to read it</strong>
            <p>A positive value signals a normal functioning economy. A negative value (falling below the yellow line at 0%) means the curve is inverted—flashing a classic macroeconomic warning that short-term risk outweighs long-term growth (historically preceding recessions).</p>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey="date" 
              tickFormatter={(v) => v.split("-").slice(1).join("/")} 
              stroke="#64748b" 
              tick={{ fill: '#64748b', fontSize: 11 }}
              tickMargin={10}
              minTickGap={20}
            />
            <YAxis 
              domain={[Math.floor(minVal * 10) / 10, Math.ceil(maxVal * 10) / 10]} 
              stroke="#64748b" 
              tick={{ fill: '#64748b', fontSize: 11 }} 
              label={{ value: 'Spread (%)', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 12, style: { textAnchor: 'middle' } }}
            />
            <Tooltip content={<CustomMacroTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
            
            <ReferenceLine y={0} stroke="#d4af37" strokeDasharray="3 3" strokeOpacity={0.5} />
            
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#38bdf8" 
              strokeWidth={3} 
              dot={{ r: 0 }}
              activeDot={{ r: 6, fill: '#38bdf8', stroke: '#0f172a', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
