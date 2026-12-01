import fs from "node:fs/promises";
import path from "node:path";
import { prisma } from "../prisma.js";
import { buildIndex, type Index, type QAEntry } from "./retrieval.js";

// Built once per server process from PostgreSQL qa_entries (falling back to data/qa-dataset.json).
let cached: Index | null = null;

async function loadEntriesFromFile(): Promise<QAEntry[]> {
  const datasetPath = path.resolve(process.cwd(), "data/qa-dataset.json");
  const raw = await fs.readFile(datasetPath, "utf8");
  return JSON.parse(raw) as QAEntry[];
}

export async function getKnowledgeIndex(): Promise<Index> {
  if (cached) return cached;

  try {
    const rows = await prisma.qaEntry.findMany();
    if (rows.length > 0) {
      const entries: QAEntry[] = rows.map((row) => ({
        id: row.id,
        questions: row.questions,
        answer: row.answer,
        category: row.category ?? undefined,
      }));
      cached = buildIndex(entries);
      return cached;
    }
  } catch {
    // Fall back to the local JSON file if PostgreSQL is not reachable yet.
  }

  cached = buildIndex(await loadEntriesFromFile());
  return cached;
}

export function resetKnowledgeCache(): void {
  cached = null;
}
