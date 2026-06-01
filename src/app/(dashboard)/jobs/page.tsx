import { getJobs } from "@/features/jobs/queries";
import { JobsClient } from "@/features/jobs/components/JobsClient";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ search?: string; status?: string }>;
}

export default async function JobsPage({ searchParams }: Props) {
  const params = await searchParams;
  const { data: jobs, error } = await getJobs(params.search, params.status);
  if (error) return <p className="text-sm text-destructive p-6">{error}</p>;
  return (
    <JobsClient
      key={`${params.search ?? ""}-${params.status ?? "all"}`}
      jobs={jobs}
      initialSearch={params.search ?? ""}
      initialStatus={params.status ?? "all"}
    />
  );
}
