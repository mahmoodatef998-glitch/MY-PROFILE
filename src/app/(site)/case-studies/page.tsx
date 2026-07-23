import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Case Studies",
  description: `In-depth case studies from ${SITE.name} — business analysis, implementation, and measurable impact.`,
};

export default async function CaseStudiesPage() {
  const caseStudies = await prisma.caseStudy.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Case Studies"
            title="Strategy to impact"
            description="Deep dives into client challenges, business analysis, solution architecture, and measurable outcomes."
          />

          <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
            {caseStudies.map((study) => (
              <StaggerItem key={study.id}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group block overflow-hidden rounded-[1.75rem] border border-foreground/8 bg-card/70 transition duration-500 hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={study.coverImage || "/images/projects/ata-crm.svg"}
                      alt={study.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                      {study.industry}
                      {study.clientName ? ` · ${study.clientName}` : ""}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-foreground group-hover:text-primary/90">
                      {study.title}
                    </h2>
                    <p className="mt-3 flex items-center gap-2 text-sm font-medium text-muted transition group-hover:text-foreground">
                      Read case study
                      <ArrowUpRight className="h-4 w-4" />
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          {caseStudies.length === 0 ? (
            <p className="mt-12 text-center text-muted">
              Case studies will be published soon.
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
