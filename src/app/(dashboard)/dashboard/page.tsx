import { getDashboardStats, getJobs, getCandidates } from "@/lib/actions";
import {
  Briefcase,
  Users,
  FileText,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, { data: recentJobs }, { data: recentCandidates }] =
    await Promise.all([getDashboardStats(), getJobs(), getCandidates()]);

  const statCards = [
    {
      title: "Total Jobs",
      value: stats.totalJobs,
      sub: `${stats.openJobs} currently open`,
      icon: Briefcase,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      title: "Total Candidates",
      value: stats.totalCandidates,
      sub: "All applicants",
      icon: Users,
      color: "text-violet-500",
      bg: "bg-violet-50",
    },
    {
      title: "Applications",
      value: stats.totalApplications,
      sub: "Across all positions",
      icon: FileText,
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
    {
      title: "Hired This Month",
      value: stats.hiredThisMonth,
      sub: "Successful placements",
      icon: TrendingUp,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back — here's what's happening
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Card
            key={card.title}
            className="stat-card-glow border-0 hover:shadow-md transition-shadow"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {card.title}
                  </p>
                  <p className="text-3xl font-bold text-foreground mt-1.5">
                    {card.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {card.sub}
                  </p>
                </div>
                <div
                  className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center flex-shrink-0`}
                >
                  <card.icon className={`w-5 h-5 ${card.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Jobs */}
        <Card className="border-0 stat-card-glow">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Jobs</CardTitle>
              <Link
                href="/jobs"
                className="text-xs text-primary flex items-center gap-1 hover:underline"
              >
                View all <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentJobs.slice(0, 5).map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div>
                  <p className="text-sm font-medium">{job.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {job.department} · {job.location}
                  </p>
                </div>
                <Badge variant={job.status as "open" | "closed" | "draft"}>
                  {job.status}
                </Badge>
              </div>
            ))}
            {recentJobs.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No jobs yet
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent Candidates */}
        <Card className="border-0 stat-card-glow">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Candidates</CardTitle>
              <Link
                href="/candidates"
                className="text-xs text-primary flex items-center gap-1 hover:underline"
              >
                View all <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentCandidates.slice(0, 5).map((candidate) => (
              <div
                key={candidate.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                    {candidate.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{candidate.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {candidate.job_title}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={
                    candidate.stage as
                      | "applied"
                      | "interview"
                      | "hired"
                      | "rejected"
                  }
                >
                  {candidate.stage}
                </Badge>
              </div>
            ))}
            {recentCandidates.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No candidates yet
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
