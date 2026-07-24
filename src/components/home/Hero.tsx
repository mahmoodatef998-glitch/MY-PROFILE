"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Magnetic } from "@/components/ui/Magnetic";
import { SITE } from "@/lib/constants";

const wordContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const word = {
  hidden: { opacity: 0, y: "100%" },
  show: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const floatingCards = [
  {
    title: "CRM Pipeline",
    value: "+42% close rate",
    meta: "Live sales board",
    className: "top-[18%] right-[6%] animate-float",
  },
  {
    title: "ERP Inventory",
    value: "98.4% accuracy",
    meta: "Warehouse sync",
    className: "bottom-[22%] right-[18%] animate-float-slow",
  },
  {
    title: "Automation",
    value: "126 workflows",
    meta: "AI + n8n + Make",
    className: "top-[42%] left-[4%] animate-float",
  },
];

export function Hero({
  headline,
  subheadline,
}: {
  headline: string;
  subheadline: string;
}) {
  const lines = headline.split("\n");

  return (
    <section className="relative isolate overflow-hidden pt-28 lg:pt-32">
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/25 blur-[100px] animate-pulse-drift" />
      <div className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-accent/15 blur-[110px] animate-drift-slow" />

      <div className="container-wide relative pb-20 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.03] px-3 py-1.5 text-xs text-muted"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              {SITE.brand} · {SITE.location}
            </motion.div>

            <motion.h1
              variants={wordContainer}
              initial="hidden"
              animate="show"
              className="mt-6 max-w-3xl text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-[5rem] xl:leading-[1.02]"
            >
              {lines.map((line, i) => {
                const isAccent = i === lines.length - 1;
                return (
                  <span key={i} className="block overflow-hidden pb-1">
                    {line.split(" ").map((w, wi) => (
                      <motion.span
                        key={wi}
                        variants={word}
                        className={
                          isAccent
                            ? "gradient-text-brand mr-[0.28em] inline-block"
                            : "mr-[0.28em] inline-block"
                        }
                      >
                        {w}
                      </motion.span>
                    ))}
                  </span>
                );
              })}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <ButtonLink href="/projects" size="lg">
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Book Consultation
                <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted"
            >
              {SITE.roles.slice(0, 3).map((role) => (
                <span key={role} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {role}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] lg:aspect-square lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="absolute inset-0 rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0b1220] via-secondary to-[#020617] p-3 shadow-[0_30px_120px_rgba(37,99,235,0.18)]"
            >
              <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-[#070d1c]">
                <Image
                  src="/images/projects/ata-crm.svg"
                  alt="Digital systems dashboard preview"
                  fill
                  priority
                  className="object-cover opacity-90"
                  sizes="(max-width: 1024px) 90vw, 520px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 glass-dark rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-accent">
                    Business Systems
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Websites · CRM · ERP · AI Automation · Marketing
                  </p>
                </div>
              </div>
            </motion.div>

            {floatingCards.map((card) => (
              <div
                key={card.title}
                className={`absolute z-10 hidden w-48 rounded-2xl glass p-3 shadow-2xl sm:block ${card.className}`}
              >
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                  {card.meta}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {card.title}
                </p>
                <p className="mt-1 text-xs text-accent">{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
