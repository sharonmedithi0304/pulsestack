import { RawSignal, ScoredSignal, SourceId } from "./types";

/**
 * Pulse Score: a transparent, explainable 0-100 signal score.
 *
 * Three inputs, each auditable from the raw data we already fetched:
 *   1. Engagement magnitude — log-scaled against a per-source ceiling so a
 *      5,000-star repo doesn't visually obliterate a 40-vote SO answer that's
 *      still the right answer. Raw engagement numbers aren't comparable
 *      across sources; log-normalized ones are.
 *   2. Secondary engagement — comments/forks/replies, a smaller bonus term.
 *      High engagement with high discussion (not just passive upvotes)
 *      signals a real debate, not a drive-by.
 *   3. Freshness multiplier — decays engagement value the older a signal is,
 *      so a viral post from 3 weeks ago doesn't outrank something breaking
 *      today with fewer total votes yet.
 *
 * Nothing here is a black box: every ScoredSignal keeps its inputs, so the
 * UI can show the breakdown on hover instead of just a number.
 */

// Per-source ceilings used for log-normalization. These aren't "max possible"
// values — they're the point past which additional engagement stops moving
// the needle much, calibrated loosely against what "very hot" looks like on
// each platform.
const CEILINGS: Record<SourceId, number> = {
  github: 4000, // stars
  hackernews: 600, // points
  reddit: 3000, // upvotes
  stackoverflow: 150, // votes
};

const SECONDARY_WEIGHT: Record<SourceId, number> = {
  github: 1.5, // forks
  hackernews: 2.5, // comments
  reddit: 2, // comments
  stackoverflow: 3, // answers
};

function logNormalize(value: number, ceiling: number): number {
  const v = Math.max(0, value);
  const score = (Math.log10(v + 1) / Math.log10(ceiling + 1)) * 100;
  return Math.min(100, Math.max(0, score));
}

export function freshnessMultiplier(createdAt: string): number {
  const ageMs = Date.now() - new Date(createdAt).getTime();
  const ageDays = ageMs / (1000 * 60 * 60 * 24);
  if (ageDays < 0) return 1.0;
  if (ageDays <= 1) return 1.18;
  if (ageDays <= 3) return 1.1;
  if (ageDays <= 7) return 1.03;
  if (ageDays <= 14) return 0.95;
  if (ageDays <= 30) return 0.85;
  return 0.6;
}

export function scoreSignal(raw: RawSignal): ScoredSignal {
  const base = logNormalize(raw.engagement, CEILINGS[raw.source]);
  const secondaryBonus = raw.secondaryEngagement
    ? Math.min(15, Math.log10(raw.secondaryEngagement + 1) * SECONDARY_WEIGHT[raw.source])
    : 0;
  const fresh = freshnessMultiplier(raw.createdAt);
  const pulseScore = Math.min(100, Math.round((base + secondaryBonus) * fresh));

  return {
    ...raw,
    id: `${raw.source}-${hashString(raw.url)}`,
    pulseScore,
    freshnessMultiplier: fresh,
    clusterSize: 1,
    clusteredSources: [raw.source],
  };
}

function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

/** Aggregate "how hot is this topic right now" from the top signals. */
export function computeTotalPulse(signals: ScoredSignal[]): number {
  if (signals.length === 0) return 0;
  const top = [...signals].sort((a, b) => b.pulseScore - a.pulseScore).slice(0, 12);
  const weighted =
    top.reduce((sum, s, i) => sum + s.pulseScore * (1 - i * 0.05), 0) /
    top.reduce((sum, _s, i) => sum + (1 - i * 0.05), 0);
  return Math.round(weighted);
}
