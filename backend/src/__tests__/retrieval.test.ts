import { describe, expect, it } from "vitest";
import { answer, buildIndex, tokenize, type QAEntry } from "../lib/chatbot/retrieval.js";

const entries: QAEntry[] = [
  {
    id: "addr",
    questions: ["where is your office", "what is your address"],
    answer: "Our office is in Bengaluru.",
  },
  {
    id: "samples",
    questions: ["do you provide samples", "can i get samples"],
    answer: "Yes, request samples through the contact form.",
  },
  {
    id: "barcode",
    questions: ["what are direct thermal barcode labels", "do you make barcode labels"],
    answer: "Ribbon-free labels for shipping and retail.",
  },
];

describe("tokenize", () => {
  it("lowercases, strips punctuation and removes stopwords", () => {
    expect(tokenize("Where IS your Office?!")).toEqual(["office"]);
  });

  it("keeps digits and Unicode letters", () => {
    expect(tokenize("Label 560053 एक")).toEqual(["label", "560053", "एक"]);
  });
});

describe("answer", () => {
  const index = buildIndex(entries);

  it("returns the approved answer for a close match", () => {
    const result = answer(index, "can you send samples?", 0.5);
    expect(result.kind).toBe("answer");
    if (result.kind === "answer") {
      expect(result.entryId).toBe("samples");
      expect(result.answer).toContain("request samples");
    }
  });

  it("matches a paraphrase that shares key words", () => {
    const result = answer(index, "what is the office address", 0.5);
    expect(result.kind === "answer" && result.entryId).toBe("addr");
  });

  it("falls back when nothing relevant is found", () => {
    const result = answer(index, "what is the capital of france");
    expect(result.kind).toBe("fallback");
  });

  it("falls back on an empty or stopword-only query", () => {
    expect(answer(index, "the and of").kind).toBe("fallback");
  });

  it("falls back when the score is below the confidence threshold", () => {
    const result = answer(index, "office", 999);
    expect(result.kind).toBe("fallback");
  });
});
