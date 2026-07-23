import type { Metadata } from "next";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tech Stack",
  description: `Technologies and platforms used by ${SITE.name} — modern full-stack, CRM, ERP, and automation tools.`,
};

export default async function TechStackPage() {
  const technologies = await prisma.technology.findMany({
    where: { published: true },
    orderBy: [{ category: "asc" }, { order: "asc" }],
  });

  const byCategory = (technologies as Array<{ category?: string }>).reduce(
    (acc: Record<string, typeof technologies>, tech) => {
      const cat = tech.category || "General";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(tech as (typeof technologies)[number]);
      return acc;
    },
    {} as Record<string, typeof technologies>
  );

  const categories = Object.keys(byCategory).sort();

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Technology"
            title="Tools & platforms"
            description="A curated stack for building premium digital systems — from frontend frameworks to CRM, ERP, and automation platforms."
          />

          <div className="mt-16 space-y-14">
            {categories.map((category) => (
              <div key={category}>
                <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                  {category}
                </h2>
                <Stagger className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {byCategory[category].map((tech) => (
                    <StaggerItem key={tech.id}>
                      <div className="glass flex h-full flex-col rounded-[1.75rem] p-5 transition hover:border-primary/30">
                        <p className="text-base font-semibold text-foreground">
                          {tech.name}
                        </p>
                        {tech.icon ? (
                          <p className="mt-1 text-xs text-muted">{tech.icon}</p>
                        ) : null}
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>

          {technologies.length === 0 ? (
            <p className="mt-12 text-center text-muted">
              Technology stack will be published soon.
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
