import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";
import { parseJsonArray } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const studies = await prisma.caseStudy.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return studies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = await prisma.caseStudy.findFirst({
    where: { slug, published: true },
  });
  if (!study) return { title: "Case Study Not Found" };
  return {
    title: study.title,
    description: study.clientProblem || study.businessImpact,
  };
}

const SECTIONS = [
  { key: "clientProblem", label: "Client Problem" },
  { key: "businessAnalysis", label: "Business Analysis" },
  { key: "solution", label: "Solution" },
  { key: "implementation", label: "Implementation" },
  { key: "businessImpact", label: "Business Impact" },
] as const;

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = await prisma.caseStudy.findFirst({
    where: { slug, published: true },
  });

  if (!study) notFound();

  const results = parseJsonArray(study.results);
  const screenshots = parseJsonArray(study.screenshots);

  return (
    <>
      <section className="relative pt-28">
        <div className="container-page">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All case studies
          </Link>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {study.industry}
              {study.clientName ? ` · ${study.clientName}` : ""}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {study.title}
            </h1>
          </div>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[1.75rem] border border-foreground/10">
            <Image
              src={study.coverImage || "/images/projects/ata-crm.svg"}
              alt={study.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page max-w-4xl">
          <div className="space-y-8">
            {SECTIONS.map(({ key, label }, index) => {
              const content = study[key];
              if (!content) return null;
              return (
                <Reveal key={key} delay={index * 0.05}>
                  <div className="glass rounded-[1.75rem] p-8">
                    <h2 className="text-xl font-semibold text-foreground">{label}</h2>
                    <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
                      {content}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {results.length > 0 ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Results" title="Measurable outcomes" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {results.map((result) => (
                  <div
                    key={result}
                    className="glass rounded-[1.75rem] p-6 text-sm leading-relaxed text-foreground/85"
                  >
                    {result}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {screenshots.length > 0 ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Screenshots" title="Project visuals" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {screenshots.map((src, i) => (
                  <div
                    key={src + i}
                    className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-foreground/10"
                  >
                    <Image
                      src={src}
                      alt={`${study.title} screenshot ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-16 flex flex-wrap gap-4">
            <ButtonLink href="/contact" size="lg">
              Discuss your project
            </ButtonLink>
            <ButtonLink href="/case-studies" variant="secondary" size="lg">
              More case studies
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for similar results?"
        description={`Partner with ${SITE.name} to transform your operations with a strategic digital system.`}
      />
    </>
  );
}
