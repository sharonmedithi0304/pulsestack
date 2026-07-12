"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { SearchResult } from "@/lib/types";

export function CompareView({ left, right }: { left: SearchResult; right: SearchResult }) {
  const bySource = ["github", "hackernews", "reddit", "stackoverflow"] as const;

  const chartData = bySource.map((src) => ({
    source: src,
    [left.query]: left.sourceBreakdown.find((b) => b.source === src)?.count ?? 0,
    [right.query]: right.sourceBreakdown.find((b) => b.source === src)?.count ?? 0,
  }));

  const winner = left.totalPulse === right.totalPulse ? null : left.totalPulse > right.totalPulse ? left : right;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        {[left, right].map((r) => (
          <div
            key={r.query}
            className={`rounded-xl border p-5 ${
              winner?.query === r.query ? "border-signal-amber/50 bg-signal-amber/5" : "border-ink-600 bg-ink-800/40"
            }`}
          >
            <div className="font-mono text-xs uppercase tracking-wider text-ash-500">Topic Pulse</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-bold text-signal-amber">{r.totalPulse}</span>
              <span className="text-ash-500">/100</span>
              {winner?.query === r.query && (
                <span className="ml-auto rounded-full bg-signal-amber/20 px-2 py-0.5 text-[10px] font-mono text-signal-amber">
                  LEADING
                </span>
              )}
            </div>
            <div className="mt-2 font-display text-lg">{r.query}</div>
            <div className="mt-1 text-xs text-ash-500 font-mono">{r.signals.length} signals found</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-ink-600 bg-ink-800/40 p-5">
        <div className="mb-4 font-mono text-xs uppercase tracking-wider text-ash-500">
          Mentions by source
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1B2540" vertical={false} />
            <XAxis dataKey="source" stroke="#7C8AA5" fontSize={11} fontFamily="var(--font-jbmono)" />
            <YAxis stroke="#7C8AA5" fontSize={11} fontFamily="var(--font-jbmono)" />
            <Tooltip
              contentStyle={{ background: "#131B2E", border: "1px solid #293656", borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: "#E6EDF5" }}
            />
            <Bar dataKey={left.query} fill="#FFB454" radius={[4, 4, 0, 0]} />
            <Bar dataKey={right.query} fill="#5EEAD4" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
