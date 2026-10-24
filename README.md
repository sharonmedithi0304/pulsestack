# ⚡ PulseStack
### THE SIGNAL BENEATH THE NOISE.

<p align="center">
  <img src="https://img.shields.io/badge/NEXT.JS-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/TYPESCRIPT-STRICT-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TAILWIND_CSS-UI-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/LICENSE-MIT-22C55E?style=for-the-badge" alt="MIT License" />
</p>

<p align="center">
  <strong>One search. Four platforms. A clearer picture of what's gaining momentum.</strong>
</p>

<p align="center">
  PulseStack is a live developer-trend radar that brings together signals from GitHub, Hacker News, Reddit, and Stack Overflow to help you discover which technologies, libraries, and tools are gaining traction.
</p>

<p align="center">
  <em>Less tab-hopping. Less noise. More signal.</em>
</p>

---

## 01 / THE OPENING SIGNAL

The next big developer tool rarely announces itself in one place.

A repository starts collecting stars. A discussion appears on Hacker News. Developers begin debating the same library on Reddit. Stack Overflow questions reveal whether people are actually adopting it.

Individually, these are fragments.

Together, they tell a more interesting story.

**PulseStack connects those fragments.**

Search for a programming language, compare competing frameworks, uncover emerging libraries, and inspect the engagement behind each result — all through a unified developer-trend dashboard.

Instead of treating search results as an endless list of links, PulseStack organizes them into signals you can investigate.

## 02 / THE INTELLIGENCE LAYER

### Four platforms. One unified view.

<table>
  <tr>
    <td width="50%">
      <h3>⌘ GitHub</h3>
      Explore repositories and their engagement through the GitHub search API.
    </td>
    <td width="50%">
      <h3>▲ Hacker News</h3>
      Surface technology stories and discussions through the Algolia-powered search API.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>◉ Reddit</h3>
      Discover community conversations and engagement through Reddit's public JSON endpoints.
    </td>
    <td width="50%">
      <h3>⌘ Stack Overflow</h3>
      Find developer questions and answers through the Stack Exchange API.
    </td>
  </tr>
</table>

The goal isn't simply to collect more information. It's to make information from different communities easier to interpret together.

### The pipeline

```mermaid
flowchart TD
    A["Search a technology"] --> B["Parallel source queries"]

    B --> C["GitHub"]
    B --> D["Hacker News"]
    B --> E["Reddit"]
    B --> F["Stack Overflow"]

    C --> G["Normalize engagement"]
    D --> G
    E --> G
    F --> G

    G --> H["Calculate Pulse Score"]
    H --> I["Cluster related stories"]
    I --> J["Unified trend dashboard"]

    J --> K["Explore signals"]
    J --> L["Compare technologies"]
    J --> M["Save to watchlist"]
    J --> N["Export HTML snapshot"]

    style A fill:#111827,stroke:#64748b,color:#ffffff
    style H fill:#172554,stroke:#38bdf8,color:#ffffff
    style I fill:#172554,stroke:#38bdf8,color:#ffffff
    style J fill:#052e2b,stroke:#2dd4bf,color:#ffffff
```

*Search → Collect → Normalize → Score → Cluster → Explore.*

## 03 / THE PULSE SCORE

### Engagement is not a popularity contest.

A repository with thousands of stars and a discussion with dozens of votes cannot be compared fairly using raw numbers alone.

PulseStack uses a transparent scoring model to put engagement into a common 0–100 scale, incorporate secondary engagement, and account for freshness.

Every score is designed to be inspectable rather than an unexplained number.

#### The scoring model

```text
base =
  log10(engagement + 1)
  / log10(sourceCeiling + 1)
  * 100

bonus =
  min(15, log10(secondaryEngagement + 1) * sourceWeight)

freshness =
  1.18x for signals under one day old
  ...
  0.6x for signals over 30 days old

pulseScore =
  min(100, round((base + bonus) * freshness))
```

The freshness multiplier varies with age; the two values above are the documented endpoints.

#### What each component contributes

