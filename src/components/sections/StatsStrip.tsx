import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";

export function StatsStrip({
  stats,
}: {
  stats: { value: number; suffix?: string; label: string }[];
}) {
  return (
    <section className="relative border-y border-border bg-foreground/[0.02]">
      <div className="container-wide py-10">
        <Reveal>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-7">
            {stats.map((stat) => (
              <Counter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
