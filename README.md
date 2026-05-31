# Inovtek Cipta Digital - Mini Recruitment Dashboard

Modern recruitment management platform built with Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, and Supabase.

## Tech Stack

| Layer      | Technology               |
| ---------- | ------------------------ |
| Framework  | Next.js 14 (App Router)  |
| Language   | TypeScript               |
| Styling    | Tailwind CSS + shadcn/ui |
| Database   | Supabase (PostgreSQL)    |
| Auth       | Supabase Auth            |
| Deployment | Vercel                   |

## Project Structure

```
├── app/
│   ├── (dashboard)/         # Protected dashboard routes
│   │   ├── layout.tsx       # Sidebar + mobile nav layout
│   │   ├── dashboard/       # Stats + overview page
│   │   ├── jobs/            # Job management (list, search, filter, add)
│   │   └── candidates/      # Candidate pipeline (kanban by stage)
│   ├── login/               # Authentication page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles + CSS variables
├── components/
│   ├── ui/                  # Reusable UI primitives (button, input, badge, etc.)
│   └── layout/              # Sidebar + mobile nav
├── lib/
│   ├── actions.ts           # Server Actions (auth, CRUD)
│   ├── utils.ts             # cn() helper
│   └── supabase/            # Supabase client (browser, server, middleware)
├── types/
│   └── index.ts             # TypeScript types
├── middleware.ts             # Auth middleware (route protection)
└── supabase-schema.sql      # Database schema + seed data
```

## Features

- **Login Page** — Email/password auth via Supabase Auth
- **Dashboard** — Stats cards (Total Jobs, Candidates, Applications, Hired this month) + recent activity
- **Job Management** — List/search/filter jobs, add new job via modal, change status inline, delete job
- **Candidate Pipeline** — Kanban board: Applied → Interview → Hired, reject candidates
- **Responsive** — Sidebar on desktop, bottom nav on mobile
- **Route Protection** — Middleware redirects unauthenticated users to `/login`

## Setup

### 1. Clone & Install

```bash
git clone <your-repo>
cd recruitment-dashboard
npm install
```

### 2. Setup Supabase

1. Go to [supabase.com](https://supabase.com) → New Project
2. Go to **SQL Editor** → paste contents of `supabase-schema.sql` → Run
3. Go to **Authentication → Users** → Add a new user (email + password)
4. Copy your **Project URL** and **anon public key** from Settings → API

### 3. Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it will redirect to `/login`.

## Deploy to Vercel

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Add env vars: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy ✅

## License

MIT
