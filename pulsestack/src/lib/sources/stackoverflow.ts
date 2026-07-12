import { RawSignal } from "../types";

interface SOQuestion {
  title: string;
  link: string;
  owner: { display_name?: string };
  creation_date: number;
  score: number;
  answer_count: number;
  is_answered: boolean;
}

/**
 * Stack Exchange API, free tier, no key required for low request volumes
 * (300/day per IP, fine for this use case). `fromdate` restricts to
 * questions asked in the last 30 days — recency matters more than
 * all-time vote totals for a "what's active right now" signal.
 */
export async function fetchStackOverflow(query: string): Promise<RawSignal[]> {
  const fromdate = Math.floor((Date.now() - 30 * 24 * 60 * 60 * 1000) / 1000);
  const url = `https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=votes&fromdate=${fromdate}&q=${encodeURIComponent(
    query
  )}&site=stackoverflow&pagesize=15&filter=default`;

  const res = await fetch(url, { next: { revalidate: 0 } });
  if (!res.ok) {
    throw new Error(`StackExchange API ${res.status}`);
  }

  const data = await res.json();
  const items: SOQuestion[] = data.items ?? [];

  return items.map((q) => ({
    source: "stackoverflow" as const,
    title: q.title,
    url: q.link,
    author: q.owner?.display_name,
    createdAt: new Date(q.creation_date * 1000).toISOString(),
    engagement: q.score,
    secondaryEngagement: q.answer_count,
  }));
}
