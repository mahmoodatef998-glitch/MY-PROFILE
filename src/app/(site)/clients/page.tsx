import Image from "next/image";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Clients",
  description: `Organizations that trust ${SITE.name} for digital transformation — CRM, ERP, websites, and automation.`,
};

export default async function ClientsPage() {
  const clients = await prisma.client.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Clients"
            title="Trusted partnerships"
            description="Working with construction, manufacturing, real estate, telecom, medical, and corporate organizations across the UAE and region."
            align="center"
          />

          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {clients.map((client) => (
              <StaggerItem key={client.id}>
                <div className="glass flex h-full flex-col items-center rounded-[1.75rem] p-8 text-center transition hover:border-primary/30">
                  <div className="relative mb-4 h-14 w-32">
                    <Image
                      src={client.logo || "/images/clients/client-1.svg"}
                      alt={client.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {client.name}
                  </h3>
                  {client.industry ? (
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
                      {client.industry}
                    </p>
                  ) : null}
                  {client.website ? (
                    <a
                      href={client.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-xs text-accent transition hover:text-foreground"
                    >
                      Visit website
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {clients.length === 0 ? (
            <p className="mt-12 text-center text-muted">
              Client logos will be published soon.
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
