const ITEMS = [
  "Corporate Websites",
  "CRM Development",
  "ERP Solutions",
  "Marketing Systems",
  "AI Automation",
  "Digital Transformation",
];

export function TickerBand() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-primary/20 bg-gradient-to-r from-secondary via-primary/90 to-secondary py-4">
      <div className="flex w-max items-center ticker-track">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-4 px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white/90"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
