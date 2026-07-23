import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { CertificateForm } from "@/components/admin/forms/CertificateForm";

export default async function EditCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.certificate.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div>
      <PageHeader title="Edit Certificate" description={item.title} />
      <CertificateForm id={id} initial={item} />
    </div>
  );
}
