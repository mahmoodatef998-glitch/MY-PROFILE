import {
  adminModels,
  createAdminCollectionHandlers,
} from "@/lib/admin-routes";

const handlers = createAdminCollectionHandlers({
  resource: "projects",
  model: adminModels.projects,
  orderBy: [{ order: "asc" }, { createdAt: "desc" }],
});

export const GET = handlers.GET;
export const POST = handlers.POST;
