import type { Metadata } from "next";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Process",
  description: `The delivery process used by ${SITE.name} — from discovery and research to deployment and support.`,
};

export default async function ProcessPage() {
  const steps = await prisma.processStep.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Process"
            title="How projects are delivered"
            description="A structured, transparent methodology — designed to reduce risk and maximize business impact at every stage."
            align="center"
          />

          <Stagger className="relative mt-16 space-y-0">
            {steps.map((step, index) => (
              <StaggerItem key={step.id}>
                <div className="relative flex gap-6 pb-10 last:pb-0">
                  {index < steps.length - 1 ? (
                    <div className="absolute left-[1.65rem] top-14 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-primary/40 to-transparent" />
                  ) : null}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-card text-lg font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="glass flex-1 rounded-[1.75rem] p-6 sm:p-8">
                    <h2 className="text-xl font-semibold text-foreground">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {steps.length === 0 ? (
            <p className="mt-12 text-center text-muted">
              Process steps will be published soon.
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
