import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { SeoForm } from "@/components/admin/forms/SeoForm";

export default async function SeoPage() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "main" },
  });

  if (!settings) notFound();

  return (
    <div>
      <PageHeader
        title="SEO"
        description="Search engine optimization and social sharing settings."
      />
      <SeoForm initial={settings} />
    </div>
  );
}
