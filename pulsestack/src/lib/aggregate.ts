import { fetchGitHub } from "./sources/github";
import { fetchHackerNews } from "./sources/hackernews";
import { fetchReddit } from "./sources/reddit";
import { fetchStackOverflow } from "./sources/stackoverflow";
import { scoreSignal, computeTotalPulse } from "./scoring";
import { clusterSignals } from "./cluster";
import { RawSignal, SearchResult, SourceBreakdown, SourceId } from "./types";

const SOURCES: { id: SourceId; fn: (q: string) => Promise<RawSignal[]> }[] = [
  { id: "github", fn: fetchGitHub },
  { id: "hackernews", fn: fetchHackerNews },
  { id: "reddit", fn: fetchReddit },
  { id: "stackoverflow", fn: fetchStackOverflow },
];

export async function runSearch(query: string): Promise<SearchResult> {
  const results = await Promise.allSettled(SOURCES.map((s) => s.fn(query)));

  const rawSignals: RawSignal[] = [];
  const sourceBreakdown: SourceBreakdown[] = [];

  results.forEach((result, i) => {
    const id = SOURCES[i].id;
    if (result.status === "fulfilled") {
      rawSignals.push(...result.value);
      const scores = result.value.map((r) => r.engagement);
      sourceBreakdown.push({
        source: id,
        count: result.value.length,
        avgScore: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
        topEngagement: scores.length ? Math.max(...scores) : 0,
        ok: true,
      });
    } else {
      sourceBreakdown.push({
        source: id,
        count: 0,
        avgScore: 0,
        topEngagement: 0,
        ok: false,
        error: result.reason?.message ?? "fetch failed",
      });
    }
  });

  const scored = rawSignals.map(scoreSignal);
  const clustered = clusterSignals(scored);
  const totalPulse = computeTotalPulse(clustered);

  return {
    query,
    fetchedAt: new Date().toISOString(),
    signals: clustered,
    sourceBreakdown,
    totalPulse,
  };
}
