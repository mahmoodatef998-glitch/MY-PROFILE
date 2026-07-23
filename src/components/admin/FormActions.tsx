"use client";

import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { useState } from "react";

type FormActionsProps = {
  apiPath: string;
  method?: "POST" | "PUT" | "PATCH";
  redirectTo: string;
  payload: Record<string, unknown>;
  deleteButton?: React.ReactNode;
};

export function FormActions({
  apiPath,
  method = "POST",
  redirectTo,
  payload,
  deleteButton,
}: FormActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(apiPath, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Save failed");
      }

      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
      <button
        type="button"
        disabled={loading}
        onClick={handleSubmit}
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Save className="h-4 w-4" />
        )}
        {loading ? "Saving..." : "Save Changes"}
      </button>
      {deleteButton}
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
