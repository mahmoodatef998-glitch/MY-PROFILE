import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/Reveal";
import {
  BrandStatement,
  ProjectGrid,
  ServiceCard,
} from "@/components/sections/Cards";
import { TickerBand } from "@/components/sections/TickerBand";
import { StatsStrip } from "@/components/sections/StatsStrip";
import {
  ClientsMarquee,
  TestimonialsGrid,
} from "@/components/sections/SocialProof";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { prisma } from "@/lib/prisma";
import { getSiteSettings, getStatsFromSettings } from "@/lib/site-settings";
import { parseJsonArray } from "@/lib/utils";

export default async function HomePage() {
  const [settings, services, projects, clients, testimonials, processSteps] =
    await Promise.all([
      getSiteSettings(),
      prisma.service.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        take: 5,
      }),
      prisma.project.findMany({
        where: { published: true, featured: true },
        orderBy: { order: "asc" },
        take: 6,
      }),
      prisma.client.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        take: 8,
      }),
      prisma.testimonial.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        take: 4,
      }),
      prisma.processStep.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        take: 4,
      }),
    ]);

  const stats = getStatsFromSettings(settings);

  return (
    <>
      <Hero
        headline={settings.heroHeadline}
        subheadline={settings.heroSubheadline}
      />

      <TickerBand />

      <BrandStatement />

      <StatsStrip stats={stats} />

      <section className="section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow="Capabilities"
            title="Services engineered for growth"
            description="From corporate websites to CRM, ERP, marketing systems, and AI automation — unified into scalable business ecosystems."
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard
                  title={service.title}
                  subtitle={service.subtitle}
                  description={service.description}
                  features={parseJsonArray(service.features)}
                  href={`/services#${service.slug}`}
                />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 text-center">
            <ButtonLink href="/services" variant="outline">
              View all services
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-pad bg-secondary/20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured projects"
            description="Real systems built for real businesses — CRM platforms, ERP rollouts, websites, and operational dashboards."
          />
          <ProjectGrid projects={projects} />
          <div className="mt-10 text-center">
            <ButtonLink href="/projects" variant="outline">
              Explore all projects
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow="Trusted By"
            title="Clients across industries"
            description="Partnering with construction, manufacturing, real estate, telecom, and corporate organizations."
            align="center"
          />
          <ClientsMarquee clients={clients} />
          <div className="mt-10 text-center">
            <ButtonLink href="/clients" variant="ghost">
              View all clients
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-pad bg-secondary/20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Testimonials"
            title="What clients say"
            description="Enterprise-grade delivery with a commercial mindset — strategy, design, and engineering in one partner."
          />
          <TestimonialsGrid items={testimonials} />
          <div className="mt-10 text-center">
            <ButtonLink href="/testimonials" variant="ghost">
              Read more testimonials
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow="Process"
            title="How we deliver"
            description="A proven methodology from discovery to deployment — structured, transparent, and outcome-driven."
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <StaggerItem key={step.id}>
                <div className="glass h-full rounded-[1.75rem] p-6">
                  <span className="text-3xl font-semibold text-primary/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 text-center">
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition hover:text-foreground"
            >
              See full process
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
