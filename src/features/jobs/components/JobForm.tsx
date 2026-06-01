"use client";

import { useState } from "react";
import type { JobStatus } from "../types";
import type { CreateJobInput } from "../schema";
import { createJobSchema } from "../schema";
import { createJob } from "../actions";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { FormError } from "@/shared/components/FormError";
import { SubmitButton } from "@/shared/components/SubmitButton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";

const JOB_TYPES = [
  "full-time",
  "part-time",
  "contract",
  "remote",
] as const satisfies readonly CreateJobInput["type"][];

const JOB_STATUSES = ["open", "closed", "draft"] as const satisfies readonly JobStatus[];

const INITIAL_FORM = {
  title: "",
  department: "",
  location: "",
  type: "full-time",
  status: "open",
  description: "",
} satisfies CreateJobInput;

interface Props {
  onSuccess: () => void;
  onCancel: () => void;
}

export function JobForm({ onSuccess, onCancel }: Props) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<CreateJobInput>(INITIAL_FORM);

  function updateField<K extends keyof CreateJobInput>(
    key: K,
    value: CreateJobInput[K],
  ) {
    setError(null);
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);
    const result = await createJob(form);
    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }
    setForm(INITIAL_FORM);
    setLoading(false);
    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="md:col-span-2 space-y-1">
          <label className="text-sm font-medium">
            Job Title <span className="text-destructive">*</span>
          </label>
          <Input
            placeholder="e.g. Senior Frontend Engineer"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">
            Department <span className="text-destructive">*</span>
          </label>
          <Input
            placeholder="Engineering"
            value={form.department}
            onChange={(e) => updateField("department", e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">
            Location <span className="text-destructive">*</span>
          </label>
          <Input
            placeholder="Jakarta / Remote"
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Type</label>
          <Select
            value={form.type}
            onValueChange={(v) => {
              const parsed = createJobSchema.shape.type.safeParse(v);
              if (parsed.success) updateField("type", parsed.data);
            }}
            disabled={loading}
          >
            <SelectTrigger disabled={loading}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {JOB_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Status</label>
          <Select
            value={form.status}
            onValueChange={(v) => {
              const parsed = createJobSchema.shape.status.safeParse(v);
              if (parsed.success) updateField("status", parsed.data);
            }}
            disabled={loading}
          >
            <SelectTrigger disabled={loading}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {JOB_STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2 space-y-1">
          <label className="text-sm font-medium">Description</label>
          <textarea
            className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none min-h-[80px] disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Job description..."
            value={form.description ?? ""}
            onChange={(e) => updateField("description", e.target.value)}
            disabled={loading}
          />
        </div>
      </div>
      {error && <FormError message={error} />}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <SubmitButton loading={loading}>Create Job</SubmitButton>
      </div>
    </form>
  );
}
