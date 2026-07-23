import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function TestimonialsListPage() {
  const items = await prisma.testimonial.findMany({ orderBy: [{ order: "asc" }] });

  return (
    <div>
      <PageHeader title="Testimonials" createHref="/admin/testimonials/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/testimonials/${item.id}`}
        columns={[
          { key: "clientName", label: "Client" },
          { key: "company", label: "Company" },
          { key: "rating", label: "Rating", className: "w-20" },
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
