#!/usr/bin/env node
// Usage: node scripts/set-admin-password.mjs "your-new-password" [admin-email]
import { readFile, writeFile } from "fs/promises";
import path from "path";
import bcrypt from "bcryptjs";

const [, , newPassword, email = "admin@mahmoudatef.com"] = process.argv;

if (!newPassword || newPassword.length < 8) {
  console.error("Usage: node scripts/set-admin-password.mjs <new-password (min 8 chars)> [email]");
  process.exit(1);
}

const dataPath = path.join(process.cwd(), "data", "content.json");
const db = JSON.parse(await readFile(dataPath, "utf8"));

const user = (db.AdminUser ?? []).find((u) => u.email === email);
if (!user) {
  console.error(`No AdminUser found with email ${email}`);
  process.exit(1);
}

user.passwordHash = await bcrypt.hash(newPassword, 12);
user.updatedAt = new Date().toISOString();

await writeFile(dataPath, JSON.stringify(db, null, 2));
console.log(`Password updated for ${email}. Commit data/content.json to keep it.`);
