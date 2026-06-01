"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/shared/lib/supabase/server";
import { zodErrorMessage } from "@/shared/lib/zod";
import { updateCandidateStageSchema } from "./schema";

export async function updateCandidateStage(
  input: unknown,
): Promise<{ error: string | null }> {
  const parsed = updateCandidateStageSchema.safeParse(input);
  if (!parsed.success) return { error: zodErrorMessage(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase
    .from("candidates")
    .update({ stage: parsed.data.stage })
    .eq("id", parsed.data.id);
  if (error) return { error: error.message };
  revalidatePath("/candidates");
  return { error: null };
}
