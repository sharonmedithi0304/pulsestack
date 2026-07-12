import { RawSignal } from "../types";

interface GitHubRepoItem {
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  owner: { login: string };
}

/**
 * Repos matching the query, sorted by recent star velocity, restricted to
 * activity in roughly the last 30 days via `pushed:>=` so the results
 * reflect what's moving *now*, not all-time giants that haven't shipped
 * anything recently.
 */
export async function fetchGitHub(query: string): Promise<RawSignal[]> {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const q = encodeURIComponent(`${query} pushed:>=${since}`);
  const url = `https://api.github.com/search/repositories?q=${q}&sort=stars&order=desc&per_page=15`;

  const res = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "pulsestack-app",
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}`);
  }

  const data = await res.json();
  const items: GitHubRepoItem[] = data.items ?? [];

  return items.map((item) => ({
    source: "github" as const,
    title: item.full_name,
    url: item.html_url,
    author: item.owner?.login,
    createdAt: item.pushed_at,
    engagement: item.stargazers_count,
    secondaryEngagement: item.forks_count,
    excerpt: item.description ?? undefined,
  }));
}
