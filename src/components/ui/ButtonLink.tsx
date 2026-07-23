import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white shadow-[0_0_0_1px_rgba(37,99,235,0.4),0_10px_40px_rgba(37,99,235,0.2)] hover:bg-[#1d4ed8]",
  secondary:
    "bg-foreground/[0.04] text-foreground border border-border hover:bg-foreground/[0.07] hover:border-foreground/20",
  ghost: "bg-transparent text-muted hover:text-foreground hover:bg-foreground/5",
  outline:
    "bg-transparent text-foreground border border-primary/40 hover:border-primary hover:bg-primary/[0.06]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm rounded-xl",
  md: "h-11 px-5 text-sm rounded-2xl",
  lg: "h-13 px-7 text-base rounded-2xl min-h-13 py-3.5",
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  external,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  onClick?: () => void;
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
