import { cn } from "@/lib/utils";

type TextAreaFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  required?: boolean;
  hint?: string;
  className?: string;
};

export function TextAreaField({
  label,
  name,
  value,
  onChange,
  rows = 4,
  placeholder,
  required,
  hint,
  className,
}: TextAreaFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={name} className="block text-sm font-medium text-white/90">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-[#0b1220] px-4 py-2.5 text-sm text-white outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}
