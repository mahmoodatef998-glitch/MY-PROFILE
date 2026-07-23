import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  deserializeList,
  deserializeOutput,
  parseBody,
  requireAuth,
  serializeInput,
} from "@/lib/admin-api";

// Prisma delegates use strict arg types; we use a loose wrapper for generic CRUD.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PrismaModel = any;

type AdminRouteConfig = {
  resource: string;
  model: PrismaModel;
  orderBy?: object;
};

export function createAdminCollectionHandlers({
  resource,
  model,
  orderBy = { order: "asc" },
}: AdminRouteConfig) {
  return {
    GET: async () => {
      const { error } = await requireAuth();
      if (error) return error;

      const items = await model.findMany({ orderBy });
      return NextResponse.json(deserializeList(resource, items));
    },

    POST: async (request: NextRequest) => {
      const { error } = await requireAuth();
      if (error) return error;

      const body = await parseBody(request);
      if (!body) {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
      }

      const data = serializeInput(resource, body);
      const item = await model.create({ data });
      return NextResponse.json(deserializeOutput(resource, item), { status: 201 });
    },
  };
}

export function createAdminItemHandlers({
  resource,
  model,
}: AdminRouteConfig) {
  return {
    GET: async (
      _request: NextRequest,
      { params }: { params: Promise<{ id: string }> }
    ) => {
      const { error } = await requireAuth();
      if (error) return error;

      const { id } = await params;
      const item = await model.findUnique({ where: { id } });
      if (!item) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }

      return NextResponse.json(deserializeOutput(resource, item));
    },

    PUT: async (
      request: NextRequest,
      { params }: { params: Promise<{ id: string }> }
    ) => {
      const { error } = await requireAuth();
      if (error) return error;

      const body = await parseBody(request);
      if (!body) {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
      }

      const { id } = await params;
      const data = serializeInput(resource, body);
      const item = await model.update({ where: { id }, data });
      return NextResponse.json(deserializeOutput(resource, item));
    },

    PATCH: async (
      request: NextRequest,
      { params }: { params: Promise<{ id: string }> }
    ) => {
      const { error } = await requireAuth();
      if (error) return error;

      const body = await parseBody(request);
      if (!body) {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
      }

      const { id } = await params;
      const data = serializeInput(resource, body);
      const item = await model.update({ where: { id }, data });
      return NextResponse.json(deserializeOutput(resource, item));
    },

    DELETE: async (
      _request: NextRequest,
      { params }: { params: Promise<{ id: string }> }
    ) => {
      const { error } = await requireAuth();
      if (error) return error;

      const { id } = await params;
      await model.delete({ where: { id } });
      return NextResponse.json({ success: true });
    },
  };
}

export const adminModels = {
  projects: prisma.project,
  "case-studies": prisma.caseStudy,
  services: prisma.service,
  clients: prisma.client,
  testimonials: prisma.testimonial,
  blog: prisma.blogPost,
  technologies: prisma.technology,
  skills: prisma.skill,
  experience: prisma.experience,
  certificates: prisma.certificate,
  media: prisma.mediaAsset,
  messages: prisma.contactMessage,
} as const;
