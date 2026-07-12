"use client";

import { useState } from "react";
import { ScoredSignal } from "@/lib/types";
import { PulseWave } from "./PulseWave";
import { SourceBadge } from "./SourceBadge";

function timeAgo(iso: string): string {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24));
  if (days <= 0) return "today";
  if (days === 1) return "1d ago";
  if (days < 30) return `${days}d ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

function scoreColor(score: number): string {
  if (score >= 70) return "#FFB454";
  if (score >= 40) return "#5EEAD4";
  return "#7C8AA5";
}

export function ResultCard({ signal, watched, onToggleWatch }: {
  signal: ScoredSignal;
  watched: boolean;
  onToggleWatch: (id: string) => void;
}) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const color = scoreColor(signal.pulseScore);

  return (
    <div className="group relative rounded-lg border border-ink-600 bg-ink-800/60 p-4 transition-colors hover:border-ash-500/50">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <SourceBadge source={signal.source} />
            {signal.clusterSize > 1 && (
              <span className="rounded-full border border-signal-cyan/30 bg-signal-cyan/10 px-2 py-0.5 text-[10px] font-mono text-signal-cyan">
                also on {signal.clusteredSources.length} sources
              </span>
            )}
            <span className="text-[11px] text-ash-500 font-mono">{timeAgo(signal.createdAt)}</span>
          </div>
          <a
            href={signal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-[15px] font-medium leading-snug text-ash-100 hover:text-signal-amber transition-colors"
          >
            {signal.title}
          </a>
          {signal.excerpt && (
            <p className="mt-1.5 text-sm text-ash-500 line-clamp-2">{signal.excerpt}</p>
          )}
          <div className="mt-2 flex items-center gap-3 text-xs text-ash-500 font-mono">
            {signal.author && <span>@{signal.author}</span>}
            <span>{signal.engagement.toLocaleString()} engagement</span>
            {signal.secondaryEngagement !== undefined && (
              <span>{signal.secondaryEngagement.toLocaleString()} discussion</span>
            )}
          </div>
        </div>

        <div className="flex flex-shrink-0 flex-col items-end gap-1.5">
          <button
            onClick={() => onToggleWatch(signal.id)}
            aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
            className={`text-lg leading-none transition-colors ${watched ? "text-signal-amber" : "text-ash-700 hover:text-ash-500"}`}
          >
            {watched ? "★" : "☆"}
          </button>
          <button
            onClick={() => setShowBreakdown((v) => !v)}
            className="font-mono text-2xl font-bold tabular-nums"
            style={{ color }}
            aria-expanded={showBreakdown}
          >
            {signal.pulseScore}
          </button>
          <PulseWave score={signal.pulseScore} color={color} />
        </div>
      </div>

      {showBreakdown && (
        <div className="mt-3 grid grid-cols-3 gap-3 rounded-md border border-ink-600 bg-ink-900/60 p-3 text-xs font-mono text-ash-300">
          <div>
            <div className="text-ash-500">Freshness ×</div>
            <div className="text-signal-cyan">{signal.freshnessMultiplier.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-ash-500">Sources</div>
            <div className="text-signal-cyan">{signal.clusteredSources.join(", ")}</div>
          </div>
          <div>
            <div className="text-ash-500">Pulse Score</div>
            <div className="text-signal-amber">{signal.pulseScore} / 100</div>
          </div>
        </div>
      )}
    </div>
  );
}
