import Link from "next/link";
import {
  FolderKanban,
  Building2,
  Mail,
  Images,
  Newspaper,
  ArrowRight,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function AdminDashboardPage() {
  const [projects, clients, unreadMessages, media, blog] = await Promise.all([
    prisma.project.count(),
    prisma.client.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.mediaAsset.count(),
    prisma.blogPost.count(),
  ]);

  const stats = [
    {
      label: "Projects",
      value: projects,
      href: "/admin/projects",
      icon: FolderKanban,
      color: "text-blue-400",
    },
    {
      label: "Clients",
      value: clients,
      href: "/admin/clients",
      icon: Building2,
      color: "text-cyan-400",
    },
    {
      label: "Unread Messages",
      value: unreadMessages,
      href: "/admin/messages",
      icon: Mail,
      color: "text-amber-400",
    },
    {
      label: "Media Assets",
      value: media,
      href: "/admin/media",
      icon: Images,
      color: "text-violet-400",
    },
    {
      label: "Blog Posts",
      value: blog,
      href: "/admin/blog",
      icon: Newspaper,
      color: "text-emerald-400",
    },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of your portfolio content and activity."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="glass group rounded-2xl p-6 transition hover:border-primary/30"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted">{stat.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-white">
                    {stat.value}
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-sm text-primary opacity-0 transition group-hover:opacity-100">
                Manage
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
          <div className="mt-4 space-y-2">
            {[
              { href: "/admin/projects/new", label: "Add New Project" },
              { href: "/admin/blog/new", label: "Write Blog Post" },
              { href: "/admin/media", label: "Upload Media" },
              { href: "/admin/settings", label: "Update Site Settings" },
            ].map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-white/90 transition hover:bg-white/5"
              >
                {action.label}
                <ArrowRight className="h-4 w-4 text-muted" />
              </Link>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white">System Status</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">CMS Version</span>
              <span className="text-white">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Database</span>
              <span className="text-emerald-400">Connected</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Auth</span>
              <span className="text-emerald-400">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
