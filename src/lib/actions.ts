"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  type Job,
  type Candidate,
  type JobStatus,
  type CandidateStage,
} from "@/types";

// --- Auth ---
export async function signIn(email: string, password: string) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

// --- Jobs ---
export async function getJobs(
  search?: string,
  status?: string,
): Promise<{ data: Job[]; error: string | null }> {
  const supabase = await createClient();
  let query = supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });
  if (search) query = query.ilike("title", `%${search}%`);
  if (status && status !== "all") query = query.eq("status", status);
  const { data, error } = await query;
  if (error) return { data: [], error: error.message };
  return { data: (data ?? []) as Job[], error: null };
}

export async function createJob(formData: {
  title: string;
  department: string;
  location: string;
  type: string;
  status: JobStatus;
  description: string;
}) {
  const supabase = await createClient();
  const { error } = await supabase.from("jobs").insert([formData]);
  if (error) return { error: error.message };
  revalidatePath("/jobs");
  return { error: null };
}

export async function updateJobStatus(id: string, status: JobStatus) {
  const supabase = await createClient();
  const { error } = await supabase.from("jobs").update({ status }).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/jobs");
  return { error: null };
}

export async function deleteJob(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("jobs").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/jobs");
  return { error: null };
}

// --- Candidates ---
export async function getCandidates(
  stage?: CandidateStage,
): Promise<{ data: Candidate[]; error: string | null }> {
  const supabase = await createClient();
  let query = supabase
    .from("candidates")
    .select("*, jobs(title)")
    .order("applied_at", { ascending: false });
  if (stage) query = query.eq("stage", stage);
  const { data, error } = await query;
  if (error) return { data: [], error: error.message };
  const mapped: Candidate[] = (data ?? []).map((c) => ({
    id: c.id as string,
    name: c.name as string,
    email: c.email as string,
    phone: c.phone as string | undefined,
    stage: c.stage as CandidateStage,
    job_id: c.job_id as string,
    applied_at: c.applied_at as string,
    job_title: (c.jobs as { title?: string } | null)?.title ?? "—",
  }));
  return { data: mapped, error: null };
}

export async function updateCandidateStage(id: string, stage: CandidateStage) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("candidates")
    .update({ stage })
    .eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/candidates");
  return { error: null };
}

// --- Dashboard stats ---
export async function getDashboardStats() {
  const supabase = await createClient();
  const [jobs, candidates, applications] = await Promise.all([
    supabase.from("jobs").select("id, status"),
    supabase.from("candidates").select("id"),
    supabase.from("candidates").select("id, stage, applied_at"),
  ]);

  const now = new Date();
  const startOfMonth = new Date(
    now.getFullYear(),
    now.getMonth(),
    1,
  ).toISOString();

  const hiredThisMonth = (
    (applications.data ?? []) as { stage: string; applied_at: string }[]
  ).filter((a) => a.stage === "hired" && a.applied_at >= startOfMonth).length;

  return {
    totalJobs: jobs.data?.length ?? 0,
    openJobs: ((jobs.data ?? []) as { status: string }[]).filter(
      (j) => j.status === "open",
    ).length,
    totalCandidates: candidates.data?.length ?? 0,
    totalApplications: applications.data?.length ?? 0,
    hiredThisMonth,
  };
}
