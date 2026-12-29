# From Blank Repo to Coach-Ready Draft Desk: Building FearlessForge with WebStorm & JetBrains Air

*Submitted for the **Best AI-Powered Workflow Story** bonus prize — Cloud9 x JetBrains: Sky's The Limit Hackathon 2026.*

## The Challenge
Building a Bo5 Fearless Draft state engine, live comfort-pool Pivot Alerts, a Recharts macro fingerprint, and a one-click coach's brief before the January 12 deadline requires moving fast without letting subtle draft-rule bugs slip into the state logic.

## My JetBrains Stack
- **WebStorm** — Primary IDE for the npm-workspaces monorepo (`@fearlessforge/shared`, `server`, `client`), TypeScript diagnostics, and side-by-side diff reviews (`.idea/` committed).
- **JetBrains Air** — Agent orchestration inside the IDE for guiding tasks and reviewing generated code alongside my own.
- **Junie** — Used to accelerate boilerplate scaffolding, reducer structure, and UI iteration.

## 3 Key Moments Where JetBrains Tools Accelerated the Build

### 1. Architecting the Immutable Fearless Draft Reducer
Modeling Bo3/Bo5 progression where picks lock globally across completed games—while allowing safe side swaps, resets, and illegal-draft guards—is easy to get subtly wrong. Scaffolding `client/src/store/draftReducer/ts` with AI assistance inside WebStorm and reviewing every transition through the IDE's TypeScript typecheck turned hours of boilerplate into a focused review pass.

### 2. Shared Monorepo Types & Rapid Troubleshooting
When `npm install` and TypeScript `moduleResolution` flagged empty workspace configs, WebStorm's inline diagnostics immediately pinpointed `@fearlessforge/shared` resolution so I could configure `"NodeNext"` for the Express server/shared package and `"bundler"` for the Vite client—keeping one single source of truth across frontend and backend.

### 3. Fast Coaching-UX Iteration
Instead of spending half the hackathon wiring mock data and chart boilerplate, delegating `MacroFingerprint.tsx` (Recharts) and `ScrimPrepBrief.tsx` let me spend my time where coaches actually feel it: readable alert severity hierarchy, team filter tabs (`ALL` / `C9` / `TL`), and a compact layout that keeps both alerts and macro visuals visible at a glance.

## Key Takeaway
The biggest win wasn't just code speed-working inside **WebStorm** with strict shared TypeScript contracts meant every generated component, reducer action, and API route stayed coherent on the first run.