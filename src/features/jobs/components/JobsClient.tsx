"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Job, JobStatus } from "../types";
import { deleteJob, updateJobStatus } from "../actions";
import { JobForm } from "./JobForm";
import { useDebounce } from "@/shared/hooks/use-debounce";
import { EmptyState } from "@/shared/components/EmptyState";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { isJobStatus } from "@/shared/types";
import { Card, CardContent } from "@/shared/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import {
  Plus,
  Search,
  MapPin,
  Building2,
  Clock,
  Trash2,
  Loader2,
  Briefcase,
} from "lucide-react";

interface Props {
  jobs: Job[];
  initialSearch: string;
  initialStatus: string;
}

const JOB_STATUSES: JobStatus[] = ["open", "closed", "draft"];

export function JobsClient({ jobs, initialSearch, initialStatus }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [dialogOpen, setDialogOpen] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    if (debouncedSearch === initialSearch) return;
    startTransition(() => {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (status !== "all") params.set("status", status);
      const query = params.toString();
      router.push(query ? `/jobs?${query}` : "/jobs");
    });
  }, [debouncedSearch, initialSearch, status, router]);

  function handleStatusFilter(value: string) {
    setStatus(value);
    startTransition(() => {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (value !== "all") params.set("status", value);
      const query = params.toString();
      router.push(query ? `/jobs?${query}` : "/jobs");
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this job?")) return;
    await deleteJob({ id });
    router.refresh();
  }

  async function handleStatusChange(id: string, value: string) {
    if (!isJobStatus(value)) return;
    await updateJobStatus({ id, status: value });
    router.refresh();
  }

  function handleFormSuccess() {
    setDialogOpen(false);
    router.refresh();
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Job Management</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage open roles and track hiring progress
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add New Job
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Job</DialogTitle>
            </DialogHeader>
            <JobForm
              onSuccess={handleFormSuccess}
              onCancel={() => setDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={status} onValueChange={handleStatusFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
          </SelectContent>
        </Select>
        {isPending && (
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground self-center" />
        )}
      </div>

      <p className="text-sm text-muted-foreground">
        {jobs.length} job{jobs.length !== 1 ? "s" : ""} found
      </p>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {jobs.map((job) => (
          <Card
            key={job.id}
            className="border hover:shadow-md transition-shadow group"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground truncate">
                    {job.title}
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3 h-3" />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {job.type}
                    </span>
                  </div>
                </div>
                <StatusBadge status={job.status} className="flex-shrink-0" />
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                <Select
                  defaultValue={job.status}
                  onValueChange={(v) => handleStatusChange(job.id, v)}
                >
                  <SelectTrigger className="h-7 text-xs w-28 border-dashed">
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
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => handleDelete(job.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {jobs.length === 0 && (
        <EmptyState
          icon={Briefcase}
          title="No jobs found"
          description="Try adjusting your search or create a new job"
          action={
            <Button className="gap-2" onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4" />
              Add New Job
            </Button>
          }
        />
      )}
    </div>
  );
}
