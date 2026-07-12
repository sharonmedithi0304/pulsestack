# PulseStack

**Live dev-trend radar.** Search any language, library, or tool — PulseStack scans GitHub, Hacker News, Reddit, and Stack Overflow in parallel, merges duplicate stories across sources, and scores everything with a transparent, explainable **Pulse Score** (0–100).

Not "here's a list of links" — here's what's actually gaining traction *right now*, ranked by real engagement instead of keyword relevance.

## Why

Trend info is scattered across platforms that don't talk to each other. A library might be blowing up on Hacker News while its GitHub stars haven't caught up yet, or trending on Reddit while nobody's asking questions about it on Stack Overflow yet (early signal a rollout is smooth). Checking each source by hand takes 20 minutes. PulseStack does it in one search.

## Features

- **Four live sources, zero config required** — GitHub (search API), Hacker News (Algolia), Reddit (public JSON), Stack Overflow (Stack Exchange API). No API keys needed to run it.
- **Pulse Score algorithm** — log-normalizes engagement per source (so a 40-vote SO answer isn't invisible next to a 4,000-star repo), adds a discussion-depth bonus, and applies a freshness multiplier so month-old virality doesn't outrank something breaking today. Every score is inspectable — click it to see the breakdown.
- **Cross-source clustering** — if the same story shows up on HN and Reddit, PulseStack merges them into one card with a combined score instead of showing duplicates.
- **Compare mode** — "Bun vs Deno", "Rust vs Zig" — side-by-side Topic Pulse and a mentions-by-source chart.
- **Shareable snapshot export** — download a self-contained, dark-mode HTML file of any search to drop into Slack or Notion.
- **Watchlist** — star signals to track, persisted locally.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Recharts

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). That's it — no keys required for the default rate limits.

Optional: copy `.env.example` to `.env.local` and add a `GITHUB_TOKEN` to raise the GitHub API rate limit from 60/hr to 5,000/hr.

## How the Pulse Score works

```
base       = log10(engagement + 1) / log10(sourceCeiling + 1) * 100
bonus      = min(15, log10(secondaryEngagement + 1) * sourceWeight)
freshness  = 1.18x (< 1 day) → 0.6x (> 30 days)
pulseScore = min(100, round((base + bonus) * freshness))
```

Full implementation in [`src/lib/scoring.ts`](src/lib/scoring.ts). Clustering logic (token-overlap similarity across sources) is in [`src/lib/cluster.ts`](src/lib/cluster.ts).

## Project structure

```
src/
  app/
    page.tsx              # dashboard UI
    api/search/route.ts   # single-topic search endpoint
    api/compare/route.ts  # two-topic compare endpoint
  lib/
    sources/               # one adapter per platform
    scoring.ts              # Pulse Score algorithm
    cluster.ts               # cross-source dedupe
    aggregate.ts               # orchestrates sources → score → cluster
    snapshot.ts                  # shareable HTML export
  components/
  hooks/
```

## Roadmap

- [ ] Persist snapshots server-side for a public trend history per topic
- [ ] Scheduled digest (daily/weekly) via cron + email or webhook
- [ ] YouTube and Product Hunt as additional sources

## License

MIT
