import { z } from "zod";

export const createJobSchema = z.object({
  title: z.string().min(2, "Title is required"),
  department: z.string().min(1, "Department is required"),
  location: z.string().min(1, "Location is required"),
  type: z.enum(["full-time", "part-time", "contract", "remote"]),
  status: z.enum(["open", "closed", "draft"]),
  description: z.string().optional(),
});

export const updateJobStatusSchema = z.object({
  id: z.string().uuid("Invalid job ID"),
  status: z.enum(["open", "closed", "draft"]),
});

export const deleteJobSchema = z.object({
  id: z.string().uuid("Invalid job ID"),
});

export type CreateJobInput = z.infer<typeof createJobSchema>;
