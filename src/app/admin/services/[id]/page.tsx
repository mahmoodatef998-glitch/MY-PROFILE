import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseJsonArray } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.service.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div>
      <PageHeader title="Edit Service" description={item.title} />
      <ServiceForm id={id} initial={{ ...item, features: parseJsonArray(item.features) }} />
    </div>
  );
}
