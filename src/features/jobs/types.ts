export type JobStatus = "open" | "closed" | "draft";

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
