# Papan Status Tim — Developer Guide

## Project Overview

"Papan Status Tim" is a minimal real-time status board for small marketing teams (5–10 people).  
Built with Next.js, Tailwind CSS, and Upstash Redis. Deploy to Vercel in < 1 week.

**Design principle:** Prioritize simplicity and speed. No fancy features; no permission systems; no accounts.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **Tailwind CSS 4** (mobile-first, light mode)
- **Upstash Redis** (via Vercel Marketplace integration)
- **React 19** (no extra dependencies)

## Key Files

- `config/team-members.js` — List of 5–10 team names (edit to customize)
- `lib/redis.js` — Redis client init (supports both KV_REST_API_* and UPSTASH_REDIS_* env vars)
- `lib/status.js` — Status enum + color definitions
- `lib/relative-time.js` — Human-readable time formatting ("changed 2 hours ago")
- `components/StatusCard.js` — Editable card for your row, read-only cards for others
- `components/DatabaseGuide.js` — Step-by-step guide shown when the database is not configured or unreachable
- `app/page.js` — Main UI: name picker + status board + polling loop
- `app/api/status/route.js` — GET all / POST one person's update
- `app/layout.js` — Root layout with viewport meta

## Architecture

### Data Model

Single Redis hash: `papan-status-tim:v1`

```
{
  "Andi": { status: "dikerjakan", task: "Desain banner", updatedAt: 1234567890 },
  "Budi": { status: "belum_mulai", task: "", updatedAt: null },
  ...
}
```

### API

**GET /api/status**
Returns all team members with current status, sorted by `config/team-members.js` order.

**POST /api/status**
Update one person's status. Validates name, status value, task length.

**Database errors** return HTTP 503 with a `code`: `DB_NOT_CONFIGURED` (env vars missing) or `DB_CONNECTION_FAILED` (env vars set, database unreachable). Never return the raw library error: it can contain the database URL.

### Frontend

1. **Name Picker** — Load saved name from localStorage, or show dropdown
2. **Status Board** — Poll `/api/status` every 5 seconds; render editable card for self, read-only cards for others
3. **Editable Card** — 3 status buttons, 1 task input, 1 save button (disabled if no changes)
4. **Read-only Card** — Task text, timestamp ("changed 2 hours ago")

### Real-time UX

No WebSocket, no subscriptions. Simple 5-second polling is enough for a 5–10 person team.

## Development

### Linting & Building

```bash
npm run lint    # ESLint (enforces React hooks rules)
npm run build   # Next.js production build
npm start       # Run production build locally
npm run dev     # Dev server with HMR
```

## Customization

### Change team member names

Edit `config/team-members.js`, commit, push → Vercel redeploys automatically.

### Change status colors

Edit color values in `lib/status.js`. Update both `color` (text) and `bg` (background).

### Increase polling interval

In `app/page.js`, change `POLL_INTERVAL_MS` (currently 5000).

## Constraints (Intentional)

No:
- Multiple tasks per person
- Team member management UI
- Admin roles
- Notifications / integrations
- History / audit logs
- Dark mode / customizable UI

These are intentional. We prioritize simplicity. If you need features, ask before coding.

## Next.js 16 Notes

- Uses App Router (no Pages directory)
- Route Handlers instead of API Routes (see `app/api/status/route.js`)
- Turbopack compiler (faster builds)
- React Server Components by default; opt-in to client with `"use client"`

See README.md for deployment & user setup instructions.
