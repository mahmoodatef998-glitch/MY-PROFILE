import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function TechnologiesListPage() {
  const items = await prisma.technology.findMany({ orderBy: [{ order: "asc" }] });

  return (
    <div>
      <PageHeader title="Technologies" createHref="/admin/technologies/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/technologies/${item.id}`}
        columns={[
          { key: "name", label: "Name" },
          { key: "category", label: "Category" },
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
