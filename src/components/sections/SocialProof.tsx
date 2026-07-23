import Image from "next/image";
import { Star } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

export function TestimonialsGrid({
  items,
}: {
  items: {
    id: string;
    clientName: string;
    clientRole: string;
    company: string;
    companyLogo: string;
    clientPhoto: string;
    review: string;
    rating: number;
  }[];
}) {
  return (
    <Stagger className="mt-12 grid gap-6 lg:grid-cols-2">
      {items.map((item) => (
        <StaggerItem key={item.id}>
          <article className="glass h-full rounded-[1.75rem] p-7">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/10">
                  <Image
                    src={item.clientPhoto || "/images/avatars/avatar-1.svg"}
                    alt={item.clientName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-white">{item.clientName}</p>
                  <p className="text-sm text-muted">
                    {item.clientRole}
                    {item.company ? ` · ${item.company}` : ""}
                  </p>
                </div>
              </div>
              {item.companyLogo ? (
                <div className="relative hidden h-10 w-24 sm:block">
                  <Image
                    src={item.companyLogo}
                    alt={item.company}
                    fill
                    className="object-contain opacity-80"
                  />
                </div>
              ) : null}
            </div>
            <div className="mt-4 flex gap-1 text-accent">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              “{item.review}”
            </p>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ClientsMarquee({
  clients,
}: {
  clients: { id: string; name: string; logo: string; industry: string }[];
}) {
  return (
    <Reveal className="mt-12">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {clients.map((client) => (
          <div
            key={client.id}
            className="glass flex h-28 flex-col items-center justify-center rounded-2xl px-4 text-center transition hover:border-primary/30"
          >
            <div className="relative mb-2 h-10 w-28">
              <Image
                src={client.logo || "/images/clients/client-1.svg"}
                alt={client.name}
                fill
                className="object-contain"
              />
            </div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
              {client.industry}
            </p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
