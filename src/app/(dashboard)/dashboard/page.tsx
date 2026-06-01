import { getDashboardStats } from "@/features/dashboard/queries";
import { getJobs } from "@/features/jobs/queries";
import { getCandidates } from "@/features/candidates/queries";
import { StatCard } from "@/features/dashboard/components/StatCard";
import { EmptyState } from "@/shared/components/EmptyState";
import {
  Briefcase,
  Users,
  FileText,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { AvatarInitials } from "@/shared/components/AvatarInitials";
import { Button } from "@/shared/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, { data: recentJobs }, { data: recentCandidates }] =
    await Promise.all([getDashboardStats(), getJobs(), getCandidates()]);

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back — here&apos;s what&apos;s happening
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Jobs"
          value={stats.totalJobs}
          sub={`${stats.openJobs} currently open`}
          icon={Briefcase}
          iconColor="text-blue-500"
          iconBg="bg-blue-50"
        />
        <StatCard
          title="Total Candidates"
          value={stats.totalCandidates}
          sub="All applicants"
          icon={Users}
          iconColor="text-violet-500"
          iconBg="bg-violet-50"
        />
        <StatCard
          title="Total Applications"
          value={stats.totalApplications}
          sub="Across all positions"
          icon={FileText}
          iconColor="text-amber-500"
          iconBg="bg-amber-50"
        />
        <StatCard
          title="Hired This Month"
          value={stats.hiredThisMonth}
          sub="Successful placements"
          icon={TrendingUp}
          iconColor="text-emerald-500"
          iconBg="bg-emerald-50"
        />
      </div>

      {/* Recent sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Jobs */}
        <Card className="rounded-xl border bg-card">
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
            {recentJobs.length === 0 ? (
              <EmptyState
                icon={Briefcase}
                title="No jobs yet"
                description="Create your first job posting to get started"
                action={
                  <Button asChild size="sm">
                    <Link href="/jobs">Add New Job</Link>
                  </Button>
                }
              />
            ) : (
              recentJobs.slice(0, 5).map((job) => (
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
                <StatusBadge status={job.status} />
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent Candidates */}
        <Card className="rounded-xl border bg-card">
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
            {recentCandidates.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No candidates yet"
                description="Candidates will appear here once they apply"
                action={
                  <Button asChild size="sm" variant="outline">
                    <Link href="/candidates">View Pipeline</Link>
                  </Button>
                }
              />
            ) : (
              recentCandidates.slice(0, 5).map((candidate) => (
                <div
                  key={candidate.id}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                <div className="flex items-center gap-3">
                  <AvatarInitials name={candidate.name} />
                  <div>
                      <p className="text-sm font-medium">{candidate.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {candidate.job_title}
                      </p>
                    </div>
                  </div>
                <StatusBadge status={candidate.stage} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
