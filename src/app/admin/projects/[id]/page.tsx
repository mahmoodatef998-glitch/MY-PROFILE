import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseJsonArray } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();

  const initial = {
    ...project,
    features: parseJsonArray(project.features),
    technologies: parseJsonArray(project.technologies),
    results: parseJsonArray(project.results),
    gallery: parseJsonArray(project.gallery),
    videos: parseJsonArray(project.videos),
    pdfs: parseJsonArray(project.pdfs),
  };

  return (
    <div>
      <PageHeader title="Edit Project" description={project.title} />
      <ProjectForm initial={initial} id={id} />
    </div>
  );
}
