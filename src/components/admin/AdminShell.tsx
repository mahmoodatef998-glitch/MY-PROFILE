"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Briefcase,
  Building2,
  Quote,
  Newspaper,
  Cpu,
  Sparkles,
  Clock,
  Award,
  Images,
  Mail,
  Settings,
  Search,
  BarChart3,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { ADMIN_NAV } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap = {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Briefcase,
  Building2,
  Quote,
  Newspaper,
  Cpu,
  Sparkles,
  Timeline: Clock,
  Award,
  Images,
  Mail,
  Settings,
  Search,
  BarChart3,
} as const;

type AdminShellProps = {
  children: React.ReactNode;
  user: { name: string; email: string };
};

export function AdminShell({ children, user }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const sidebar = (
    <aside className="flex h-full flex-col">
      <div className="border-b border-white/10 px-5 py-6">
        <Link href="/admin" className="block">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Atef Systems
          </p>
          <p className="mt-1 text-lg font-semibold text-white">Admin CMS</p>
        </Link>
      </div>

      <nav className="admin-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {ADMIN_NAV.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] ?? LayoutDashboard;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                active
                  ? "bg-primary/20 text-white"
                  : "text-muted hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <Link
          href="/"
          target="_blank"
          className="mb-3 flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-white"
        >
          <ExternalLink className="h-4 w-4" />
          View Site
        </Link>
        <div className="rounded-xl bg-white/[0.03] px-3 py-3">
          <p className="truncate text-sm font-medium text-white">{user.name}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid-bg pointer-events-none fixed inset-0 opacity-40" />
      <div className="relative flex min-h-screen">
        <div className="hidden w-64 shrink-0 border-r border-white/10 bg-[#030a18]/90 lg:block">
          {sidebar}
        </div>

        {mobileOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setMobileOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-64 border-r border-white/10 bg-[#030a18]">
              {sidebar}
            </div>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl">
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <button
                type="button"
                className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-white lg:hidden"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              <div className="hidden text-sm text-muted lg:block">
                Enterprise content management
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden text-sm text-white/80 sm:block">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-white"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </header>

          <main className="admin-scrollbar flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
