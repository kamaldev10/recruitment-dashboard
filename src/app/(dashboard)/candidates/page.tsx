import { getCandidates } from "@/lib/actions";
import { CandidatesClient } from "./candidates-client";

export const dynamic = "force-dynamic";

export default async function CandidatesPage() {
  const { data: candidates } = await getCandidates();
  return <CandidatesClient candidates={candidates} />;
}
