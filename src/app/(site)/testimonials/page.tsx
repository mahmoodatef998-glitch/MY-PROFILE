import type { Metadata } from "next";
import { SectionHeading } from "@/components/motion/Reveal";
import { TestimonialsGrid } from "@/components/sections/SocialProof";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Testimonials",
  description: `Client testimonials for ${SITE.name} — digital transformation, CRM, ERP, and marketing systems delivery.`,
};

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Testimonials"
            title="Client voices"
            description="Feedback from leaders who partnered on CRM rollouts, ERP implementations, websites, and marketing systems."
            align="center"
          />

          {testimonials.length > 0 ? (
            <TestimonialsGrid items={testimonials} />
          ) : (
            <p className="mt-12 text-center text-muted">
              Testimonials will be published soon.
            </p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
