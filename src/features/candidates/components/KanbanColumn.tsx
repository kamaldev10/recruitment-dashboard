"use client";

import type { Candidate, CandidateStage } from "../types";
import { CandidateCard } from "./CandidateCard";
import { EmptyState } from "@/shared/components/EmptyState";
import { Users } from "lucide-react";

interface Props {
  stage: CandidateStage;
  label: string;
  color: string;
  bg: string;
  countColor: string;
  candidates: Candidate[];
  onAdvance: (candidate: Candidate) => void;
  onReject: (candidate: Candidate) => void;
}

export function KanbanColumn({
  stage,
  label,
  color,
  bg,
  countColor,
  candidates,
  onAdvance,
  onReject,
}: Props) {
  return (
    <div className={`rounded-xl border p-4 ${bg} min-h-[300px]`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className={`text-sm font-semibold ${color}`}>{label}</h2>
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${countColor}`}
        >
          {candidates.length}
        </span>
      </div>

      <div className="space-y-2.5">
        {candidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            stage={stage}
            onAdvance={onAdvance}
            onReject={onReject}
          />
        ))}

        {candidates.length === 0 && (
          <EmptyState
            icon={Users}
            title="No candidates"
            description="Candidates will appear here as they progress"
            className="py-8"
          />
        )}
      </div>
    </div>
  );
}
