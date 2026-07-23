import {
  adminModels,
  createAdminCollectionHandlers,
} from "@/lib/admin-routes";

const handlers = createAdminCollectionHandlers({
  resource: "technologies",
  model: adminModels.technologies,
  orderBy: [{ order: "asc" }, { name: "asc" }],
});

export const GET = handlers.GET;
export const POST = handlers.POST;
