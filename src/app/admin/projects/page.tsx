import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function ProjectsListPage() {
  const projects = await prisma.project.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Manage portfolio projects and case deliverables."
        createHref="/admin/projects/new"
        createLabel="New Project"
      />
      <DataTable
        data={projects}
        editHref={(item) => `/admin/projects/${item.id}`}
        columns={[
          { key: "title", label: "Title" },
          { key: "industry", label: "Industry" },
          {
            key: "published",
            label: "Status",
            render: (item) => (
              <div className="flex gap-2">
                <StatusBadge published={item.published} />
                {item.featured && <StatusBadge featured />}
              </div>
            ),
          },
          { key: "order", label: "Order", className: "w-20" },
        ]}
      />
    </div>
  );
}
