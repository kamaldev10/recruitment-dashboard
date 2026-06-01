import { getCandidates } from "@/features/candidates/queries";
import { CandidatesClient } from "@/features/candidates/components/CandidatesClient";

export const dynamic = "force-dynamic";

export default async function CandidatesPage() {
  const { data: candidates, error } = await getCandidates();
  if (error)
    return <p className="text-sm text-destructive p-6">{error}</p>;
  return <CandidatesClient candidates={candidates} />;
}
