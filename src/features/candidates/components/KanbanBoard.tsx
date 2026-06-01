"use client";

import type { Candidate, CandidateStage } from "../types";
import { KanbanColumn } from "./KanbanColumn";
import { AvatarInitials } from "@/shared/components/AvatarInitials";

interface Props {
  candidates: Candidate[];
  onAdvance: (candidate: Candidate) => void;
  onReject: (candidate: Candidate) => void;
}

const STAGES: {
  id: CandidateStage;
  label: string;
  color: string;
  bg: string;
  countColor: string;
}[] = [
  {
    id: "applied",
    label: "Applied",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-100",
    countColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "interview",
    label: "Interview",
    color: "text-violet-600",
    bg: "bg-violet-50 border-violet-100",
    countColor: "bg-violet-100 text-violet-700",
  },
  {
    id: "hired",
    label: "Hired",
    color: "text-emerald-600",
    bg: "bg-emerald-50 border-emerald-100",
    countColor: "bg-emerald-100 text-emerald-700",
  },
];

export function KanbanBoard({ candidates, onAdvance, onReject }: Props) {
  const byStage = (stage: CandidateStage) =>
    candidates.filter((c) => c.stage === stage);

  const rejected = candidates.filter((c) => c.stage === "rejected");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STAGES.map((stage) => (
          <KanbanColumn
            key={stage.id}
            stage={stage.id}
            label={stage.label}
            color={stage.color}
            bg={stage.bg}
            countColor={stage.countColor}
            candidates={byStage(stage.id)}
            onAdvance={onAdvance}
            onReject={onReject}
          />
        ))}
      </div>

      {rejected.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">
            Rejected ({rejected.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {rejected.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 opacity-60"
              >
                <div className="flex items-center gap-2">
                  <AvatarInitials name={candidate.name} size="sm" muted />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {candidate.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {candidate.job_title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
