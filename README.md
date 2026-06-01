# Inovtek TalentHub — Recruitment Dashboard

Modern recruitment management platform built with Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, and Supabase.

## Tech Stack

| Layer      | Technology               |
| ---------- | ------------------------ |
| Framework  | Next.js 16 (App Router)  |
| Language   | TypeScript               |
| Styling    | Tailwind CSS + shadcn/ui |
| Database   | Supabase (PostgreSQL)    |
| Auth       | Supabase Auth            |
| Deployment | Vercel                   |

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/         # Protected routes (sidebar + mobile nav)
│   │   ├── dashboard/       # Stats + recent activity
│   │   ├── jobs/            # Job management
│   │   └── candidates/      # Candidate pipeline
│   └── login/               # Authentication
├── features/                # Feature-first domain logic
│   ├── jobs/
│   ├── candidates/
│   ├── auth/
│   └── dashboard/
├── shared/
│   ├── components/ui/       # shadcn primitives
│   ├── components/layout/   # Sidebar, MobileNav
│   └── lib/supabase/        # Supabase clients + middleware
└── middleware.ts            # Route protection
```

## Features

- **Login** — Email/password auth via Supabase Auth
- **Dashboard** — Stat cards + recent jobs/candidates
- **Job Management** — CRUD, search, filter by status
- **Candidate Pipeline** — Kanban: Applied → Interview → Hired
- **Responsive** — Fixed sidebar (desktop), bottom tab bar (mobile)

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase-schema.sql` in the SQL Editor
3. Add a user under **Authentication → Users**
4. Copy **Project URL** and **anon public key** from **Settings → API**

### 3. Environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run dev server

```bash
npm run dev
```

Open [http://localhost:3004](http://localhost:3004) (port configured in `package.json`).

## Pre-deploy Checklist

Run before every push to `main`:

```bash
npx tsc --noEmit   # TypeScript — must exit 0
npm run lint       # ESLint — must exit 0
npm run build      # Production build — must exit 0
```

Manual smoke test:

- Login redirects to `/dashboard`; unauthenticated users go to `/login`
- Jobs: create, search, filter, change status, delete
- Candidates: kanban columns, Move and Reject actions
- Dashboard stats reflect database counts
- Mobile (375px): sidebar hidden, bottom nav visible, single-column grids
- Desktop (1280px): sidebar visible, 4-column stats, 2-column recent section

## Deploy to Vercel

This project auto-deploys from the **`main`** branch on GitHub.

### 1. Import repository

1. Push code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → Import your repo
3. Framework preset: **Next.js** (auto-detected)

### 2. Build settings (defaults)

| Setting          | Value           |
| ---------------- | --------------- |
| Build Command    | `npm run build` |
| Output Directory | `.next`         |
| Install Command  | `npm install`   |
| Node.js Version  | 20.x (default)  |

### 3. Environment variables

Add these in **Project Settings → Environment Variables** for Production, Preview, and Development:

| Variable                        | Description                |
| ------------------------------- | -------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL       |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key |

> Never commit `.env.local` or add the service role key. Env access is centralized in `src/shared/lib/supabase/`.

### 4. Deploy

Connect the **`main`** branch for automatic deployments on every push. Vercel runs `npm run build` and serves the Next.js app at your assigned domain.

## License

MIT
