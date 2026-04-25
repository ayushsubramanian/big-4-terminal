"use client";

import { AiAnalysis } from "@/services/openai";
import { Activity, Info, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect, UIEvent } from "react";

interface AIBriefingProps {
  analysis: AiAnalysis;
}

export function AIBriefing({ analysis }: AIBriefingProps) {
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [canScroll, setCanScroll] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkScroll = () => {
      if (scrollRef.current) {
        const { scrollHeight, clientHeight, scrollTop } = scrollRef.current;
        setCanScroll(scrollHeight > clientHeight);
        setIsAtBottom(scrollHeight - scrollTop - clientHeight < 5);
      }
    };
    // Check initially and whenever window resizes or data changes
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [analysis]);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop - clientHeight < 5) {
      setIsAtBottom(true);
    } else {
      setIsAtBottom(false);
    }
  };

  let iconColor = "text-[#d4af37]";
  if (analysis.brMetric > 0.8) iconColor = "text-green-400";
  else if (analysis.brMetric >= 0.5) iconColor = "text-yellow-400";
  else iconColor = "text-red-400";

  return (
    <div className="glass p-6 rounded-2xl flex flex-col h-full relative border-t-2 border-t-[#d4af37]">
      <div className="flex justify-between items-center mb-4 relative z-20">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">Strategic Risk Intel</h2>
          <p className="text-xs text-slate-400 mb-2">Sector Stability Briefing</p>
          <span className="inline-block bg-[#d4af37]/20 text-[#d4af37] text-[10px] uppercase font-bold px-2 py-0.5 rounded animate-pulse whitespace-nowrap border border-[#d4af37]/20">
            AI Generated
          </span>
        </div>
        
        <div className="text-right mt-1">
          <div className="flex flex-col items-end group relative cursor-help">
            <div className="flex items-center space-x-1 mb-1 text-slate-400">
              <span className="uppercase text-[10px] tracking-wider">B<sub>r</sub> Metric</span>
              <Info className="w-3 h-3 group-hover:text-[#d4af37] transition-colors" />
            </div>
            <div className="flex items-center space-x-2 bg-[#d4af37]/10 border border-[#d4af37]/30 px-3 py-1 rounded-lg">
              <Activity className={`w-4 h-4 ${iconColor}`} />
              <span className="text-lg font-bold text-white tracking-widest">{analysis.brMetric.toFixed(3)}</span>
            </div>
            
            {/* Hover Tooltip */}
            <div className="absolute top-10 right-0 mt-3 w-96 bg-slate-900 border border-[#d4af37]/40 rounded-lg p-4 text-xs text-slate-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] shadow-2xl pointer-events-none text-left">
              <strong className="text-[#d4af37] block mb-2 text-sm">Banking Resilience (B<sub>r</sub>)</strong>
              <p className="mb-3 text-slate-200">A top-down heuristic for the Chief Risk Officer evaluating if current internal valuations across Tier-1 banks are justified given the macroeconomic risk-free rate.</p>
              <div className="bg-black/50 p-3 rounded border border-white/5 space-y-2">
                <div className="grid grid-cols-[60px_1fr] gap-2 items-start">
                  <span className="text-green-400 font-mono">&gt;0.8</span>
                  <p><strong className="text-white">High Conviction</strong> <span className="text-slate-400 block mt-0.5">(Valuations supported by yielding landscape)</span></p>
                </div>
                <div className="grid grid-cols-[60px_1fr] gap-2 items-start">
                  <span className="text-yellow-400 font-mono">0.5-0.8</span>
                  <p><strong className="text-white">Balanced Risk</strong></p>
                </div>
                <div className="grid grid-cols-[60px_1fr] gap-2 items-start">
                  <span className="text-red-400 font-mono">&lt;0.5</span>
                  <p><strong className="text-white">Systemic Vulnerability</strong> <span className="text-slate-400 block mt-0.5">(Valuations detached from monetary policy)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="space-y-4 relative z-10 flex-1 overflow-y-auto pr-4 pb-16 scrollbar-hide"
      >
        {analysis.briefing.map((point, i) => (
          <div key={i} className="flex space-x-3 items-start group">
            <div className="flex-shrink-0 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37] group-hover:scale-150 transition-transform" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed group-hover:text-white transition-colors duration-200">
              {point}
            </p>
          </div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 animate-bounce z-20 text-[#d4af37]/70 pointer-events-none transition-opacity duration-300 ${!canScroll || isAtBottom ? 'opacity-0' : 'opacity-100'}`}>
        <ChevronDown className="w-5 h-5" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0f172a] to-transparent pointer-events-none z-10 rounded-b-2xl" />
    </div>
  );
}
