import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { SettingsForm } from "@/components/admin/forms/SettingsForm";

export default async function SettingsPage() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "main" },
  });

  if (!settings) notFound();

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Site copy, contact information, and stats counters."
      />
      <SettingsForm initial={settings} />
    </div>
  );
}
