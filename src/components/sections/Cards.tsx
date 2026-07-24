import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { parseJsonArray } from "@/lib/utils";

type ProjectCardData = {
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  industry: string;
  category?: string;
  technologies: string;
};

export function ProjectCard({ project }: { project: ProjectCardData }) {
  const tech = parseJsonArray(project.technologies).slice(0, 3);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_28px_70px_rgba(37,99,235,0.18)]"
    >
      <span className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100" />
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.coverImage || "/images/projects/ata-crm.svg"}
          alt={project.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/10" />
        {project.category ? (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-foreground shadow-sm backdrop-blur">
            {project.category}
          </span>
        ) : null}
        <div className="absolute right-4 top-4 flex translate-y-1 items-center gap-1 rounded-full bg-black/50 px-3 py-2 text-xs font-medium text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View project
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {project.industry}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.subtitle}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-foreground/[0.03] px-2.5 py-1 text-[11px] text-muted"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function ProjectGrid({ projects }: { projects: ProjectCardData[] | Array<Record<string, unknown>> }) {
  return (
    <Stagger className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <StaggerItem key={String(project.slug)}>
          <ProjectCard project={project as ProjectCardData} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ServiceCard({
  title,
  subtitle,
  description,
  features,
  href,
}: {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group glass relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition duration-500 hover:-translate-y-1 hover:border-primary/35"
    >
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-primary/15 blur-3xl transition group-hover:bg-primary/25" />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        Service
      </p>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-sm text-foreground/70">{subtitle}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted">{description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {features.slice(0, 6).map((feature) => (
          <span
            key={feature}
            className="rounded-full border border-border bg-foreground/[0.03] px-2.5 py-1 text-[11px] text-muted"
          >
            {feature}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-2 pt-8 text-sm font-medium text-foreground">
        Explore capability
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}

export function BrandStatement() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.04] to-transparent" />
      <div className="container-page relative">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              Personal Brand
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              I don&apos;t build websites.
              <br />
              <span className="gradient-text-brand">I build business systems.</span>
            </h2>
            <p className="mt-6 text-lg text-muted">
              I don&apos;t create marketing campaigns. I build scalable companies.
              Technology, operations, automation, and marketing — unified into
              one digital ecosystem.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
