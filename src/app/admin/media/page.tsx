import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/admin/PageHeader";
import { MediaLibraryClient } from "@/components/admin/MediaLibraryClient";

export default async function MediaLibraryPage() {
  const assets = await prisma.mediaAsset.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader
        title="Media Library"
        description="Upload and manage images, videos, PDFs, and documents."
      />
      <MediaLibraryClient
        initialAssets={assets.map((asset) => ({
          ...asset,
          createdAt: asset.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}
