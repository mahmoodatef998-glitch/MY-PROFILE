import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/lib/constants";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: SITE.name,
            description:
              "Digital Transformation Consultant specializing in websites, CRM, ERP, AI automation, and marketing systems.",
            url: SITE.url,
            areaServed: "United Arab Emirates",
            email: SITE.email,
            sameAs: [SITE.linkedin, SITE.github],
          }),
        }}
      />
    </>
  );
}
