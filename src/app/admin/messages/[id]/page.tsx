"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import { Loader2, MailOpen } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DeleteButton } from "@/components/admin/DeleteButton";

type Message = {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export default function MessageDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [message, setMessage] = useState<Message | null>(null);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/admin/messages/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMessage(data);
        if (!data.read) {
          fetch(`/api/admin/messages/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ read: true }),
          }).then(() => setMessage((m) => (m ? { ...m, read: true } : m)));
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function markUnread() {
    if (!id) return;
    setMarking(true);
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: false }),
      });
      const data = await res.json();
      setMessage(data);
    } finally {
      setMarking(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!message) {
    return <div className="text-muted">Message not found.</div>;
  }

  return (
    <div>
      <PageHeader
        title={message.subject || "Contact Message"}
        description={`From ${message.name} · ${format(new Date(message.createdAt), "PPP")}`}
        actions={
          <div className="flex items-center gap-3">
            <StatusBadge read={message.read} />
            {message.read && (
              <button
                type="button"
                onClick={markUnread}
                disabled={marking}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-white"
              >
                <MailOpen className="h-4 w-4" />
                Mark Unread
              </button>
            )}
            <DeleteButton
              apiPath={`/api/admin/messages/${id}`}
              redirectTo="/admin/messages"
            />
          </div>
        }
      />

      <div className="glass space-y-6 rounded-2xl p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Name</p>
            <p className="mt-1 text-white">{message.name}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Email</p>
            <p className="mt-1 text-white">{message.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Company</p>
            <p className="mt-1 text-white">{message.company || "—"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Phone</p>
            <p className="mt-1 text-white">{message.phone || "—"}</p>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-muted">Message</p>
          <p className="mt-2 whitespace-pre-wrap text-white/90">{message.message}</p>
        </div>
      </div>
    </div>
  );
}
