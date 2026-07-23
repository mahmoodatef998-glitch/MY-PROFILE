import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { parseJsonArray, toJsonArray } from "@/lib/utils";

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  return { session, error: null };
}

export const JSON_ARRAY_FIELDS: Record<string, string[]> = {
  projects: ["features", "technologies", "results", "gallery", "videos", "pdfs"],
  "case-studies": ["results", "screenshots"],
  services: ["features"],
  blog: ["tags"],
};

export function serializeInput(
  resource: string,
  body: Record<string, unknown>
): Record<string, unknown> {
  const fields = JSON_ARRAY_FIELDS[resource] ?? [];
  const result = { ...body };
  for (const field of fields) {
    if (field in result && result[field] !== undefined) {
      result[field] = toJsonArray(result[field] as string[] | string);
    }
  }
  return result;
}

export function deserializeOutput<T extends Record<string, unknown>>(
  resource: string,
  record: T
): T {
  const fields = JSON_ARRAY_FIELDS[resource] ?? [];
  const result = { ...record };
  for (const field of fields) {
    if (typeof result[field] === "string") {
      (result as Record<string, unknown>)[field] = parseJsonArray(
        result[field] as string
      );
    }
  }
  return result;
}

export function deserializeList<T extends Record<string, unknown>>(
  resource: string,
  records: T[]
): T[] {
  return records.map((record) => deserializeOutput(resource, record));
}

export async function parseBody(request: Request) {
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}
