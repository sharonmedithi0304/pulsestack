"use client";

import { useMemo, useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { SourceFilter } from "@/components/SourceFilter";
import { ResultCard } from "@/components/ResultCard";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/StatusStates";
import { CompareView } from "@/components/CompareView";
import { useWatchlist } from "@/hooks/useWatchlist";
import { downloadSnapshot } from "@/lib/snapshot";
import { SearchResult, SourceId } from "@/lib/types";

type Mode = "search" | "compare";

export default function Home() {
  const [mode, setMode] = useState<Mode>("search");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [compareResult, setCompareResult] = useState<{ left: SearchResult; right: SearchResult } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeSources, setActiveSources] = useState<Set<SourceId>>(
    new Set(["github", "hackernews", "reddit", "stackoverflow"])
  );
  const [compareA, setCompareA] = useState("");
  const [compareB, setCompareB] = useState("");
  const { watched, toggle } = useWatchlist();

  async function runSearch(query: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      const data: SearchResult = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function runCompare() {
    if (!compareA.trim() || !compareB.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/compare?a=${encodeURIComponent(compareA)}&b=${encodeURIComponent(compareB)}`);
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      setCompareResult(await res.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const filteredSignals = useMemo(() => {
    if (!result) return [];
    return result.signals.filter((s) => s.clusteredSources.some((src) => activeSources.has(src)));
  }, [result, activeSources]);

  return (
    <main className="radar-grid min-h-screen">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <header className="mb-10">
          <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-signal-cyan animate-blip" />
            Live dev-trend radar
          </div>
          <h1 className="font-display text-4xl font-semibold tracking-tight">PulseStack</h1>
          <p className="mt-2 max-w-lg text-sm text-ash-500">
            Search any language, library, or tool. We scan GitHub, Hacker News, Reddit, and
            Stack Overflow in parallel, then score everything with a transparent Pulse Score —
            no black box, hover any score to see why.
          </p>

          <div className="mt-6 flex gap-1 rounded-lg border border-ink-600 bg-ink-800/50 p-1 w-fit">
            {(["search", "compare"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  mode === m ? "bg-signal-amber text-ink-950" : "text-ash-500 hover:text-ash-300"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </header>

        {mode === "search" && (
          <>
            <SearchBar onSearch={runSearch} loading={loading} />

            {result && !loading && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <SourceFilter active={activeSources} onChange={setActiveSources} />
                <button
                  onClick={() => downloadSnapshot(result)}
                  className="rounded-md border border-ink-600 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ash-500 hover:border-signal-cyan/50 hover:text-signal-cyan"
                >
                  ↓ Export snapshot
                </button>
              </div>
            )}

            {result && !loading && (
              <div className="mt-4 flex items-baseline gap-2 font-mono text-sm text-ash-500">
                <span>Topic Pulse</span>
                <span className="text-2xl font-bold text-signal-amber">{result.totalPulse}</span>
                <span>/100</span>
                <span className="ml-2 text-ash-700">· {filteredSignals.length} signals</span>
              </div>
            )}

            <div className="mt-6 space-y-3">
              {loading && <LoadingSkeleton />}
              {!loading && error && <ErrorState message={error} />}
              {!loading && !error && !result && <EmptyState />}
              {!loading &&
                !error &&
                filteredSignals.map((s) => (
                  <ResultCard key={s.id} signal={s} watched={watched.has(s.id)} onToggleWatch={toggle} />
                ))}
            </div>
          </>
        )}

        {mode === "compare" && (
          <>
            <div className="flex gap-3">
              <input
                value={compareA}
                onChange={(e) => setCompareA(e.target.value)}
                placeholder="e.g. Bun"
                className="flex-1 rounded-lg border border-ink-600 bg-ink-800/80 px-4 py-3 font-display focus:border-signal-amber/60 focus:outline-none"
              />
              <span className="flex items-center font-mono text-ash-500">vs</span>
              <input
                value={compareB}
                onChange={(e) => setCompareB(e.target.value)}
                placeholder="e.g. Deno"
                className="flex-1 rounded-lg border border-ink-600 bg-ink-800/80 px-4 py-3 font-display focus:border-signal-cyan/60 focus:outline-none"
              />
              <button
                onClick={runCompare}
                disabled={loading || !compareA.trim() || !compareB.trim()}
                className="rounded-lg bg-signal-amber px-5 font-display text-sm font-semibold text-ink-950 disabled:opacity-30"
              >
                {loading ? "…" : "Compare"}
              </button>
            </div>

            <div className="mt-6">
              {loading && <LoadingSkeleton />}
              {!loading && error && <ErrorState message={error} />}
              {!loading && !error && !compareResult && <EmptyState />}
              {!loading && !error && compareResult && (
                <CompareView left={compareResult.left} right={compareResult.right} />
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
