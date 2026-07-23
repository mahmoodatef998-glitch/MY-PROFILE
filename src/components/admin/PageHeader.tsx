import Link from "next/link";
import { Plus } from "lucide-react";

type PageHeaderProps = {
  title: string;
  description?: string;
  createHref?: string;
  createLabel?: string;
  actions?: React.ReactNode;
};

export function PageHeader({
  title,
  description,
  createHref,
  createLabel = "Create New",
  actions,
}: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-muted">{description}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        {actions}
        {createHref && (
          <Link
            href={createHref}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
          >
            <Plus className="h-4 w-4" />
            {createLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
