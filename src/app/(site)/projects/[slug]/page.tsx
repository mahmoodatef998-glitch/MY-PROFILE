import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";
import { parseJsonArray } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await prisma.project.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await prisma.project.findFirst({
    where: { slug, published: true },
  });
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.subtitle || project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await prisma.project.findFirst({
    where: { slug, published: true },
  });

  if (!project) notFound();

  const features = parseJsonArray(project.features);
  const technologies = parseJsonArray(project.technologies);
  const results = parseJsonArray(project.results);
  const gallery = parseJsonArray(project.gallery);
  const videos = parseJsonArray(project.videos);
  const pdfs = parseJsonArray(project.pdfs);

  return (
    <>
      <section className="relative pt-28">
        <div className="container-page">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {project.category || project.industry}
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 text-lg text-muted">{project.subtitle}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted">
                {project.timeline ? (
                  <span className="rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1">
                    Timeline: {project.timeline}
                  </span>
                ) : null}
                {project.industry ? (
                  <span className="rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1">
                    {project.industry}
                  </span>
                ) : null}
              </div>
              {project.liveUrl ? (
                <div className="mt-6">
                  <ButtonLink href={project.liveUrl} external variant="outline">
                    Visit live site
                    <ExternalLink className="h-4 w-4" />
                  </ButtonLink>
                </div>
              ) : null}
            </div>
          </div>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[1.75rem] border border-foreground/10">
            <Image
              src={project.coverImage || "/images/projects/ata-crm.svg"}
              alt={project.title}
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
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-2">
            {project.problem ? (
              <Reveal>
                <div className="glass rounded-[1.75rem] p-8">
                  <h2 className="text-xl font-semibold text-foreground">The Problem</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {project.problem}
                  </p>
                </div>
              </Reveal>
            ) : null}
            {project.solution ? (
              <Reveal delay={0.1}>
                <div className="glass rounded-[1.75rem] p-8">
                  <h2 className="text-xl font-semibold text-foreground">The Solution</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {project.solution}
                  </p>
                </div>
              </Reveal>
            ) : null}
          </div>

          {project.description ? (
            <Reveal className="mt-10">
              <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                {project.description}
              </p>
            </Reveal>
          ) : null}

          {features.length > 0 ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Features" title="Key capabilities" />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl border border-foreground/8 bg-foreground/[0.03] p-4 text-sm text-foreground/85"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {technologies.length > 0 ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Stack" title="Technologies used" />
              <div className="mt-8 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {results.length > 0 ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Impact" title="Results" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

          {gallery.length > 0 ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Gallery" title="Project visuals" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {gallery.map((src, i) => (
                  <div
                    key={src + i}
                    className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-foreground/10"
                  >
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {videos.length > 0 ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Media" title="Videos" />
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {videos.map((src, i) => (
                  <div
                    key={src + i}
                    className="overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-black"
                  >
                    <video
                      src={src}
                      controls
                      className="aspect-video w-full"
                      preload="metadata"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {pdfs.length > 0 ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Documents" title="Downloads" />
              <div className="mt-8 flex flex-wrap gap-3">
                {pdfs.map((src, i) => (
                  <a
                    key={src + i}
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-foreground/10 bg-foreground/5 px-4 py-3 text-sm text-foreground transition hover:border-primary/40 hover:bg-primary/10"
                  >
                    <FileText className="h-4 w-4 text-accent" />
                    Document {i + 1}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                  </a>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-16 flex flex-wrap gap-4">
            <ButtonLink href="/contact" size="lg">
              Start a similar project
            </ButtonLink>
            <ButtonLink href="/projects" variant="secondary" size="lg">
              View all projects
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Interested in a ${project.industry || "similar"} system?`}
        description={`Let's discuss how ${SITE.name} can architect a solution tailored to your business.`}
      />
    </>
  );
}
