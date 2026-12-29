# FearlessForge

**Bo3 / Bo5 Fearless Draft & Macro Scouting Desk** built for the **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026** (Category 2: League of Legends Macro Scouting & Draft Management System).

FearlessForge replaces static draft spreadsheets with a **series-aware state machine** designed for on-desk coaching workflows. As games lock across a Bo3 or Bo5 series, previously played champions auto-dim globally, **Pivot Alerts** fire when a team's comfort pools break, and coaches can generate a one-click **Scrim Prep Brief** ready to copy straight into Discord or Slack.

## Key Features
- **Series-Aware Fearless Draft Board:** Immutable Bo3/Bo5 state reducer (`G1 → G5`) with automatic global Fearless lockouts, illegal-draft guards, side swaps, and instant scenario resets.
- **Live Pivot Alerts:** Automatically flags `WARNING` and `CRITICAL` comfort-pool disruptions by role, with team filter tabs (`ALL` / `C9` / `TL`) in a compact, scrollable feed.
- **Macro Tendency Fingerprint:** Side-by-side Recharts comparison of Voidgrub priority, Dragon priority, Herald conversion, 20-minute gold-lead conversion, and Blue/Red side win rates.
- **One-Click Scrim Prep Brief:** Distills the current series state into a copyable desk card with Top 3 Target Bans, Danger Flex Picks, Expected Win Condition, and Key Objective Call.

## JetBrains Tools Used
- **WebStorm:** Primary IDE for the TypeScript, React, Vite, and Express monorepo (`.idea/` committed as supporting evidence).
- **JetBrains Air & Junie:** Assisted with generating with Fearless Draft state reducer scaffold, telemetry types, and rapid UI iteration (see [`WORKFLOW_STORY.md`](./WORKFLOW_STORY.md)).

## Architecture
- `packages/shared/` — Shared TypeScript types (`@fearlessforge/shared`)
- `server/` — Node.js + Express + TypeScript API serving the Bo5 dataset (`/api/series/sample`, `/api/champions`)
- `client/` — React + Vite + Tailwind CSS + Recharts frontend

## Getting Started
```bash
# 1. Install workspace dependencies
npm install

# 2. Start both backend (port 3001) and frontend (port 5173)
npm run dev
```

Open `http://localhost:5173` in your browser. The app lands directly on **Game 3 of Cloud9 vs. Team Liquid** with **20 champions globally locked** and live Pivot Alerts active.

## Scripts
- `npm run dev` — Run Express server and Vite client concurrently
- `npm run typecheck` — Type-check all workspaces (`shared`, `server`, `client`)
- `npm run build` — Build all workspaces for production

## License

Released under the MIT License. See [`LICENSE`](./LICENSE.md)