import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseJsonArray } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { BlogForm } from "@/components/admin/forms/BlogForm";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.blogPost.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div>
      <PageHeader title="Edit Blog Post" description={item.title} />
      <BlogForm id={id} initial={{ ...item, tags: parseJsonArray(item.tags) }} />
    </div>
  );
}
