import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function ExperienceListPage() {
  const items = await prisma.experience.findMany({ orderBy: [{ order: "asc" }] });

  return (
    <div>
      <PageHeader title="Experience" createHref="/admin/experience/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/experience/${item.id}`}
        columns={[
          { key: "title", label: "Title" },
          { key: "organization", label: "Organization" },
          { key: "type", label: "Type" },
          {
            key: "published",
            label: "Status",
            render: (item) => <StatusBadge published={item.published} />,
          },
        ]}
      />
    </div>
  );
}
