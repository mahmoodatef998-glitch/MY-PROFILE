import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function CaseStudiesListPage() {
  const items = await prisma.caseStudy.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div>
      <PageHeader title="Case Studies" description="Manage detailed client case studies." createHref="/admin/case-studies/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/case-studies/${item.id}`}
        columns={[
          { key: "title", label: "Title" },
          { key: "clientName", label: "Client" },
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
