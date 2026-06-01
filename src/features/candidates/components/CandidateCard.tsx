"use client";

import type { Candidate, CandidateStage } from "../types";
import { AvatarInitials } from "@/shared/components/AvatarInitials";
import { ArrowRight } from "lucide-react";

interface Props {
  candidate: Candidate;
  stage: CandidateStage;
  onAdvance: (candidate: Candidate) => void;
  onReject: (candidate: Candidate) => void;
}

export function CandidateCard({
  candidate,
  stage,
  onAdvance,
  onReject,
}: Props) {
  return (
    <div className="bg-white rounded-xl border shadow-sm p-3.5 group hover:shadow-md transition-shadow">
      <div className="flex items-start gap-2.5">
        <AvatarInitials name={candidate.name} className="mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {candidate.name}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {candidate.email}
          </p>
          {candidate.job_title && (
            <p className="text-xs text-primary/70 mt-0.5 truncate">
              ↳ {candidate.job_title}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-slate-100">
        <p className="text-[10px] text-muted-foreground flex-1">
          {new Date(candidate.applied_at).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </p>
        <div className="flex items-center gap-1.5 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-150">
          {stage !== "hired" && (
            <button
              type="button"
              onClick={() => onAdvance(candidate)}
              className="flex items-center gap-1 text-[10px] font-semibold text-primary hover:bg-primary/10 px-2 py-1 rounded-md transition-colors h-10 md:h-auto"
            >
              Move <ArrowRight className="w-3 h-3" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onReject(candidate)}
            className="text-[10px] font-semibold text-red-400 hover:bg-red-50 px-2 py-1 rounded-md transition-colors h-10 md:h-auto"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
