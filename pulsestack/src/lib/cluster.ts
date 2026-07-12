import { ScoredSignal } from "./types";

const STOPWORDS = new Set([
  "the", "a", "an", "of", "to", "in", "on", "for", "and", "or", "is", "are",
  "with", "vs", "v", "how", "why", "what", "new", "using", "your", "you",
  "this", "that", "it", "as", "at", "by", "from", "into", "about",
]);

function tokenize(title: string): Set<string> {
  return new Set(
    title
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOPWORDS.has(w))
  );
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const tok of a) if (b.has(tok)) intersection++;
  const union = a.size + b.size - intersection;
  return intersection / union;
}

/**
 * Merges signals across sources that are clearly the same underlying story
 * (e.g. a repo release discussed on both HN and Reddit). Uses token-overlap
 * similarity rather than exact title match since headlines are reworded
 * per-platform. Keeps the highest-scoring representative and folds the
 * others' sources into clusteredSources so the UI can show "also on: X, Y".
 */
export function clusterSignals(signals: ScoredSignal[], threshold = 0.45): ScoredSignal[] {
  const tokenSets = signals.map((s) => tokenize(s.title));
  const used = new Array(signals.length).fill(false);
  const clusters: ScoredSignal[] = [];

  for (let i = 0; i < signals.length; i++) {
    if (used[i]) continue;
    const group = [i];
    used[i] = true;
    for (let j = i + 1; j < signals.length; j++) {
      if (used[j]) continue;
      if (signals[i].source === signals[j].source) continue; // same-source dupes stay separate
      if (jaccard(tokenSets[i], tokenSets[j]) >= threshold) {
        group.push(j);
        used[j] = true;
      }
    }

    const members = group.map((idx) => signals[idx]);
    const best = members.reduce((a, b) => (b.pulseScore > a.pulseScore ? b : a));
    const clusteredSources = Array.from(new Set(members.map((m) => m.source)));
    const bonus = clusteredSources.length > 1 ? Math.min(10, (clusteredSources.length - 1) * 4) : 0;

    clusters.push({
      ...best,
      pulseScore: Math.min(100, best.pulseScore + bonus),
      clusterSize: members.length,
      clusteredSources,
    });
  }

  return clusters.sort((a, b) => b.pulseScore - a.pulseScore);
}
