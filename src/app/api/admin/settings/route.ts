import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseBody, requireAuth } from "@/lib/admin-api";

export async function GET() {
  const { error } = await requireAuth();
  if (error) return error;

  const settings = await prisma.siteSettings.findUnique({
    where: { id: "main" },
  });

  if (!settings) {
    return NextResponse.json({ error: "Settings not found" }, { status: 404 });
  }

  return NextResponse.json(settings);
}

export async function PUT(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  const body = await parseBody(request);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { id: _, ...data } = body;
  void _;

  const settings = await prisma.siteSettings.upsert({
    where: { id: "main" },
    update: data as Parameters<typeof prisma.siteSettings.update>[0]["data"],
    create: { id: "main", ...(data as Parameters<typeof prisma.siteSettings.create>[0]["data"]) },
  });

  return NextResponse.json(settings);
}
