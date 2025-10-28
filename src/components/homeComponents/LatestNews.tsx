'use client';

import React, { useEffect, useRef, useState } from 'react';

type LatestNewsProps = {
  items?: string[];
  speedMs?: number; // duration per item
};

export default function LatestNews({
  items = [
    'Regulatory update: New safety standards released',
    'Market report: Gas prices remain stable',
    'Announcement: Scheduled maintenance next week',
    'Insight: Digital transformation in gas distribution',
  ],
  speedMs = 2500,
}: LatestNewsProps) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
    }
    timerRef.current = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, speedMs);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [items.length, speedMs]);

  return (
    <div className="w-full px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-4 rounded-full px-4 sm:px-6 py-2 sm:py-3 backdrop-blur-xl backdrop-saturate-150 bg-white/20 dark:bg-gray-900/20 border border-white/20 dark:border-white/10 shadow-lg">
          <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wide bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 sm:w-4 sm:h-4">
              <path d="M12 2a6 6 0 00-6 6v2.268c0 .512-.195 1.006-.544 1.377L4.3 12.9A1 1 0 005 14h14a1 1 0 00.7-1.7l-1.156-1.255A2 2 0 0118 10.268V8a6 6 0 00-6-6zm0 20a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            Latest News
          </span>

          <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-emerald-500/80"></span>

          <div className="relative h-6 sm:h-7 md:h-8 overflow-hidden flex-1">
            <div
              key={index}
              className="absolute inset-0 flex items-center text-xs sm:text-sm md:text-base text-gray-800 dark:text-gray-100 slide-up"
            >
              <span className="block truncate">
                {items[index]}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes slideUp {
          0% { transform: translateY(100%); opacity: 0; }
          100% { transform: translateY(0%); opacity: 1; }
        }
        .slide-up { animation: slideUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>
    </div>
  );
}


