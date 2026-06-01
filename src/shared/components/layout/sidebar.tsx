"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Briefcase, Users, LogOut } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { signOut } from "@/features/auth/actions";
import Image from "next/image";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/jobs", label: "Job Management", icon: Briefcase },
  { href: "/candidates", label: "Candidate Pipeline", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex fixed left-0 top-0 z-40 flex-col w-60 h-screen sidebar-gradient text-sidebar-foreground">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/8">
        <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center shrink-0">
          <Image
            src="/images/inovtek-logo.png"
            alt="Inovtek TalentHub logo"
            height={32}
            width={32}
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-white leading-none">
            Inovtek TalentHub
          </p>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Recruitment Portal
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-2 mb-3">
          Main Menu
        </p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
                active
                  ? "bg-blue-500/20 text-white border border-blue-500/30"
                  : "text-slate-400 hover:text-white hover:bg-white/6",
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4 shrink-0",
                  active ? "text-blue-400" : "",
                )}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Sign Out */}
      <div className="px-3 pb-4 border-t border-white/8 pt-4">
        <form action={signOut}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/6 transition-all duration-150"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
