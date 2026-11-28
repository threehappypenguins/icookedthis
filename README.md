# I cooked this

Field kit for the **Pantry Rescue Chef** — a job that doesn’t exist yet. Visit a household, inventory the cupboards, turn leftovers into allergen-safe meals, and cut food waste.

Built for a family hackathon (Next.js 16 App Router, TypeScript, Tailwind CSS v4, shadcn/ui). No database and no auth — everything lives in the browser’s `localStorage`.

## The job

**Pantry Rescue Chef** — walks into a kitchen, reads what’s already there, respects allergens, and builds real meals so families eat well and less food gets tossed.

**Who needs them:** busy families with a full pantry and “nothing to eat,” allergy households, and anyone who hates wasting groceries.

## Setup

```bash
pnpm install
cp .env.example .env.local
# Add your Spoonacular API key to .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Name | Where | Notes |
| --- | --- | --- |
| `SPOONACULAR_API_KEY` | `.env.local` (local) and Vercel Project Settings → Environment Variables (deploy) | Server-only. Used in `/api/recipes`. Never exposed to the client. |

Get a free key at [Spoonacular Food API](https://spoonacular.com/food-api).

## Scripts

```bash
pnpm dev      # local development
pnpm build    # production build
pnpm start    # serve production build
pnpm test     # gamification unit tests
pnpm typecheck
pnpm lint
```

## Deploy to Vercel

1. Push this repo and import it in Vercel.
2. Add `SPOONACULAR_API_KEY` in Project Settings → Environment Variables (Production + Preview).
3. Deploy. For demo day, consider a second API key so judges don’t exhaust your personal quota.

## Features

- **Allergen profile** — Spoonacular intolerances, saved locally, applied to every search
- **Pantry inventory** — ~160 ingredients, multi-category, local filter
- **Recipe rescue** — Spoonacular `findByIngredients` + `informationBulk` (6 results, ~4.5 pts/search) with allergen filtering and 1-hour browser + server cache
- **Fallback demo recipes** when the API fails or quota is exhausted (HTTP 402 / 429)
- **Career progress** — points, streaks, career levels, badges
- **Missions** — 3 allergen-safe picks from your pantry (at most one spice/condiment)

## Demo-day checklist

1. Set `SPOONACULAR_API_KEY` on Vercel (use a dedicated key if judges will scan a QR code).
2. Open the site at **375px** width (Chrome device toolbar) and smoke-test:
   - Home (About this job) → Pantry → select chips → Find recipes
   - Allergen badges appear; conflicting chips are dimmed / blocked
   - “I cooked this” updates Career
   - Missions → Find recipes → cook for Mission Ace
3. Visit **Settings → Load demo data** so badges/levels look good immediately.
4. Pre-run 2–3 searches you will show (they cache for **1 hour**).
5. If quota dies mid-demo, the app shows demo recipes with a clear notice.

## Attribution & disclaimer

Recipe search powered by the [Spoonacular Food API](https://spoonacular.com/food-api). Each result links to its original source (`sourceName` / `sourceUrl`).

**Filters are based on Spoonacular data and are not a guarantee. Always check ingredient labels.**

## Brand assets

Logo and favicons live in `/public` (`logo.png`, favicon set, Android chrome icons).
