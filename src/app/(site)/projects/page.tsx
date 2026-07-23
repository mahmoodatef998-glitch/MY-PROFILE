import type { Metadata } from "next";
import { SectionHeading } from "@/components/motion/Reveal";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore projects delivered by ${SITE.name} — CRM platforms, ERP systems, websites, and operational dashboards.`,
};

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects & systems delivered"
            description="A selection of CRM platforms, ERP rollouts, corporate websites, and operational dashboards built for real businesses."
          />
          {projects.length > 0 ? (
            <ProjectsExplorer projects={projects} />
          ) : (
            <p className="mt-12 text-center text-muted">
              Projects will be published soon.
            </p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
