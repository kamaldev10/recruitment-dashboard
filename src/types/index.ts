export type JobStatus = "open" | "closed" | "draft";
export type CandidateStage = "applied" | "interview" | "hired" | "rejected";

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "full-time" | "part-time" | "contract" | "remote";
  status: JobStatus;
  created_at: string;
  description?: string;
}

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

export interface Application {
  id: string;
  candidate_id: string;
  job_id: string;
  stage: CandidateStage;
  created_at: string;
  candidate?: Candidate;
  job?: Job;
}

export interface DashboardStats {
  totalJobs: number;
  totalCandidates: number;
  totalApplications: number;
  openJobs: number;
  hiredThisMonth: number;
}
