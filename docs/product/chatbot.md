# Chatbot guide

The bot is retrieval-only. It returns an approved answer word for word, or a fallback that links to the enquiry form. It never generates text.

| File | Role |
|---|---|
| `src/data/qa-dataset.json` | approved Q&A (3 samples now) |
| `src/lib/chatbot/retrieval.ts` | tokenizer, BM25 index, threshold |
| `src/lib/chatbot/knowledge.ts` | builds and caches the index |
| `src/app/api/chat/route.ts` | endpoint |
| `src/components/chatbot.tsx` | widget (since 2026-12-01; the older `chat-widget.tsx` is no longer used by the layout) |

The name comes from `siteConfig.chatbotName`.

## Dataset format

A JSON array of entries:

```json
{ "id": "sample-3", "questions": ["can i get samples", "do you provide samples"], "answer": "Yes, you can request samples through the contact form. Our team will get back to you.", "category": "samples" }
```

Give each entry a unique `id`. `questions` lists variants that share an answer. `category` is optional and search ignores it. Nothing validates the file at run time (`knowledge.ts` only casts the type).

## How matching works

1. Tokenize: NFKC normalise, lowercase, split on anything that is not a letter or number, drop English stopwords.
2. Score every question variant with BM25 (`K1 = 1.2`, `B = 0.75`). Repeated query words count once.
3. Each entry keeps its best variant score.
4. If the top score is at least `MIN_CONFIDENCE_SCORE` (2.0), return its answer. Otherwise return the fallback.

There is no stemming, synonym list or spelling correction: "sample" and "samples" are different words.

## Tuning MIN_CONFIDENCE_SCORE

The value is untuned. BM25 scores depend on dataset size and word rarity, so a threshold chosen on 3 entries says little about 10,000. Retune after every large dataset change.

1. Collect real questions, each labelled with the expected entry `id` or "none". Include out-of-scope questions. Remove personal data. Hold some back for the final check.
2. For each question, call `search(buildIndex(entries), question)` and record the top `id` and score. Use a temporary script or vitest file, and remove it afterwards.
3. For each candidate threshold, count wrong answers (the wrong `id`, or an answer where "none" was expected) and missed answers (a fallback although the top match was right).
4. Pick a threshold that keeps wrong answers acceptably low. A wrong answer is worse than a fallback.
5. Fix repeated misses by adding question variants before lowering the threshold.
6. Check the held-back questions, run `npm test`, and record the value, date and dataset size in `decisions.md`.

BM25 matches shared words, so one rare word can pass the threshold even when the question means something else.

## Hindi and Hinglish

- Hinglish in Latin script is tokenized normally, but only English stopwords are removed.
- **Devanagari is broken for many words.** The split pattern `[^\p{L}\p{N}]+` treats combining marks (vowel signs, virama, anusvara) as separators. For example, `नमस्ते` becomes `नमस` and `त`. This was reproduced with the same pattern in Node on 2026-12-01. The existing Unicode test uses `एक`, which has no marks, so it passes. The likely fix is to keep `\p{M}` as part of a word, with a new test. Not applied.

## Before loading about 10,000 entries

- Validate the file: unique ids, non-empty questions and answers.
- Check for the same question under two entries.
- Measure index build time, memory use and response time.
- Get client approval for the answers.
