import { z } from "zod";

export const updateCandidateStageSchema = z.object({
  id: z.string().uuid("Invalid candidate ID"),
  stage: z.enum(["applied", "interview", "hired", "rejected"]),
});
