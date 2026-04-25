"use client";

import { NewsItem } from "@/services/newsApi";
import { useEffect, useRef, useState } from "react";

interface MarqueeNewsProps {
  news: NewsItem[];
}

export function MarqueeNews({ news }: MarqueeNewsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();
    
    const animate = (time: number) => {
      // Create a smooth frame-independent scroll
      const delta = time - lastTime;
      lastTime = time;

      if (containerRef.current && !isHovered) {
        // Normal pacing
        containerRef.current.scrollLeft += delta * 0.09;
        
        // Loop back to start when reaching halfway
        if (containerRef.current.scrollLeft >= containerRef.current.scrollWidth / 2) {
          containerRef.current.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  if (!news || news.length === 0) return null;

  // Duplicate items to ensure seamless loop
  const duplicatedNews = [...news, ...news];

  return (
    <div className="w-full bg-slate-950 border-b border-white/10 text-white overflow-hidden py-2 flex items-center relative z-50 shadow-md h-10">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />
      
      <div 
        ref={containerRef}
        className="flex-1 overflow-x-auto overflow-y-hidden whitespace-nowrap h-full flex items-center w-full [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        <div className="flex items-center">
          {duplicatedNews.map((item, index) => (
            <div key={index} className="flex items-center mx-4 group shrink-0">
              <span className="text-[10px] uppercase font-bold text-[#d4af37] mr-3 tracking-wider bg-[#d4af37]/10 px-2 py-0.5 rounded-sm">
                RECENT NEWS
              </span>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                {item.title}
              </a>
              <span className="mx-6 text-slate-700">|</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
