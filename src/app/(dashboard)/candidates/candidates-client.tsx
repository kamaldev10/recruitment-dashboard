"use client";

import { useRouter } from "next/navigation";
import { Candidate, CandidateStage } from "@/types";
import { updateCandidateStage } from "@/lib/actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface Props {
  candidates: Candidate[];
}

const STAGES: {
  id: CandidateStage;
  label: string;
  color: string;
  bg: string;
  count_color: string;
}[] = [
  {
    id: "applied",
    label: "Applied",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-100",
    count_color: "bg-blue-100 text-blue-700",
  },
  {
    id: "interview",
    label: "Interview",
    color: "text-violet-600",
    bg: "bg-violet-50 border-violet-100",
    count_color: "bg-violet-100 text-violet-700",
  },
  {
    id: "hired",
    label: "Hired",
    color: "text-emerald-600",
    bg: "bg-emerald-50 border-emerald-100",
    count_color: "bg-emerald-100 text-emerald-700",
  },
];

export function CandidatesClient({ candidates }: Props) {
  const router = useRouter();

  async function advance(candidate: Candidate) {
    const order: CandidateStage[] = ["applied", "interview", "hired"];
    const idx = order.indexOf(candidate.stage);
    if (idx === order.length - 1) return;
    await updateCandidateStage(candidate.id, order[idx + 1]);
    router.refresh();
  }

  async function reject(candidate: Candidate) {
    if (!confirm(`Reject ${candidate.name}?`)) return;
    await updateCandidateStage(candidate.id, "rejected");
    router.refresh();
  }

  const byStage = (stage: CandidateStage) =>
    candidates.filter((c) => c.stage === stage);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Candidate Pipeline</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {candidates.length} total candidate
          {candidates.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Kanban */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STAGES.map((stage) => {
          const stageCandidates = byStage(stage.id);
          return (
            <div
              key={stage.id}
              className={`rounded-xl border p-4 ${stage.bg} min-h-[300px]`}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className={`text-sm font-semibold ${stage.color}`}>
                  {stage.label}
                </h2>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${stage.count_color}`}
                >
                  {stageCandidates.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {stageCandidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="bg-white rounded-xl border border-white shadow-sm p-3.5 group hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0 mt-0.5">
                        {candidate.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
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
                        {new Date(candidate.applied_at).toLocaleDateString(
                          "en-GB",
                          { day: "2-digit", month: "short", year: "numeric" },
                        )}
                      </p>
                      {stage.id !== "hired" && (
                        <button
                          onClick={() => advance(candidate)}
                          className="flex items-center gap-1 text-[10px] font-semibold text-primary hover:bg-primary/10 px-2 py-1 rounded-md transition-colors"
                        >
                          Move <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                      <button
                        onClick={() => reject(candidate)}
                        className="text-[10px] font-semibold text-red-400 hover:bg-red-50 px-2 py-1 rounded-md transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}

                {stageCandidates.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">No candidates</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Rejected */}
      {candidates.filter((c) => c.stage === "rejected").length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">
            Rejected ({candidates.filter((c) => c.stage === "rejected").length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {candidates
              .filter((c) => c.stage === "rejected")
              .map((candidate) => (
                <div
                  key={candidate.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 opacity-60"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-300 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                      {candidate.name.charAt(0).toUpperCase()}
                    </div>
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
