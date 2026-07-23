import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function ClientsListPage() {
  const items = await prisma.client.findMany({ orderBy: [{ order: "asc" }] });

  return (
    <div>
      <PageHeader title="Clients" description="Manage client logos and references." createHref="/admin/clients/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/clients/${item.id}`}
        columns={[
          { key: "name", label: "Name" },
          { key: "industry", label: "Industry" },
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
