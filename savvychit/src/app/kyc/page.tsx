"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import { addKyc, loadStore } from "@/lib/mockStore";

export default function KycPage() {
  const existing = typeof window !== "undefined" ? loadStore().kyc : undefined;
  const [name, setName] = useState(existing?.name ?? "");
  const [govId, setGovId] = useState(existing?.govId ?? "");
  const [verified, setVerified] = useState<boolean>(!!existing);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !govId) return;
    addKyc(name.trim(), govId.trim());
    setVerified(true);
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold title-glow mb-4">KYC Verification</h1>
      <GlassCard>
        {verified ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="text-3xl">✅</div>
            <p className="mt-2 text-cyan-200">KYC Verified</p>
            <p className="text-cyan-300/70 text-sm mt-1">Welcome, {name}.</p>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm text-cyan-300/80">Full Name</span>
              <input
                className="bg-black/30 border border-cyan-400/20 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-cyan-300/80">Government ID</span>
              <input
                className="bg-black/30 border border-cyan-400/20 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                value={govId}
                onChange={(e) => setGovId(e.target.value)}
                placeholder="ABCD1234"
                required
              />
            </label>
            <button type="submit" className="btn-neon px-4 py-2 rounded-md">
              Verify KYC
            </button>
          </form>
        )}
      </GlassCard>
    </div>
  );
}
