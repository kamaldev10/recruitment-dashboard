# Development Prompts — Inovtek TalentHub

---

## SYSTEM PROMPT

> Paste sekali di Cursor Settings → Rules for AI (berlaku semua sesi di project ini)

```
You are a senior full-stack engineer working on TalentHub, a recruitment dashboard built with Next.js 16 App Router, TypeScript, Tailwind CSS v4, shadcn/ui, and Supabase.

Before writing any code:
1. Read CLAUDE.md — architecture decisions, TypeScript rules, styling rules, Supabase patterns
2. Read AGENTS.md — feature structure, common code patterns, definition of done

Structure rule: feature-first.
- features/<domain>/components/ → UI scoped to one domain
- features/<domain>/actions.ts  → "use server" mutations
- features/<domain>/queries.ts  → Supabase reads
- features/<domain>/types.ts    → domain types
- features/<domain>/schema.ts   → Zod validation
- shared/components/ui/         → primitives used by 2+ features
- app/(dashboard)/              → pages only, no logic

Hard rules (never break these):
- Zero `any` types
- Server Actions always return { error: string | null } — never throw
- Validate with Zod before every DB write
- revalidatePath() after every mutation
- Mobile-first: base → md: → lg:
- 4px spacing grid only
- npm run build + npx tsc --noEmit must pass before done
```

---

## SECTION 1 — Setup & Scaffolding

### 1.1 — Scaffold a new feature domain

```
Read CLAUDE.md and AGENTS.md first.

Scaffold a new feature domain called "[DOMAIN_NAME]" following the feature-first structure:

features/[DOMAIN_NAME]/
  components/       (empty for now)
  actions.ts        ("use server" + placeholder createX, updateX, deleteX)
  queries.ts        (getXs, getXById with proper return types)
  types.ts          (TypeScript interfaces for this domain)
  schema.ts         (Zod schema for create and update)

Then wire up the page:
app/(dashboard)/[DOMAIN_NAME]/page.tsx   (Server Component, import from features)

Follow all patterns from AGENTS.md exactly.
```

### 1.2 — Migrate existing code to feature-first

```
Read CLAUDE.md and AGENTS.md first.

The current codebase uses a layer-first structure (all actions in lib/actions.ts, all types in types/index.ts).
Migrate it to feature-first without breaking any functionality:

1. Create features/jobs/ with actions.ts, queries.ts, types.ts, schema.ts
2. Create features/candidates/ with actions.ts, queries.ts, types.ts, schema.ts
3. Create features/auth/ with actions.ts, types.ts
4. Create features/dashboard/ with queries.ts
5. Move shared Supabase clients to shared/lib/supabase/
6. Move reusable UI components to shared/components/ui/
7. Update all import paths

Run npx tsc --noEmit after each feature migration to catch errors early.
```

---

## SECTION 2 — Feature Development

### 2.1 — Add a new job

```
Read CLAUDE.md and AGENTS.md first.

In features/jobs/:
- schema.ts: add createJobSchema with Zod (title, department, location, type, status, description)
- actions.ts: add createJob(input: unknown) — validate with Zod, insert to Supabase, revalidatePath("/jobs"), return { error }
- components/JobForm.tsx: controlled form, all fields, loading spinner on submit, inline error display

In features/jobs/components/JobsClient.tsx:
- Add "Add New Job" button that opens a Dialog
- On submit call createJob, handle error, close dialog on success, router.refresh()

Style rules:
- Dialog: max-w-lg, form fields in 2-column grid
- Submit button: disabled + Loader2 spinner while loading
- Error: text-sm text-destructive below the form
- Mobile: single column layout on screens < md
```

### 2.2 — Candidate kanban pipeline

