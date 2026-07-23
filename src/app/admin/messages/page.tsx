import Link from "next/link";
import { format } from "date-fns";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function MessagesListPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader
        title="Messages"
        description="Contact form submissions from the website."
      />

      {messages.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-sm text-muted">
          No messages yet.
        </div>
      ) : (
        <div className="glass overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted">From</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted">Subject</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted">Date</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted">Status</th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <tr key={msg.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <p className="font-medium text-white">{msg.name}</p>
                      <p className="text-xs text-muted">{msg.email}</p>
                    </td>
                    <td className="px-5 py-4 text-white/90">{msg.subject || "—"}</td>
                    <td className="px-5 py-4 text-muted">
                      {format(msg.createdAt, "MMM d, yyyy")}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge read={msg.read} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/messages/${msg.id}`}
                        className="text-sm font-medium text-primary hover:text-blue-300"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
