import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { ExperienceForm } from "@/components/admin/forms/ExperienceForm";

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.experience.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div>
      <PageHeader title="Edit Experience" description={item.title} />
      <ExperienceForm id={id} initial={item} />
    </div>
  );
}
