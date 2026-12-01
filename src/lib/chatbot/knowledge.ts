import dataset from "@/data/qa-dataset.json";
import { buildIndex, type QAEntry } from "./retrieval";

// Built once per server process. Replace qa-dataset.json with the full ~10,000 entry set.
let cached: ReturnType<typeof buildIndex> | null = null;

export function getKnowledgeIndex() {
  if (!cached) cached = buildIndex(dataset as QAEntry[]);
  return cached;
}