| Component | Purpose |
|---|---|
| Logarithmic normalization | Reduces the dominance of extremely large engagement counts. |
| Secondary engagement | Adds a bounded bonus when additional engagement is present. |
| Source weighting | Accounts for differences in engagement signals across platforms. |
| Freshness multiplier | Gives recent signals an advantage over older activity. |
| Score inspection | Lets users inspect the breakdown behind an individual score. |

**Important:** Pulse Score is a comparative heuristic, not a prediction of future adoption, a measure of technical quality, or a guarantee that a technology will succeed.

The implementation lives in [`src/lib/scoring.ts`](src/lib/scoring.ts).

## 04 / THE CAPABILITIES

### 01 — Unified trend discovery

Search for a language, library, framework, or developer tool and retrieve results from four different ecosystems in one workflow.

Move from a broad question — *What's happening with Rust?* — to a more focused investigation of a particular library or tool.

### 02 — Cross-source story clustering

The same underlying story can appear across multiple platforms.

PulseStack uses token-overlap similarity to identify related results and consolidate duplicates into a single cluster with a combined score.

The result is a cleaner view of the conversation, without repeatedly presenting the same story as if it were a separate discovery.

Implementation: [`src/lib/cluster.ts`](src/lib/cluster.ts).

### 03 — Technology comparison mode

**Bun vs. Deno. Rust vs. Zig.**

Compare two topics side by side and inspect their Topic Pulse alongside a mentions-by-source chart.

Instead of switching between separate searches, comparison mode brings both topics into the same analytical view.

Useful for exploring competing tools, evaluating emerging ecosystems, and understanding where discussion is concentrated.

### 04 — Explainable scoring

A ranking is more useful when you can understand why it exists.

PulseStack exposes the components of its Pulse Score so that users can inspect the engagement and freshness factors influencing a result.

No claim that a score predicts the future. No pretending that one metric tells the entire story.

Just a transparent heuristic you can examine.

### 05 — Shareable HTML snapshots

Turn a search into a self-contained, dark-mode HTML snapshot that can be downloaded and shared with teammates or saved for reference.

Use it to preserve a discovery, share a comparison, or bring a collection of trend signals into a discussion.

The export is designed to be useful outside the dashboard itself.

### 06 — Local watchlist

Found something worth revisiting?

Star a signal and keep it in your locally persisted watchlist.

This gives you a lightweight way to collect technologies and stories that deserve another look without turning every interesting result into another browser tab.

*Watchlist persistence is local; it is not presented as a cross-device synchronization service.*

---

## 05 / BUILT WITH PURPOSE

| Layer | Technology | Responsibility |
|---|---|---|
| Application framework | Next.js 14 | App Router and application structure |
| Language | TypeScript | Typed application code |
| Styling | Tailwind CSS | Interface styling and layout |
| Visualization | Recharts | Trend and comparison charts |
| Data sources | Four public/API-backed sources | Collecting developer-trend signals |
| Scoring | Custom TypeScript logic | Normalization and Pulse Score calculation |
| Clustering | Custom TypeScript logic | Identifying related stories |
| Export | HTML snapshot generation | Portable search results |
| Local persistence | Browser-side storage | Watchlist persistence |

### Why this stack?

PulseStack combines a modern React application framework with a typed codebase and a dedicated visualization library.

The scoring and clustering logic are separated into their own modules, keeping important analytical behavior distinct from the dashboard presentation.

That separation makes the core logic easier to inspect, reason about, test, and extend.

## 06 / INSIDE THE CODEBASE

```text
pulsestack/
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   └── api/
│   │       ├── search/
│   │       │   └── route.ts
│   │       └── compare/
│   │           └── route.ts
│   │
│   ├── lib/
│   │   ├── sources/
│   │   │   └── Platform-specific adapters
│   │   ├── scoring.ts
│   │   ├── cluster.ts
│   │   ├── aggregate.ts
│   │   └── snapshot.ts
│   │
│   ├── components/
│   └── hooks/
│
├── package.json
└── README.md
```

### The important modules

**`src/app/page.tsx`**

The dashboard entry point.

**`src/app/api/search/route.ts`**

The API route responsible for single-topic searches.

**`src/app/api/compare/route.ts`**

The API route for comparing two topics.

**`src/lib/sources/`**

The source adapters that communicate with the individual platforms.

**`src/lib/aggregate.ts`**

Coordinates the flow from source results to scoring and clustering.

