import { randomBytes } from "crypto";
import fs from "fs";
import path from "path";

type Row = Record<string, any>;

type CollectionName =
  | "AdminUser"
  | "SiteSettings"
  | "Service"
  | "Project"
  | "CaseStudy"
  | "Technology"
  | "Client"
  | "Testimonial"
  | "ProcessStep"
  | "BlogPost"
  | "Experience"
  | "Certificate"
  | "Skill"
  | "MediaAsset"
  | "ContactMessage";

type DatabaseShape = Record<CollectionName, Row[]>;

const DATA_PATH = path.join(process.cwd(), "data", "content.json");

function cuid() {
  return `c${randomBytes(12).toString("hex")}`;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function readDb(): DatabaseShape {
  const raw = fs.readFileSync(DATA_PATH, "utf8");
  return JSON.parse(raw) as DatabaseShape;
}

function writeDb(db: DatabaseShape) {
  // On Vercel the filesystem is read-only except /tmp.
  // Writes succeed locally; on Vercel they are best-effort and may fail.
  try {
    fs.writeFileSync(DATA_PATH, JSON.stringify(db, null, 2));
  } catch {
    // Keep in-memory mutation for the current request only.
  }
}

function matchesWhere(row: Row, where: Row = {}) {
  return Object.entries(where).every(([key, value]) => row[key] === value);
}

function sortRows(rows: Row[], orderBy?: Row | Row[]) {
  if (!orderBy) return rows;
  const orders = Array.isArray(orderBy) ? orderBy : [orderBy];
  return [...rows].sort((a, b) => {
    for (const order of orders) {
      const [key, direction] = Object.entries(order)[0] ?? [];
      if (!key) continue;
      const av = a[key];
      const bv = b[key];
      if (av === bv) continue;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (av < bv) return direction === "desc" ? 1 : -1;
      if (av > bv) return direction === "desc" ? -1 : 1;
    }
    return 0;
  });
}

function createModel(collection: CollectionName): any {
  return {
    async findMany(args: {
      where?: Row;
      orderBy?: Row | Row[];
      take?: number;
      select?: Row;
    } = {}) {
      const db = readDb();
      let rows = (db[collection] ?? []).filter((row) =>
        matchesWhere(row, args.where)
      );
      rows = sortRows(rows, args.orderBy);
      if (typeof args.take === "number") rows = rows.slice(0, args.take);
      if (args.select) {
        const keys = Object.keys(args.select).filter((key) => args.select?.[key]);
        rows = rows.map((row) => {
          const picked: Row = {};
          for (const key of keys) picked[key] = row[key];
          return picked;
        });
      }
      return clone(rows);
    },

    async findUnique(args: { where: Row }) {
      const db = readDb();
      const row = (db[collection] ?? []).find((item) =>
        matchesWhere(item, args.where)
      );
      return row ? clone(row) : null;
    },

    async findFirst(args: { where?: Row; orderBy?: Row | Row[] } = {}) {
      const rows = await this.findMany({
        where: args.where,
        orderBy: args.orderBy,
        take: 1,
      });
      return rows[0] ?? null;
    },

    async count(args: { where?: Row } = {}) {
      const db = readDb();
      return (db[collection] ?? []).filter((row) =>
        matchesWhere(row, args.where)
      ).length;
    },

    async create(args: { data: Row }) {
      const db = readDb();
      const now = new Date().toISOString();
      const row: Row = {
        id: typeof args.data.id === "string" ? args.data.id : cuid(),
        ...args.data,
        createdAt: args.data.createdAt ?? now,
        updatedAt: args.data.updatedAt ?? now,
      };
      db[collection] = [...(db[collection] ?? []), row];
      writeDb(db);
      return clone(row);
    },

    async createMany(args: { data: Row[] }) {
      const db = readDb();
      const now = new Date().toISOString();
      const rows = args.data.map((item) => ({
        id: typeof item.id === "string" ? item.id : cuid(),
        ...item,
        createdAt: item.createdAt ?? now,
        updatedAt: item.updatedAt ?? now,
      }));
      db[collection] = [...(db[collection] ?? []), ...rows];
      writeDb(db);
      return { count: rows.length };
    },

    async update(args: { where: Row; data: Row }) {
      const db = readDb();
      const list = db[collection] ?? [];
      const index = list.findIndex((item) => matchesWhere(item, args.where));
      if (index < 0) {
        throw new Error(`${collection} record not found`);
      }
      const updated = {
        ...list[index],
        ...args.data,
        updatedAt: new Date().toISOString(),
      };
      list[index] = updated;
      db[collection] = list;
      writeDb(db);
      return clone(updated);
    },

    async upsert(args: { where: Row; create: Row; update: Row }) {
      const existing = await this.findUnique({ where: args.where });
      if (existing) {
        return this.update({ where: args.where, data: args.update });
      }
      return this.create({ data: { ...args.where, ...args.create } });
    },

    async delete(args: { where: Row }) {
      const db = readDb();
      const list = db[collection] ?? [];
      const index = list.findIndex((item) => matchesWhere(item, args.where));
      if (index < 0) {
        throw new Error(`${collection} record not found`);
      }
      const [removed] = list.splice(index, 1);
      db[collection] = list;
      writeDb(db);
      return clone(removed);
    },

    async deleteMany(args: { where?: Row } = {}) {
      const db = readDb();
      const before = db[collection] ?? [];
      const kept = before.filter((row) => !matchesWhere(row, args.where ?? {}));
      db[collection] = kept;
      writeDb(db);
      return { count: before.length - kept.length };
    },
  };
}

export const prisma = {
  adminUser: createModel("AdminUser"),
  siteSettings: createModel("SiteSettings"),
  service: createModel("Service"),
  project: createModel("Project"),
  caseStudy: createModel("CaseStudy"),
  technology: createModel("Technology"),
  client: createModel("Client"),
  testimonial: createModel("Testimonial"),
  processStep: createModel("ProcessStep"),
  blogPost: createModel("BlogPost"),
  experience: createModel("Experience"),
  certificate: createModel("Certificate"),
  skill: createModel("Skill"),
  mediaAsset: createModel("MediaAsset"),
  contactMessage: createModel("ContactMessage"),
  async $disconnect() {
    return;
  },
};
