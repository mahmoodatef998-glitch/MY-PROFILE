import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function CertificatesListPage() {
  const items = await prisma.certificate.findMany({ orderBy: [{ order: "asc" }] });

  return (
    <div>
      <PageHeader title="Certificates" createHref="/admin/certificates/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/certificates/${item.id}`}
        columns={[
          { key: "title", label: "Title" },
          { key: "issuer", label: "Issuer" },
          { key: "year", label: "Year", className: "w-20" },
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
