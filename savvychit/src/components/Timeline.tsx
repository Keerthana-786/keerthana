import GlassCard from "./GlassCard";
import type { Transaction } from "@/lib/mockStore";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function Timeline({ transactions }: { transactions: Transaction[] }) {
  return (
    <GlassCard>
      <h3 className="mb-4 text-cyan-200 font-medium">Recent Activity</h3>
      <ol className="relative ms-3 border-s border-cyan-400/20">
        {transactions.map((t) => (
          <li key={t.id} className="mb-4 ms-4">
            <div className="absolute -left-[7px] mt-1 size-3 rounded-full bg-cyan-400/70" />
            <div className="flex items-center justify-between text-sm">
              <div className="text-cyan-100/90">
                <span className="font-medium capitalize">{t.type}</span>
                <span className="mx-1 text-cyan-300/50">·</span>
                <span className="text-cyan-300/80">{t.description}</span>
              </div>
              <div className="text-cyan-300/70">{formatDate(t.at)}</div>
            </div>
          </li>
        ))}
      </ol>
    </GlassCard>
  );
}
