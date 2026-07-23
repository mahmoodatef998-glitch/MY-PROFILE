import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function BlogListPage() {
  const items = await prisma.blogPost.findMany({
    orderBy: [{ publishedAt: "desc" }],
  });

  return (
    <div>
      <PageHeader title="Blog" description="Manage insights and articles." createHref="/admin/blog/new" />
      <DataTable
        data={items}
        editHref={(item) => `/admin/blog/${item.id}`}
        columns={[
          { key: "title", label: "Title" },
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
