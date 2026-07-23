import { adminModels, createAdminItemHandlers } from "@/lib/admin-routes";

const handlers = createAdminItemHandlers({
  resource: "testimonials",
  model: adminModels.testimonials,
});

export const GET = handlers.GET;
export const PUT = handlers.PUT;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
