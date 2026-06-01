export type CandidateStage = "applied" | "interview" | "hired" | "rejected";

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  stage: CandidateStage;
  job_id: string;
  job_title?: string;
  applied_at: string;
  avatar_url?: string;
}
