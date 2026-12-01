import { promises as fs } from "node:fs";
import path from "node:path";
import type { Enquiry } from "./schema";

// Append-only JSON Lines store. Good for a small site. Move to a database
// (for example PostgreSQL via Prisma) before handling high traffic.
const STORE_PATH = process.env.ENQUIRY_STORE_PATH ?? path.join(process.cwd(), "data", "enquiries.jsonl");

export type StoredEnquiry = Omit<Enquiry, "website"> & {
  id: string;
  receivedAt: string;
  ip: string | null;
};

export async function saveEnquiry(enquiry: Omit<Enquiry, "website">, ip: string | null): Promise<StoredEnquiry> {
  const record: StoredEnquiry = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    ip,
    ...enquiry,
  };
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.appendFile(STORE_PATH, JSON.stringify(record) + "\n", "utf8");
  return record;
}
