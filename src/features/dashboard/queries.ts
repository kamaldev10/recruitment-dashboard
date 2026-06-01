import { createClient } from "@/shared/lib/supabase/server";
import type { DashboardStats } from "./types";

type JobStatusRow = { id: string; status: string };
type ApplicationRow = { id: string; stage: string; applied_at: string };

export async function getDashboardStats(): Promise<DashboardStats> {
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

  const jobRows = (jobs.data ?? []) as JobStatusRow[];
  const applicationRows = (applications.data ?? []) as ApplicationRow[];

  const hiredThisMonth = applicationRows.filter(
    (a) => a.stage === "hired" && a.applied_at >= startOfMonth,
  ).length;

  return {
    totalJobs: jobRows.length,
    openJobs: jobRows.filter((j) => j.status === "open").length,
    totalCandidates: candidates.data?.length ?? 0,
    totalApplications: applicationRows.length,
    hiredThisMonth,
  };
}
