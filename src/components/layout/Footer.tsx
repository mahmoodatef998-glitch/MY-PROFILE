import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-[#01040f]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container-wide section-pad !pb-10 !pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              {SITE.brand}
            </p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              {SITE.name}
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              I don&apos;t build websites. I build business systems. Technology,
              operations, automation, and marketing — unified into one digital
              ecosystem.
            </p>
            <div className="mt-6">
              <ButtonLink href="/contact">Book Consultation</ButtonLink>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Navigate</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Connect</p>
            <div className="mt-4 space-y-2 text-sm text-muted">
              <p>{SITE.location}</p>
              <a href={`mailto:${SITE.email}`} className="block hover:text-white">
                {SITE.email}
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white"
              >
                GitHub
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/8 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>Digital Transformation · CRM · ERP · AI Automation</p>
        </div>
      </div>
    </footer>
  );
}