```
Read CLAUDE.md and AGENTS.md first.

Build a kanban board for candidates in features/candidates/components/KanbanBoard.tsx:

Columns: Applied → Interview → Hired (plus a collapsed Rejected section below)

Each column:
- Colored header: applied=blue-50 border-blue-100 · interview=violet-50 · hired=emerald-50
- Count badge in column header
- Candidate cards inside

Each card (CandidateCard.tsx):
- White bg, rounded-xl, border, hover:shadow-md transition-shadow
- Avatar: gradient circle with initials (first letter of name)
- Name (font-medium), email (text-xs text-muted-foreground), job title (text-xs text-primary/70)
- Applied date (text-[10px] text-muted-foreground)
- Actions row: "Move →" button + "Reject" button — visible on hover only on desktop, always visible on mobile

Advance logic:
- applied → interview → hired
- Reject: call updateCandidateStage(id, "rejected"), confirm first
- After action: router.refresh()

Mobile: stack columns vertically (grid-cols-1 md:grid-cols-3)
```

### 2.3 — Job search and filter

```
Read CLAUDE.md and AGENTS.md first.

In features/jobs/components/JobsClient.tsx, implement search and filter using URL params (not state):

Search input:
- Debounce 300ms before updating URL
- useTransition to show loading indicator while navigating
- Controlled input with local state for immediate visual feedback

Status filter:
- <Select> with options: All / Open / Closed / Draft
- Changing selection updates URL param ?status=

URL structure: /jobs?search=engineer&status=open

On the server side in app/(dashboard)/jobs/page.tsx:
- Read searchParams.search and searchParams.status
- Pass to getJobs(search, status) from features/jobs/queries.ts

Show result count: "X jobs found" below the filter bar.
```

### 2.4 — Dashboard stats cards

```
Read CLAUDE.md and AGENTS.md first.

Build 4 stat cards in features/dashboard/components/StatCard.tsx:
- Total Jobs (Briefcase icon, blue)
- Total Candidates (Users icon, violet)
- Total Applications (FileText icon, amber)
- Hired This Month (TrendingUp icon, emerald)

Each card anatomy:
- rounded-xl border bg-card p-5
- Top row: muted label (text-sm font-medium text-muted-foreground) + icon in rounded-xl colored bg square (w-10 h-10)
- Large number: text-3xl font-bold text-foreground
- Sub-text: text-xs text-muted-foreground (e.g. "3 currently open")
- No drop-shadow — use border only
- hover:shadow-md transition-shadow

Grid: grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4
```

---

## SECTION 3 — UI/UX Polish

### 3.1 — Empty states

```
Read CLAUDE.md first.

Add proper empty states to all list/table components in this project.

Each empty state must have:
- A relevant Lucide icon (w-12 h-12 mx-auto mb-3 opacity-30)
- A primary message (font-medium, text-foreground)
- A secondary message (text-sm text-muted-foreground mt-1)
- A CTA button where applicable (e.g. "Add New Job")

Apply to:
- JobsClient when jobs.length === 0
- KanbanColumn when stageCandidates.length === 0
- RecentJobs in dashboard when recentJobs.length === 0
- RecentCandidates in dashboard when recentCandidates.length === 0

Center the empty state vertically in its container: py-16 text-center
```

### 3.2 — Responsive sidebar + mobile nav

```
Read CLAUDE.md first.

Implement responsive navigation:

Desktop (md+):
- Fixed sidebar, width w-60
- Dark background: background: linear-gradient(180deg, hsl(224,20%,11%) 0%, hsl(224,22%,8%) 100%)
- Logo section at top with icon + "TalentHub" + subtitle
- Nav items: icon + label, active = bg-blue-500/20 text-white border border-blue-500/30, inactive = text-slate-400 hover:text-white hover:bg-white/6
- Sign out button at bottom

Mobile (< md):
- Sidebar hidden (hidden md:flex)
- Fixed bottom tab bar: border-t bg-white/95 backdrop-blur-sm
- 3 tabs: Dashboard · Jobs · Pipeline
- Active tab: text-primary, inactive: text-muted-foreground
- Tab height: py-3, icon w-5 h-5, label text-xs

Main content: pb-16 md:pb-0 to clear the mobile bottom bar
```

