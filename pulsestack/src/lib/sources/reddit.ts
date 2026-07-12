import { RawSignal } from "../types";

interface RedditChild {
  data: {
    title: string;
    permalink: string;
    author: string;
    created_utc: number;
    ups: number;
    num_comments: number;
    subreddit: string;
    selftext?: string;
  };
}

const DEV_SUBREDDITS = [
  "programming",
  "webdev",
  "javascript",
  "reactjs",
  "node",
  "typescript",
  "devops",
  "MachineLearning",
  "opensource",
];

/**
 * Reddit's public JSON endpoints require no auth for read access, but do
 * require a descriptive User-Agent or requests get throttled/blocked.
 * Restricted to a curated set of dev-focused subreddits (via `subreddit:`
 * OR-query) rather than all of Reddit, so results stay relevant to a tech
 * trend search instead of pulling in unrelated communities.
 */
export async function fetchReddit(query: string): Promise<RawSignal[]> {
  const subredditFilter = DEV_SUBREDDITS.map((s) => `subreddit:${s}`).join(" OR ");
  const q = encodeURIComponent(`${query} (${subredditFilter})`);
  const url = `https://www.reddit.com/search.json?q=${q}&sort=top&t=month&limit=15`;

  const res = await fetch(url, {
    headers: { "User-Agent": "pulsestack-app/1.0 (dev trend research tool)" },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error(`Reddit API ${res.status}`);
  }

  const data = await res.json();
  const children: RedditChild[] = data.data?.children ?? [];

  return children.map((c) => ({
    source: "reddit" as const,
    title: c.data.title,
    url: `https://reddit.com${c.data.permalink}`,
    author: c.data.author,
    createdAt: new Date(c.data.created_utc * 1000).toISOString(),
    engagement: c.data.ups,
    secondaryEngagement: c.data.num_comments,
    excerpt: c.data.selftext ? c.data.selftext.slice(0, 200) : undefined,
  }));
}
