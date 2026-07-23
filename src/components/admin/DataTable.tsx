import Link from "next/link";
import { cn } from "@/lib/utils";

export type Column<T> = {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
  className?: string;
};

type DataTableProps<T extends Record<string, any> & { id: string }> = {
  columns: Column<T>[];
  data: T[];
  editHref: (item: T) => string;
  emptyMessage?: string;
};

export function DataTable<T extends Record<string, any> & { id: string }>({
  columns,
  data,
  editHref,
  emptyMessage = "No items found.",
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center text-sm text-muted">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted",
                    col.className
                  )}
                >
                  {col.label}
                </th>
              ))}
              <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                className="border-b border-white/5 transition hover:bg-white/[0.02]"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn("px-5 py-4 text-white/90", col.className)}
                  >
                    {col.render
                      ? col.render(item)
                      : String((item as Record<string, unknown>)[col.key] ?? "")}
                  </td>
                ))}
                <td className="px-5 py-4 text-right">
                  <Link
                    href={editHref(item)}
                    className="text-sm font-medium text-primary hover:text-blue-300"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
