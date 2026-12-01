// Retrieval-based chatbot engine. It never generates free text: it finds the
// closest approved question in the knowledge base and returns its approved answer.
// Scoring is BM25 over every question variant; each entry keeps its best variant score.

export type QAEntry = {
  id: string;
  questions: string[];
  answer: string;
  category?: string;
};

export type Match = {
  entry: QAEntry;
  matchedQuestion: string;
  score: number;
};

export type ChatResult =
  | { kind: "answer"; answer: string; matchedQuestion: string; entryId: string; score: number }
  | { kind: "fallback"; message: string; suggestions: string[] };

const STOPWORDS = new Set([
  "a", "an", "the", "is", "are", "am", "was", "were", "be", "do", "does", "did",
  "you", "your", "i", "me", "my", "we", "our", "it", "its", "to", "of", "in",
  "on", "for", "and", "or", "can", "could", "would", "will", "please", "what",
  "which", "where", "how", "tell", "about", "any", "there", "this", "that",
]);

export function tokenize(text: string): string[] {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length > 0 && !STOPWORDS.has(t));
}

type Doc = { entryIndex: number; questionText: string; tokens: string[]; tf: Map<string, number> };

export type Index = {
  entries: QAEntry[];
  docs: Doc[];
  df: Map<string, number>;
  avgLen: number;
};

const K1 = 1.2;
const B = 0.75;

export function buildIndex(entries: QAEntry[]): Index {
  const docs: Doc[] = [];
  const df = new Map<string, number>();

  entries.forEach((entry, entryIndex) => {
    for (const q of entry.questions) {
      const tokens = tokenize(q);
      if (tokens.length === 0) continue;
      const tf = new Map<string, number>();
      for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
      for (const t of tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
      docs.push({ entryIndex, questionText: q, tokens, tf });
    }
  });

  const avgLen = docs.length
    ? docs.reduce((sum, d) => sum + d.tokens.length, 0) / docs.length
    : 0;

  return { entries, docs, df, avgLen };
}

export function search(index: Index, query: string, limit = 3): Match[] {
  const queryTokens = [...new Set(tokenize(query))];
  if (queryTokens.length === 0 || index.docs.length === 0) return [];

  const n = index.docs.length;
  const best = new Map<number, Match>();

  for (const doc of index.docs) {
    let score = 0;
    for (const t of queryTokens) {
      const f = doc.tf.get(t);
      if (!f) continue;
      const df = index.df.get(t) ?? 0;
      const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5));
      const norm = f * (K1 + 1) / (f + K1 * (1 - B + B * (doc.tokens.length / index.avgLen)));
      score += idf * norm;
    }
    if (score <= 0) continue;
    const current = best.get(doc.entryIndex);
    if (!current || score > current.score) {
      best.set(doc.entryIndex, {
        entry: index.entries[doc.entryIndex],
        matchedQuestion: doc.questionText,
        score,
      });
    }
  }

  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

// Minimum score before an answer is trusted. Tune this with real questions after the
// full dataset is loaded. Below it, the bot falls back to contact options instead of guessing.
export const MIN_CONFIDENCE_SCORE = 2.0;

export function answer(index: Index, query: string, minScore = MIN_CONFIDENCE_SCORE): ChatResult {
  const [top, ...rest] = search(index, query, 4);
  if (top && top.score >= minScore) {
    return {
      kind: "answer",
      answer: top.entry.answer,
      matchedQuestion: top.matchedQuestion,
      entryId: top.entry.id,
      score: top.score,
    };
  }
  return {
    kind: "fallback",
    message:
      "I'm not sure about that one. Please ask in a different way, or send us an enquiry and our team will reply.",
    suggestions: rest.length ? [top, ...rest].filter(Boolean).map((m) => m.matchedQuestion).slice(0, 3) : [],
  };
}
