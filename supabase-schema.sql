-- =============================================
-- Inovtek Cipta Digital Recruitment Dashboard
-- Supabase Schema
-- =============================================
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor)

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- JOBS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.jobs (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title       TEXT NOT NULL,
  department  TEXT NOT NULL,
  location    TEXT NOT NULL,
  type        TEXT NOT NULL DEFAULT 'full-time'
                CHECK (type IN ('full-time', 'part-time', 'contract', 'remote')),
  status      TEXT NOT NULL DEFAULT 'open'
                CHECK (status IN ('open', 'closed', 'draft')),
  description TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================
-- CANDIDATES TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.candidates (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  stage      TEXT NOT NULL DEFAULT 'applied'
               CHECK (stage IN ('applied', 'interview', 'hired', 'rejected')),
  job_id     UUID REFERENCES public.jobs(id) ON DELETE SET NULL,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================
ALTER TABLE public.jobs       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidates ENABLE ROW LEVEL SECURITY;

-- Authenticated users can do everything
CREATE POLICY "auth_jobs_all" ON public.jobs
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "auth_candidates_all" ON public.candidates
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- =============================================
-- SEED DATA (optional demo data)
-- =============================================
INSERT INTO public.jobs (title, department, location, type, status, description) VALUES
  ('Senior Frontend Engineer',  'Engineering', 'Jakarta / Remote', 'full-time',  'open',   'Build beautiful user interfaces with React and TypeScript.'),
  ('Product Manager',           'Product',     'Jakarta',          'full-time',  'open',   'Own the product roadmap and work cross-functionally.'),
  ('Backend Engineer (Go)',      'Engineering', 'Remote',           'full-time',  'open',   'Design and build scalable APIs in Go.'),
  ('UX Designer',               'Design',      'Jakarta',          'full-time',  'open',   'Lead design for our core product.'),
  ('DevOps Engineer',           'Infrastructure', 'Remote',         'contract',   'draft',  'Manage our cloud infrastructure on AWS.'),
  ('Data Analyst',              'Data',        'Jakarta',          'full-time',  'closed', 'Analyse product metrics and business KPIs.');

-- Seed candidates (job_id will reference the jobs inserted above)
WITH job_ids AS (
  SELECT id, title FROM public.jobs
)
INSERT INTO public.candidates (name, email, phone, stage, job_id, applied_at)
SELECT
  v.name, v.email, v.phone, v.stage::text,
  (SELECT id FROM job_ids WHERE title = v.job_title LIMIT 1),
  v.applied_at::timestamptz
FROM (VALUES
  ('Andi Prasetyo',    'andi@example.com',    '+6281234567890', 'interview', 'Senior Frontend Engineer',  NOW() - INTERVAL '15 days'),
  ('Siti Rahayu',      'siti@example.com',    '+6281234567891', 'applied',   'Senior Frontend Engineer',  NOW() - INTERVAL '10 days'),
  ('Budi Santoso',     'budi@example.com',    '+6281234567892', 'hired',     'Product Manager',           NOW() - INTERVAL '30 days'),
  ('Dewi Kusuma',      'dewi@example.com',    '+6281234567893', 'applied',   'UX Designer',               NOW() - INTERVAL '5 days'),
  ('Reza Firmansyah',  'reza@example.com',    '+6281234567894', 'interview', 'Backend Engineer (Go)',      NOW() - INTERVAL '20 days'),
  ('Nur Hidayah',      'nur@example.com',     '+6281234567895', 'rejected',  'Data Analyst',              NOW() - INTERVAL '40 days'),
  ('Faisal Akbar',     'faisal@example.com',  '+6281234567896', 'applied',   'DevOps Engineer',           NOW() - INTERVAL '3 days'),
  ('Lestari Wulandari','lestari@example.com', '+6281234567897', 'interview', 'UX Designer',               NOW() - INTERVAL '8 days')
) AS v(name, email, phone, stage, job_title, applied_at);
