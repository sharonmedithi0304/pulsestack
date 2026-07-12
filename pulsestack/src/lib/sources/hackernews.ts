import { RawSignal } from "../types";

interface HNHit {
  title: string | null;
  story_title: string | null;
  url: string | null;
  story_url: string | null;
  author: string;
  created_at: string;
  points: number | null;
  num_comments: number | null;
  objectID: string;
}

/**
 * Hacker News via the free Algolia HN Search API (no key required).
 * `numericFilters` restricts to stories created in the last 30 days;
 * `tags=story` excludes comments so results are top-level posts.
 */
export async function fetchHackerNews(query: string): Promise<RawSignal[]> {
  const thirtyDaysAgo = Math.floor((Date.now() - 30 * 24 * 60 * 60 * 1000) / 1000);
  const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(
    query
  )}&tags=story&numericFilters=created_at_i>${thirtyDaysAgo}&hitsPerPage=15`;

  const res = await fetch(url, { next: { revalidate: 0 } });
  if (!res.ok) {
    throw new Error(`HN API ${res.status}`);
  }

  const data = await res.json();
  const hits: HNHit[] = data.hits ?? [];

  return hits
    .filter((h) => h.title || h.story_title)
    .map((h) => ({
      source: "hackernews" as const,
      title: (h.title || h.story_title) as string,
      url: h.url || h.story_url || `https://news.ycombinator.com/item?id=${h.objectID}`,
      author: h.author,
      createdAt: h.created_at,
      engagement: h.points ?? 0,
      secondaryEngagement: h.num_comments ?? 0,
    }));
}
