"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useMemo } from "react";
import { useLang } from "@/context/LanguageContext";

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function buildGrid(weeks = 52, days = 7) {
  const rand = seededRandom(42);
  const grid: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col: number[] = [];
    for (let d = 0; d < days; d++) {
      const r = rand();
      col.push(r < 0.35 ? 0 : r < 0.55 ? 1 : r < 0.72 ? 2 : r < 0.87 ? 3 : 4);
    }
    grid.push(col);
  }
  return grid;
}

const LEVELS = [
  "bg-[#1e1e2e]",
  "bg-indigo-900/60",
  "bg-indigo-700/70",
  "bg-indigo-500/80",
  "bg-indigo-400",
];

export default function ContributionGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const grid = useMemo(() => buildGrid(), []);
  const { tr } = useLang();
  const c = tr.contribution;

  return (
    <section className="py-16 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="glass-card-bright rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-[#f0f0f8] font-semibold">{c.title}</h3>
                <p className="text-[#4a4a6a] text-xs font-mono mt-0.5">{c.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#4a4a6a] font-mono">{c.less}</span>
                {LEVELS.map((cls, i) => (
                  <div key={i} className={`w-3 h-3 rounded-sm ${cls}`} />
                ))}
                <span className="text-xs text-[#4a4a6a] font-mono">{c.more}</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <div className="flex gap-0.5 min-w-max">
                {grid.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-0.5">
                    {week.map((level, di) => (
                      <motion.div
                        key={di}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.2, delay: (wi * 7 + di) * 0.002 }}
                        className={`w-3 h-3 rounded-sm ${LEVELS[level]} hover:ring-1 hover:ring-indigo-400/50 cursor-default transition-all`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
