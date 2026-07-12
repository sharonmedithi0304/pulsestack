export type SourceId = "github" | "hackernews" | "reddit" | "stackoverflow";

export interface RawSignal {
  source: SourceId;
  title: string;
  url: string;
  author?: string;
  createdAt: string; // ISO timestamp
  engagement: number; // primary engagement count (stars/points/upvotes/votes)
  secondaryEngagement?: number; // comments/forks/replies
  excerpt?: string;
}

export interface ScoredSignal extends RawSignal {
  id: string;
  pulseScore: number; // 0-100
  freshnessMultiplier: number;
  clusterSize: number; // how many sources reported this same story
  clusteredSources: SourceId[];
}

export interface SourceBreakdown {
  source: SourceId;
  count: number;
  avgScore: number;
  topEngagement: number;
  ok: boolean;
  error?: string;
}

export interface SearchResult {
  query: string;
  fetchedAt: string;
  signals: ScoredSignal[];
  sourceBreakdown: SourceBreakdown[];
  totalPulse: number; // aggregate 0-100 "how hot is this topic right now"
}
