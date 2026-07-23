import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function SkillsListPage() {
  const items = await prisma.skill.findMany({ orderBy: [{ order: "asc" }] });

  return (
    <div>
      <PageHeader title="Skills" createHref="/admin/skills/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/skills/${item.id}`}
        columns={[
          { key: "name", label: "Name" },
          { key: "category", label: "Category" },
          { key: "level", label: "Level", className: "w-20" },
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
