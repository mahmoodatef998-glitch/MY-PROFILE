import type { Metadata } from "next";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";
import { parseJsonArray } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore digital transformation services by ${SITE.name} — corporate websites, CRM, ERP, marketing systems, and AI automation.`,
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Services"
            title="Capabilities built for modern business"
            description="End-to-end digital systems — from premium corporate websites to CRM, ERP, marketing infrastructure, and AI automation."
          />

          <Stagger className="mt-16 space-y-8">
            {services.map((service) => {
              const features = parseJsonArray(service.features);
              return (
                <StaggerItem key={service.id}>
                  <article
                    id={service.slug}
                    className="glass scroll-mt-28 rounded-[1.75rem] p-8 sm:p-10"
                  >
                    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                          Service
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                          {service.title}
                        </h2>
                        <p className="mt-2 text-base text-foreground/70">
                          {service.subtitle}
                        </p>
                        <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                          {service.description}
                        </p>
                      </div>
                      {features.length > 0 ? (
                        <div>
                          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                            Capabilities
                          </p>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-center gap-2 rounded-xl border border-foreground/8 bg-foreground/[0.03] px-3 py-2.5 text-sm text-foreground/85"
                              >
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>

          {services.length === 0 ? (
            <p className="mt-12 text-center text-muted">
              Services will be published soon.
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand
        title="Need a custom digital ecosystem?"
        description="Let's architect the right combination of services for your business goals."
      />
    </>
  );
}
