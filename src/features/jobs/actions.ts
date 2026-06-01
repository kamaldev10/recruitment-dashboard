"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/shared/lib/supabase/server";
import { zodErrorMessage } from "@/shared/lib/zod";
import {
  createJobSchema,
  updateJobStatusSchema,
  deleteJobSchema,
} from "./schema";

export async function createJob(
  input: unknown,
): Promise<{ error: string | null }> {
  const parsed = createJobSchema.safeParse(input);
  if (!parsed.success) return { error: zodErrorMessage(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.from("jobs").insert([parsed.data]);
  if (error) return { error: error.message };
  revalidatePath("/jobs");
  return { error: null };
}

export async function updateJobStatus(
  input: unknown,
): Promise<{ error: string | null }> {
  const parsed = updateJobStatusSchema.safeParse(input);
  if (!parsed.success) return { error: zodErrorMessage(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase
    .from("jobs")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id);
  if (error) return { error: error.message };
  revalidatePath("/jobs");
  return { error: null };
}

export async function deleteJob(
  input: unknown,
): Promise<{ error: string | null }> {
  const parsed = deleteJobSchema.safeParse(input);
  if (!parsed.success) return { error: zodErrorMessage(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase
    .from("jobs")
    .delete()
    .eq("id", parsed.data.id);
  if (error) return { error: error.message };
  revalidatePath("/jobs");
  return { error: null };
}
