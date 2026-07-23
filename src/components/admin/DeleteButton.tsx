"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { useState } from "react";

type DeleteButtonProps = {
  apiPath: string;
  redirectTo: string;
  label?: string;
};

export function DeleteButton({
  apiPath,
  redirectTo,
  label = "Delete",
}: DeleteButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this item?")) return;

    setLoading(true);
    try {
      const res = await fetch(apiPath, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      router.push(redirectTo);
      router.refresh();
    } catch {
      alert("Failed to delete item");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-500/20 disabled:opacity-50"
    >
      <Trash2 className="h-4 w-4" />
      {loading ? "Deleting..." : label}
    </button>
  );
}
