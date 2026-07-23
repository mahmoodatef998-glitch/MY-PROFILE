import type { Metadata } from "next";
import {
  Code2,
  Link2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SectionHeading } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getSiteSettings } from "@/lib/site-settings";
import { SITE } from "@/lib/constants";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE.name} for digital transformation consulting — book a consultation for CRM, ERP, websites, and AI automation.`,
};

function whatsappUrl(number: string) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}

export default async function ContactPage() {
  const settings = await getSiteSettings();

  const links = [
    {
      label: "Email",
      value: settings.email,
      href: `mailto:${settings.email}`,
      icon: Mail,
    },
    {
      label: "WhatsApp",
      value: settings.whatsapp,
      href: whatsappUrl(settings.whatsapp),
      icon: MessageCircle,
      external: true,
    },
    {
      label: "Phone",
      value: settings.phone,
      href: `tel:${settings.phone.replace(/\s/g, "")}`,
      icon: Phone,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: settings.linkedin,
      icon: Link2,
      external: true,
    },
    {
      label: "GitHub",
      value: "View on GitHub",
      href: settings.github,
      icon: Code2,
      external: true,
    },
  ];

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build your next system"
            description="Share your goals and I'll respond with a clear path forward — strategy, scope, and timeline."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-8">
              <div className="glass rounded-[1.75rem] p-8">
                <h2 className="text-lg font-semibold text-foreground">
                  Direct channels
                </h2>
                <ul className="mt-6 space-y-4">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-4 rounded-xl border border-transparent p-2 transition hover:border-foreground/10 hover:bg-foreground/5"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-accent">
                          <link.icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs uppercase tracking-[0.16em] text-muted">
                            {link.label}
                          </p>
                          <p className="text-sm font-medium text-foreground group-hover:text-accent">
                            {link.value}
                          </p>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rounded-[1.75rem] p-8">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">Location</h2>
                    <p className="mt-2 text-sm text-muted">{settings.location}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <ButtonLink
                    href={whatsappUrl(settings.whatsapp)}
                    size="lg"
                    className="w-full sm:w-auto"
                    external
                  >
                    Book Consultation
                  </ButtonLink>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>

          {settings.mapEmbedUrl ? (
            <div className="mt-16 overflow-hidden rounded-[1.75rem] border border-foreground/10">
              <iframe
                src={settings.mapEmbedUrl}
                title="Office location map"
                className="aspect-[16/7] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
