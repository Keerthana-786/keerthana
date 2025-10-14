"use client";

import { useState } from "react";
import GlassCard from "@/components/GlassCard";
import { createLoan } from "@/lib/mockStore";

export default function LendPage() {
  const [amount, setAmount] = useState<number>(100);
  const [interest, setInterest] = useState<number>(10);
  const [duration, setDuration] = useState<number>(6);
  const [success, setSuccess] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const loan = createLoan(amount, interest, duration);
    setSuccess(`Loan Created Successfully (#${loan.id.slice(0, 6)})`);
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold title-glow mb-4">Create a Loan</h1>
      <GlassCard>
        {success ? (
          <div className="text-center">
            <div className="text-3xl">🎉</div>
            <p className="mt-2 text-cyan-200">{success}</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm text-cyan-300/80">Amount (USD)</span>
              <input
                type="number"
                min={10}
                step={10}
                className="bg-black/30 border border-cyan-400/20 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value))}
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-cyan-300/80">Interest (% APR)</span>
              <input
                type="number"
                min={1}
                step={0.5}
                className="bg-black/30 border border-cyan-400/20 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                value={interest}
                onChange={(e) => setInterest(parseFloat(e.target.value))}
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-cyan-300/80">Duration (months)</span>
              <input
                type="number"
                min={1}
                step={1}
                className="bg-black/30 border border-cyan-400/20 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value))}
                required
              />
            </label>
            <button type="submit" className="btn-neon px-4 py-2 rounded-md">
              Create Loan
            </button>
          </form>
        )}
      </GlassCard>
    </div>
  );
}
