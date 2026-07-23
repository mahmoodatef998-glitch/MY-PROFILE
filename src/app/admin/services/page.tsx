import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function ServicesListPage() {
  const items = await prisma.service.findMany({ orderBy: [{ order: "asc" }] });

  return (
    <div>
      <PageHeader title="Services" description="Manage service offerings." createHref="/admin/services/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/services/${item.id}`}
        columns={[
          { key: "title", label: "Title" },
          { key: "slug", label: "Slug" },
          {
            key: "published",
            label: "Status",
            render: (item) => <StatusBadge published={item.published} />,
          },
          { key: "order", label: "Order", className: "w-20" },
        ]}
      />
    </div>
  );
}
