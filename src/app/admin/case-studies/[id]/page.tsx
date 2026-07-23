import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseJsonArray } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { CaseStudyForm } from "@/components/admin/forms/CaseStudyForm";

export default async function EditCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.caseStudy.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div>
      <PageHeader title="Edit Case Study" description={item.title} />
      <CaseStudyForm
        id={id}
        initial={{
          ...item,
          results: parseJsonArray(item.results),
          screenshots: parseJsonArray(item.screenshots),
        }}
      />
    </div>
  );
}
