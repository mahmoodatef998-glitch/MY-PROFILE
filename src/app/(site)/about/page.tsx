import Image from "next/image";
import type { Metadata } from "next";
import { Award, Sparkles } from "lucide-react";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";
import { getSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE.name} — digital transformation consultant specializing in CRM, ERP, websites, and AI automation.`,
};

const DEFAULT_VALUES = [
  {
    title: "Systems Over Sites",
    description:
      "Technology should serve the business model — not exist as isolated tools. Every engagement is architected as a connected ecosystem.",
  },
  {
    title: "Commercial Clarity",
    description:
      "Strategy, design, and engineering aligned to measurable outcomes: revenue, efficiency, and operational confidence.",
  },
  {
    title: "Premium Delivery",
    description:
      "Enterprise-grade quality with the agility of a dedicated partner — from discovery through long-term support.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "Digital transformation is iterative. I build systems designed to evolve as your business scales.",
  },
];

export default async function AboutPage() {
  const [settings, experiences, certificates, skills] = await Promise.all([
    getSiteSettings(),
    prisma.experience.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    }),
    prisma.certificate.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    }),
    prisma.skill.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    }),
  ]);

  const values =
    experiences.filter((e: { type?: string }) => e.type === "value").length > 0
      ? experiences.filter((e: { type?: string }) => e.type === "value")
      : DEFAULT_VALUES.map((v, i) => ({
          id: `default-${i}`,
          title: v.title,
          description: v.description,
          organization: "",
          startYear: "",
          endYear: "",
          type: "value",
          order: i,
          published: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        }));

  const timeline = experiences.filter(
    (e: { type?: string }) => e.type === "experience" || e.type === "education"
  );

  const bio =
    settings.aboutBio ||
    `${SITE.name} is a ${SITE.title} based in ${SITE.location}, specializing in building complete business systems — not just websites. With deep experience across operations, marketing, and technology, he partners with organizations to design digital ecosystems that scale.`;

  const skillsByCategory = (skills as Array<{ category?: string }>).reduce(
    (acc: Record<string, typeof skills>, skill) => {
      const cat = skill.category || "General";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill as (typeof skills)[number]);
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="About"
            title={settings.siteName}
            description={settings.tagline}
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div className="glass-strong relative aspect-[4/5] overflow-hidden rounded-[1.75rem] lg:sticky lg:top-28">
              <Image
                src="/images/projects/ata-crm.svg"
                alt={settings.siteName}
                fill
                className="object-cover opacity-90"
                sizes="(max-width: 1024px) 100vw, 400px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-accent">
                  {settings.yearsExperience}+ Years Experience
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {SITE.location}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {bio.split("\n\n").map((paragraph: string, i: number) => (
                <p key={i} className="text-base leading-relaxed text-muted sm:text-lg">
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap gap-2 pt-2">
                {SITE.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1.5 text-xs text-muted"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-secondary/20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Values"
            title="What drives the work"
            description="Principles that shape every engagement — from strategy to deployment."
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((value) => (
              <StaggerItem key={value.id}>
                <div className="glass h-full rounded-[1.75rem] p-7">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <h3 className="mt-4 text-xl font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {timeline.length > 0 ? (
        <section className="section-pad">
          <div className="container-page">
            <SectionHeading
              eyebrow="Timeline"
              title="Experience & education"
              description="A career built at the intersection of technology, operations, and growth."
            />
            <div className="relative mt-12 space-y-0">
              <div className="absolute bottom-0 left-[1.125rem] top-0 w-px bg-gradient-to-b from-primary/50 via-accent/30 to-transparent md:left-1/2" />
              {timeline.map((item, index) => (
                <div
                  key={item.id}
                  className={`relative flex flex-col gap-4 pb-12 md:flex-row md:gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="hidden flex-1 md:block" />
                  <div className="absolute left-0 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-card md:left-1/2 md:-translate-x-1/2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  </div>
                  <div className="flex-1 pl-12 md:pl-0">
                    <div className="glass rounded-[1.75rem] p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        {item.startYear}
                        {item.endYear ? ` — ${item.endYear}` : ""}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      {item.organization ? (
                        <p className="mt-1 text-sm text-primary/80">
                          {item.organization}
                        </p>
                      ) : null}
                      {item.description ? (
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {certificates.length > 0 ? (
        <section className="section-pad bg-secondary/20">
          <div className="container-page">
            <SectionHeading
              eyebrow="Certifications"
              title="Credentials & recognition"
            />
            <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {certificates.map((cert) => (
                <StaggerItem key={cert.id}>
                  <div className="glass group overflow-hidden rounded-[1.75rem]">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={cert.image || "/images/certificates/cert-1.svg"}
                        alt={cert.title}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                    <div className="p-5">
                      <Award className="h-4 w-4 text-accent" />
                      <h3 className="mt-2 font-semibold text-foreground">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {cert.issuer}
                        {cert.year ? ` · ${cert.year}` : ""}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      ) : null}

      {skills.length > 0 ? (
        <section className="section-pad">
          <div className="container-page">
            <SectionHeading
              eyebrow="Expertise"
              title="Skills & competencies"
            />
            <div className="mt-12 space-y-10">
              {Object.entries(skillsByCategory).map(([category, items]) => (
                <div key={category}>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                    {category}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {items.map((skill) => (
                      <div key={skill.id} className="glass rounded-2xl p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
