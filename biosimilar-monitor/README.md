## Biosimilar Monitor

A production-ready Next.js application that aggregates biosimilar press releases and statements from leading global pharmaceutical manufacturers. The dashboard normalizes Google News RSS feeds that target each company’s official newsroom and applies automatic categorization, freshness scoring, and SOP playbooks to streamline follow-up.

- **Live site:** https://agentic-fa5577b6.vercel.app  
- **Tech stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS, RSS parsing via `rss-parser`, date utilities via `date-fns`.

## Features

- Aggregated biosimilar news from Pfizer, Amgen, Sandoz, Biocon Biologics, Viatris, Teva, Novartis, Organon, Samsung Bioepis, and Fresenius Kabi.
- Keyword-based categorization into regulatory, launch, clinical, manufacturing, commercial, partnership, strategic, and other update classes.
- SOP playbooks attached to every update with role owners and due-by guidance.
- Recency labels (“Hot”, “Recent”, “Watch”, “Archive”) plus molecule/market signal tagging.
- Interactive filters for timeframe, company, category, and free-text search.

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the dashboard. The server component fetches feeds on every request; no additional cron or background job is required.

## Production Build

```bash
npm run lint
npm run build
```

The deployment configuration is compatible with Vercel out of the box.
