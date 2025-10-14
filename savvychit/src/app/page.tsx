"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";

export default function Home() {
  return (
    <div className="grid gap-8">
      <section className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="title-glow text-4xl sm:text-5xl font-semibold tracking-tight"
        >
          SavvyChit
          <span className="text-cyan-400"> – Smart Peer‑to‑Peer Lending</span>
        </motion.h1>
        <p className="mt-4 text-cyan-200/80 max-w-2xl mx-auto">
          Mocked fintech demo built with Next.js, Tailwind, Framer Motion, and a local
          storage data layer. No real backend required.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/kyc" className="btn-neon px-5 py-3 rounded-md">
            Start KYC
          </Link>
          <Link
            href="/dashboard"
            className="px-5 py-3 rounded-md border border-cyan-400/30 text-cyan-100/90 hover:text-cyan-100"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <GlassCard>
          <h3 className="text-cyan-200 font-medium mb-2">Instant KYC</h3>
          <p className="text-cyan-100/70 text-sm">
            Verify identity with a minimal form and local validation.
          </p>
        </GlassCard>
        <GlassCard>
          <h3 className="text-cyan-200 font-medium mb-2">Create Loans</h3>
          <p className="text-cyan-100/70 text-sm">
            Mock loan creation with amount, interest and duration.
          </p>
        </GlassCard>
        <GlassCard>
          <h3 className="text-cyan-200 font-medium mb-2">Insightful Dashboard</h3>
          <p className="text-cyan-100/70 text-sm">
            Credit score, timeline, leaderboard and more widgets.
          </p>
        </GlassCard>
      </section>
    </div>
  );
}
