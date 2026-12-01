---
name: update-chatbot-qa
description: Use when adding or editing chatbot questions and answers, loading the full Q&A dataset, fixing wrong or missed chatbot replies, or tuning MIN_CONFIDENCE_SCORE.
---

# Update the chatbot Q&A and tune the threshold

Read `docs/product/chatbot.md` first.

1. Edit `src/data/qa-dataset.json`: `{ id, questions[], answer, category? }`. Use only client-approved answers. Never generate replies at run time.
2. Check unique ids, non-empty `questions` and `answer`, and no question repeated across entries.
3. Devanagari text: fix the tokenizer first (see `docs/product/chatbot.md`). That is a code change, so write a failing test with a word such as `नमस्ते`.
4. Build a labelled question set (expected `id` or "none"), including out-of-scope questions, without personal data. Hold some back.
5. Record the top match and score from `search()` for each, using a temporary script or test. Remove it afterwards.
6. Compare thresholds by wrong answers and missed answers. A wrong answer is worse than a fallback. Add question variants for repeated misses.
7. Change `MIN_CONFIDENCE_SCORE` in `src/lib/chatbot/retrieval.ts` only with this evidence, then check the held-back set.
8. Run `npm test` and `npm run build`. Restart the server, because the index is cached per process. Try a few questions in the widget.
9. If answers repeat business facts, check that they match `src/lib/site-config.ts` and `src/data/faqs.ts`.
10. Record the threshold, dataset size, results and date in `docs/architecture/decisions.md`.
