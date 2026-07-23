import {
  adminModels,
  createAdminCollectionHandlers,
} from "@/lib/admin-routes";

const handlers = createAdminCollectionHandlers({
  resource: "media",
  model: adminModels.media,
  orderBy: { createdAt: "desc" },
});

export const GET = handlers.GET;
export const POST = handlers.POST;
