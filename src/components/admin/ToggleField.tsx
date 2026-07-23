import { cn } from "@/lib/utils";

type ToggleFieldProps = {
  label: string;
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint?: string;
  className?: string;
};

export function ToggleField({
  label,
  name,
  checked,
  onChange,
  hint,
  className,
}: ToggleFieldProps) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div>
        <label htmlFor={name} className="block text-sm font-medium text-white/90">
          {label}
        </label>
        {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
      </div>
      <button
        id={name}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition",
          checked ? "bg-primary" : "bg-white/10"
        )}
      >
        <span
          className={cn(
            "inline-block h-5 w-5 transform rounded-full bg-white transition",
            checked ? "translate-x-6" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
}
