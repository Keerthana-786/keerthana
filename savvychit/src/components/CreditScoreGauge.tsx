"use client";

import { motion, useSpring } from "framer-motion";

export default function CreditScoreGauge({ score }: { score: number }) {
  const min = 300;
  const max = 850;
  const clamped = Math.max(min, Math.min(max, score));
  const pct = (clamped - min) / (max - min);

  const progress = useSpring(pct, { stiffness: 120, damping: 20, mass: 0.4 });

  const angle = 240; // sweep degrees for semi-circle style
  const start = -angle / 2; // center

  return (
    <div className="flex items-center justify-center">
      <div className="relative w-56 h-28">
        <svg viewBox="0 0 100 50" className="w-full h-full">
          <defs>
            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path d="M5 50 A45 45 0 0 1 95 50" stroke="#0b1220" strokeWidth="10" fill="none" />
          <motion.path
            d="M5 50 A45 45 0 0 1 95 50"
            stroke="url(#g)"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            style={{ pathLength: progress }}
          />
        </svg>
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[20%] text-center"
          style={{}}
        >
          <div className="text-xs text-cyan-300/70">Credit Score</div>
          <div className="text-3xl font-semibold text-cyan-100">{clamped}</div>
        </motion.div>
      </div>
    </div>
  );
}
