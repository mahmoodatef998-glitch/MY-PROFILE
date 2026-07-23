import {
  adminModels,
  createAdminCollectionHandlers,
} from "@/lib/admin-routes";

const handlers = createAdminCollectionHandlers({
  resource: "case-studies",
  model: adminModels["case-studies"],
  orderBy: [{ order: "asc" }, { createdAt: "desc" }],
});

export const GET = handlers.GET;
export const POST = handlers.POST;
