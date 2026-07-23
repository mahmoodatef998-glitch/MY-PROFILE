import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  FolderKanban,
  FileText,
  Briefcase,
  Building2,
  Newspaper,
  Mail,
  BarChart3,
  TrendingUp,
} from "lucide-react";

export default async function AnalyticsPage() {
  const [projects, caseStudies, services, clients, blog, messages] =
    await Promise.all([
      prisma.project.count(),
      prisma.caseStudy.count(),
      prisma.service.count(),
      prisma.client.count(),
      prisma.blogPost.count(),
      prisma.contactMessage.count(),
    ]);

  const contentCounts = [
    { label: "Projects", value: projects, icon: FolderKanban },
    { label: "Case Studies", value: caseStudies, icon: FileText },
    { label: "Services", value: services, icon: Briefcase },
    { label: "Clients", value: clients, icon: Building2 },
    { label: "Blog Posts", value: blog, icon: Newspaper },
    { label: "Messages", value: messages, icon: Mail },
  ];

  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Traffic insights and content performance overview."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/20 p-3">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted">Total Visits</p>
              <p className="text-2xl font-semibold text-white">—</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted">
            Connect Google Analytics to track visitor traffic.
          </p>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-accent/20 p-3">
              <TrendingUp className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted">Top Pages</p>
              <p className="text-2xl font-semibold text-white">—</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted">
            Page-level analytics will appear here once GA is connected.
          </p>
        </div>

        <div className="glass rounded-2xl p-6 sm:col-span-2 lg:col-span-1">
          <p className="text-sm font-medium text-white">GA Integration</p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Add your Google Analytics measurement ID to track visits, bounce
            rate, and top-performing pages. This placeholder shows current
            content inventory until analytics is configured.
          </p>
        </div>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-white">Content Inventory</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contentCounts.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">{item.label}</p>
                  <p className="mt-1 text-2xl font-semibold text-white">
                    {item.value}
                  </p>
                </div>
                <Icon className="h-5 w-5 text-muted" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