### 3.3 — Loading and error states for forms

```
Read CLAUDE.md first.

Audit all forms in the project and ensure every one has:

Loading state:
- Button shows <Loader2 className="w-4 h-4 animate-spin" /> + disabled
- All form fields disabled while submitting (disabled={loading})
- Prevent double-submit

Error state:
- API error: <div className="rounded-lg bg-destructive/10 border border-destructive/20 px-3 py-2.5 text-sm text-destructive">{error}</div>
- Show above submit button
- Clear error when user starts typing again (setError(null) in onChange)

Success state:
- Close dialog / clear form
- router.refresh() to show new data

Apply to: LoginForm, JobForm, and any future forms.
```

---

## SECTION 4 — Deployment

### 4.1 — Pre-deploy checklist

```
Run the full pre-deployment checklist for this project:

1. npx tsc --noEmit — fix ALL TypeScript errors before continuing
2. npm run lint — fix all ESLint errors
3. npm run build — must complete successfully

Then verify:
4. All pages render without console errors
5. Login flow works (redirect to /dashboard after login, redirect to /login if unauthenticated)
6. Job CRUD works: create, view list, search, filter by status, change status, delete
7. Candidate pipeline: candidates appear in correct columns, Move and Reject actions work
8. Dashboard stats show correct counts
9. Mobile layout at 375px: sidebar hidden, bottom nav visible, all grids collapsed to 1 column
10. Desktop layout at 1280px: sidebar visible, 4-column stats grid, 2-column recent section

Report any issues found.
```

### 4.2 — Vercel environment setup

```
This project deploys to Vercel from GitHub main branch.

Verify the following are in place:

1. .gitignore includes: .env.local, .env, node_modules, .next
2. .env.example exists with: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (no values)
3. next.config.ts has no hardcoded URLs
4. No process.env.* accessed directly outside of lib/ — all env access is in shared/lib/

Provide instructions for setting up the Vercel project:
- Which env vars to add in Vercel dashboard
- Which branch to auto-deploy
- Build command and output directory (defaults are fine for Next.js)
```

---

## SECTION 5 — Code Quality

### 5.1 — TypeScript strict audit

```
Read CLAUDE.md first.

Audit the entire codebase for TypeScript issues:

1. Find all `any` types and replace with proper types
2. Find all Supabase query results used without casting to domain types
3. Find all Server Actions without explicit return types
4. Find all `as` assertions that should be `satisfies` instead
5. Find all missing null checks on optional values

Fix all issues. Run npx tsc --noEmit after each fix.
Report what was changed and why.
```

### 5.2 — Extract reusable components

```
Read AGENTS.md first (Component scoping rule section).

Audit features/*/components/ for components that are used or could be used by 2+ features.

For each candidate:
1. Check if it has any feature-specific props or imports
2. If yes: generalize it with proper props interface
3. Move to shared/components/
4. Update all import paths

Specific components to check:
- Avatar/initials circle (used in both jobs candidates list and kanban cards)
- Status Badge (used in jobs and candidates)
- Empty state layout (used in jobs list and kanban columns)
- Loading spinner button pattern (used in all forms)

After moving: run npx tsc --noEmit to verify imports are correct.
```

### 5.3 — Add Zod validation to all features

```
Read CLAUDE.md and AGENTS.md first.

For every feature that writes to Supabase, ensure there is a schema.ts with Zod validation:

features/jobs/schema.ts:
- createJobSchema: title (min 2), department, location, type (enum), status (enum), description (optional)
- updateJobStatusSchema: id (uuid), status (enum)

features/candidates/schema.ts:
- updateCandidateStageSchema: id (uuid), stage (enum)

Then update all Server Actions in features/*/actions.ts to:
1. Accept `input: unknown` as parameter
2. Parse with zodSchema.safeParse(input)
3. Return { error: parsed.error.errors[0].message } on failure
4. Use parsed.data for the DB operation

Run npx tsc --noEmit after.
```