**`src/lib/scoring.ts`**

Implements the Pulse Score model.

**`src/lib/cluster.ts`**

Handles cross-source similarity and deduplication.

**`src/lib/snapshot.ts`**

Generates downloadable HTML snapshots.

This structure separates source retrieval, analytical processing, and presentation instead of burying the entire application in one large component.

## 07 / GET STARTED

Want to run PulseStack locally? You can start with the standard Node.js development workflow.

### Prerequisites

- Node.js and npm
- Git
- A terminal
- Internet access for live source queries

### Installation

**Step 01 — Clone the repository**

```bash
git clone https://github.com/sharonmedithi0304/pulsestack.git
```

**Step 02 — Enter the application directory**

The application is inside the `pulsestack/` subdirectory of this repository.

```bash
cd pulsestack/pulsestack
```

**Step 03 — Install dependencies**

```bash
npm install
```

**Step 04 — Start the development server**

```bash
npm run dev
```

**Step 05 — Open the dashboard**

Visit:

```text
http://localhost:3000
```

No API keys are required for the documented default setup, although public endpoints can enforce rate limits.

### Optional: Increase GitHub API limits

For higher GitHub API rate limits, create a personal access token with the minimum permissions required for your use case.

Add it to your local `.env.local` file:

```env
GITHUB_TOKEN=your_github_token
```

Keep secrets out of source control. Never commit a real token or publish it in screenshots, issues, or documentation.

The documented GitHub API limit increases from approximately 60 requests per hour unauthenticated to 5,000 authenticated requests per hour, subject to GitHub's applicable rate-limit policies.

## 08 / CURRENT SCOPE

PulseStack focuses on discovery and comparative analysis of developer-trend signals.

It brings together:

- Multi-source search.
- Engagement normalization.
- Freshness-aware ranking.
- Cross-source clustering.
- Two-topic comparison.
- Downloadable HTML snapshots.
- A locally persisted watchlist.

The score should be interpreted as a ranking heuristic. Different platforms have different audiences, engagement patterns, coverage, and API limits, so a higher score does not automatically mean that a technology is better or more widely adopted.

Results also depend on the availability and behavior of the upstream services.

## 09 / THE ROAD AHEAD

The next stage is about making today's discoveries more useful over time.

- [ ] Persist snapshots server-side to build public trend histories.
- [ ] Introduce scheduled daily or weekly digests through email or webhooks.
- [ ] Explore additional discovery sources, including YouTube and Product Hunt.
- [ ] Build richer historical views for tracking topic momentum.

These are roadmap ideas, not claims about features already implemented.

## 10 / DESIGN PRINCIPLES

PulseStack is built around a few simple ideas.

**Signal over noise.** Consolidate related stories rather than overwhelming users with duplicates.

**Explain the ranking.** A score should be something users can inspect, not blindly trust.

**Respect the differences between platforms.** Normalize engagement instead of treating every vote, star, and interaction as equivalent.

**Make discoveries portable.** A useful finding should be easy to save and share.

**Keep the core understandable.** Separate source adapters, scoring, clustering, aggregation, and export logic.

These principles guide how the product organizes information and how the codebase is structured.

## 11 / CONTRIBUTING

Have an idea that could make developer-trend discovery more useful?

Contributions and thoughtful feedback are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make a focused change.
4. Test your changes locally.
5. Open a pull request explaining the problem and your solution.

Potential contribution areas include source adapters, clustering improvements, scoring transparency, accessibility, visualization, and documentation.

Please avoid including personal access tokens, private credentials, or other secrets in contributions.

## 12 / LICENSE

PulseStack is released under the MIT License.

See the repository's [`LICENSE`](LICENSE) file for the complete terms.

---

<p align="center">
  <strong>PULSESTACK</strong>
</p>

<p align="center">
  <em>Follow the signal. Understand the momentum.</em>
</p>

<p align="center">
  Built by <a href="https://github.com/sharonmedithi0304">Sharon Medithi</a>
</p>

<p align="center">
  <a href="https://github.com/sharonmedithi0304/pulsestack">Repository</a>
  ·
  <a href="https://github.com/sharonmedithi0304/pulsestack/issues">Report an issue</a>
</p>
