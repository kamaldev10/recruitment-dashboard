"use client";

import { useRouter } from "next/navigation";
import type { Candidate, CandidateStage } from "../types";
import { updateCandidateStage } from "../actions";
import { KanbanBoard } from "./KanbanBoard";

interface Props {
  candidates: Candidate[];
}

export function CandidatesClient({ candidates }: Props) {
  const router = useRouter();

  async function advance(candidate: Candidate) {
    const order: CandidateStage[] = ["applied", "interview", "hired"];
    const idx = order.indexOf(candidate.stage);
    if (idx === order.length - 1) return;
    await updateCandidateStage({
      id: candidate.id,
      stage: order[idx + 1],
    });
    router.refresh();
  }

  async function reject(candidate: Candidate) {
    if (!confirm(`Reject ${candidate.name}?`)) return;
    await updateCandidateStage({ id: candidate.id, stage: "rejected" });
    router.refresh();
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Candidate Pipeline</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {candidates.length} total candidate
          {candidates.length !== 1 ? "s" : ""}
        </p>
      </div>

      <KanbanBoard
        candidates={candidates}
        onAdvance={advance}
        onReject={reject}
      />
    </div>
  );
}
