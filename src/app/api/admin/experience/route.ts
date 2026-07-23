import {
  adminModels,
  createAdminCollectionHandlers,
} from "@/lib/admin-routes";

const handlers = createAdminCollectionHandlers({
  resource: "experience",
  model: adminModels.experience,
  orderBy: [{ order: "asc" }, { createdAt: "desc" }],
});

export const GET = handlers.GET;
export const POST = handlers.POST;
