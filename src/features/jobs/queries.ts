import { createClient } from "@/shared/lib/supabase/server";
import type { Job, JobStatus } from "./types";

type JobRow = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: Job["type"];
  status: JobStatus;
  created_at: string;
  description: string | null;
};

function mapJob(row: JobRow): Job {
  return {
    id: row.id,
    title: row.title,
    department: row.department,
    location: row.location,
    type: row.type,
    status: row.status,
    created_at: row.created_at,
    description: row.description ?? undefined,
  };
}

export async function getJobs(
  search?: string,
  status?: string,
): Promise<{ data: Job[]; error: string | null }> {
  const supabase = await createClient();
  let query = supabase
    .from("jobs")
    .select(
      "id, title, department, location, type, status, created_at, description",
    )
    .order("created_at", { ascending: false });
  if (search) query = query.ilike("title", `%${search}%`);
  if (status && status !== "all") query = query.eq("status", status);
  const { data, error } = await query;
  if (error) return { data: [], error: error.message };
  return { data: (data ?? []).map((row) => mapJob(row as JobRow)), error: null };
}

export async function getJobById(
  id: string,
): Promise<{ data: Job | null; error: string | null }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("jobs")
    .select(
      "id, title, department, location, type, status, created_at, description",
    )
    .eq("id", id)
    .single();
  if (error) return { data: null, error: error.message };
  return { data: mapJob(data as JobRow), error: null };
}
