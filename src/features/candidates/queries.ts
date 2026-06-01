import { createClient } from "@/shared/lib/supabase/server";
import type { Candidate, CandidateStage } from "./types";

type CandidateRow = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  stage: CandidateStage;
  job_id: string;
  applied_at: string;
  jobs: { title?: string } | null;
};

function mapCandidate(row: CandidateRow): Candidate {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone ?? undefined,
    stage: row.stage,
    job_id: row.job_id,
    applied_at: row.applied_at,
    job_title: row.jobs?.title ?? "—",
  };
}

export async function getCandidates(
  stage?: CandidateStage,
): Promise<{ data: Candidate[]; error: string | null }> {
  const supabase = await createClient();
  let query = supabase
    .from("candidates")
    .select("id, name, email, phone, stage, job_id, applied_at, jobs(title)")
    .order("applied_at", { ascending: false });
  if (stage) query = query.eq("stage", stage);
  const { data, error } = await query;
  if (error) return { data: [], error: error.message };
  return {
    data: (data ?? []).map((row) => mapCandidate(row as CandidateRow)),
    error: null,
  };
}

export async function getCandidateById(
  id: string,
): Promise<{ data: Candidate | null; error: string | null }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("candidates")
    .select("id, name, email, phone, stage, job_id, applied_at, jobs(title)")
    .eq("id", id)
    .single();
  if (error) return { data: null, error: error.message };
  return { data: mapCandidate(data as CandidateRow), error: null };
}
