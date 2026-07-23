import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { TechnologyForm } from "@/components/admin/forms/TechnologyForm";

export default async function EditTechnologyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.technology.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div>
      <PageHeader title="Edit Technology" description={item.name} />
      <TechnologyForm id={id} initial={item} />
    </div>
  );
}
