"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Copy, Trash2, Check } from "lucide-react";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { formatBytes } from "@/lib/utils";

type MediaAsset = {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  alt: string;
  folder: string;
  createdAt: string;
};

export function MediaLibraryClient({
  initialAssets,
}: {
  initialAssets: MediaAsset[];
}) {
  const router = useRouter();
  const [assets, setAssets] = useState(initialAssets);
  const [copied, setCopied] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  }

  async function deleteAsset(id: string) {
    if (!confirm("Delete this asset?")) return;
    setDeleting(id);
    try {
      await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
      setAssets((prev) => prev.filter((a) => a.id !== id));
      startTransition(() => router.refresh());
    } finally {
      setDeleting(null);
    }
  }

  return (
    <>
      <div className="glass mb-8 rounded-2xl p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
          Upload New File
        </h2>
        <MediaUploader
          onUploaded={async () => {
            const res = await fetch("/api/admin/media");
            if (res.ok) {
              const data = await res.json();
              setAssets(data);
            }
            startTransition(() => router.refresh());
          }}
          label="Choose File to Upload"
        />
        <p className="mt-3 text-xs text-muted">
          Accepted: images, videos, PDF, DOC/DOCX, PPT/PPTX — max 20MB
        </p>
      </div>

      {assets.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-sm text-muted">
          No media assets yet. Upload your first file above.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {assets.map((asset) => (
            <div key={asset.id} className="glass overflow-hidden rounded-2xl">
              <div className="flex aspect-video items-center justify-center bg-[#0b1220]">
                {asset.mimeType.startsWith("image/") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset.url}
                    alt={asset.alt || asset.originalName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-xs uppercase tracking-wider text-muted">
                    {asset.mimeType.split("/")[1]}
                  </span>
                )}
              </div>
              <div className="space-y-2 p-4">
                <p className="truncate text-sm font-medium text-white">
                  {asset.originalName}
                </p>
                <p className="text-xs text-muted">
                  {formatBytes(asset.size)} · {asset.folder}
                </p>
                <p className="truncate text-xs text-primary">{asset.url}</p>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => copyUrl(asset.url)}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-white transition hover:bg-white/5"
                  >
                    {copied === asset.url ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    Copy URL
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAsset(asset.id)}
                    disabled={deleting === asset.id}
                    className="inline-flex items-center justify-center rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
