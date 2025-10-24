"use client";

import GlassCard from "@/components/GlassCard";
import CreditScoreGauge from "@/components/CreditScoreGauge";
import Timeline from "@/components/Timeline";
import { loadStore } from "@/lib/mockStore";
import { useEffect, useMemo, useState } from "react";

export default function DashboardPage() {
  const [ready, setReady] = useState(false);
  const data = useMemo(() => loadStore(), []);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <div className="grid gap-4 md:gap-6 md:grid-cols-3">
      <GlassCard className="md:col-span-1">
        <h3 className="text-cyan-200 font-medium mb-3">Credit Score</h3>
        <CreditScoreGauge score={data.creditScore} />
      </GlassCard>

      <GlassCard className="md:col-span-2">
        <h3 className="text-cyan-200 font-medium mb-3">Leaderboard</h3>
        <ul className="divide-y divide-cyan-400/10">
          {data.leaderboard.map((row, i) => (
            <li key={row.user} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <span className="text-cyan-300/70">#{i + 1}</span>
                <span className="text-cyan-100">{row.user}</span>
              </div>
              <span className="text-cyan-200">${row.amount.toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </GlassCard>

      <div className="md:col-span-2">
        <Timeline transactions={data.transactions} />
      </div>

      <GlassCard>
        <h3 className="text-cyan-200 font-medium mb-3">Borrower Behaviour</h3>
        <ul className="list-disc list-inside space-y-1 text-cyan-100/80 text-sm">
          <li>On-time repayment rate: 92%</li>
          <li>Average loan duration: 7.4 months</li>
          <li>Default rate (mock): 1.1%</li>
        </ul>
      </GlassCard>

      <GlassCard>
        <h3 className="text-cyan-200 font-medium mb-3">Currency Converter</h3>
        <ConverterWidget />
      </GlassCard>
    </div>
  );
}

function ConverterWidget() {
  const [usd, setUsd] = useState<number>(100);
  const [eurRate] = useState<number>(0.93); // mock
  const [inrRate] = useState<number>(83.2); // mock

  const eur = (usd * eurRate).toFixed(2);
  const inr = (usd * inrRate).toFixed(2);

  return (
    <div className="grid gap-3 text-sm">
      <label className="grid gap-2">
        <span className="text-cyan-300/80">USD</span>
        <input
          type="number"
          className="bg-black/30 border border-cyan-400/20 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
          value={usd}
          onChange={(e) => setUsd(parseFloat(e.target.value || "0"))}
        />
      </label>
      <div className="flex items-center justify-between">
        <span className="text-cyan-300/80">EUR</span>
        <span className="text-cyan-100 font-medium">{eur}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-cyan-300/80">INR</span>
        <span className="text-cyan-100 font-medium">{inr}</span>
      </div>
      <p className="text-cyan-300/60">Rates are mocked for demo.</p>
    </div>
  );
}
