import { getJobs } from "@/lib/actions";
import { JobsClient } from "./jobs-client";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ search?: string; status?: string }>;
}

export default async function JobsPage({ searchParams }: Props) {
  const params = await searchParams;
  const { data: jobs } = await getJobs(params.search, params.status);
  return (
    <JobsClient
      jobs={jobs}
      initialSearch={params.search ?? ""}
      initialStatus={params.status ?? "all"}
    />
  );
}
