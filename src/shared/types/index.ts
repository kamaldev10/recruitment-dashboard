import type { CandidateStage } from "@/features/candidates/types";
import type { JobStatus } from "@/features/jobs/types";

export type StatusVariant = JobStatus | CandidateStage;

export function isJobStatus(value: string): value is JobStatus {
  return value === "open" || value === "closed" || value === "draft";
}

export function isCandidateStage(value: string): value is CandidateStage {
  return (
    value === "applied" ||
    value === "interview" ||
    value === "hired" ||
    value === "rejected"
  );
}

export function isStatusVariant(value: string): value is StatusVariant {
  return isJobStatus(value) || isCandidateStage(value);
}
