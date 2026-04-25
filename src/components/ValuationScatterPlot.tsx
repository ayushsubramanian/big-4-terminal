"use client";

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, ZAxis } from "recharts";

interface ValuationDataPoint {
  ticker: string;
  pbRatio: number;
  divYield: number;
  peRatio: number; // Used for bubble size
}

interface ValuationScatterPlotProps {
  data: ValuationDataPoint[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900 p-3 rounded shadow-lg text-sm border border-slate-700">
        <p className="font-bold text-[#d4af37] mb-1">{data.ticker}</p>
        <p className="text-slate-300">P/B Ratio: <span className="font-semibold text-white">{data.pbRatio}</span></p>
        <p className="text-slate-300">Div Yield: <span className="font-semibold text-white">{data.divYield}%</span></p>
        <p className="text-slate-300">P/E Ratio: <span className="font-semibold text-white">{data.peRatio}</span></p>
      </div>
    );
  }
  return null;
};

export function ValuationScatterPlot({ data }: ValuationScatterPlotProps) {
  return (
    <div className="glass p-6 rounded-2xl flex flex-col h-full w-full relative">
      <div className="mb-4 flex justify-between items-start z-50 relative">
        <div className="group relative cursor-help w-max">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-bold text-white tracking-wide">Valuation Matrix</h2>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 group-hover:text-[#d4af37] transition-colors"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
          </div>
          <p className="text-xs text-slate-400">P/B vs Dividend Yield</p>
          
          <div className="absolute top-full left-0 mt-2 w-80 bg-slate-900 border border-[#d4af37]/40 rounded-lg p-4 text-xs text-slate-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] shadow-2xl pointer-events-none text-left">
            <strong className="text-[#d4af37] block mb-2 text-sm">What it shows</strong>
            <p className="mb-3">Maps Price-to-Book (P/B) ratio against Dividend Yield. Bubble sizes represent the P/E ratio.</p>
            <strong className="text-white block mb-1">How to read it</strong>
            <p className="mb-2"><span className="text-green-400 font-semibold">Value Plays:</span> Bottom-right banks offer high yield with low valuation risk.</p>
            <p className="mb-2"><span className="text-yellow-400 font-semibold">Growth/Premium:</span> Top-right banks are priced at a premium but yield well.</p>
            <p><span className="text-red-400 font-semibold">Value Traps:</span> Bottom-left banks are cheap but yield less.</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 40, right: 40, bottom: 45, left: 45 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              type="number" 
              dataKey="pbRatio" 
              name="P/B Ratio" 
              stroke="#64748b" 
              domain={[0.5, 2.5]}
              ticks={[0.5, 1.0, 1.5, 2.0, 2.5]}
              tickFormatter={(val) => val.toFixed(2)}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickMargin={8}
              label={{ value: "Price to Book (P/B)", position: "bottom", fill: "#64748b", fontSize: 12, dy: 5 }}
            />
            <YAxis 
              type="number" 
              dataKey="divYield" 
              name="Div Yield" 
              stroke="#64748b"
              domain={[1.5, 4.0]}
              ticks={[1.5, 2.0, 2.5, 3.0, 3.5, 4.0]}
              tickFormatter={(val) => val.toFixed(2) + '%'}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickMargin={8}
              label={{ value: "Div Yield (%)", angle: -90, position: "insideLeft", fill: "#64748b", fontSize: 12, style: { textAnchor: 'middle' }, dx: -15 }}
            />
            <ZAxis type="number" dataKey="peRatio" range={[50, 250]} name="P/E" />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: 'rgba(255,255,255,0.2)' }} />
            
            <Scatter name="Banks" data={data} fill="#d4af37" fillOpacity={0.4} stroke="#d4af37" strokeWidth={2}>
              <LabelList dataKey="ticker" position="top" fill="#ffffff" fontSize={12} fontWeight={600} dy={-15} />
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
