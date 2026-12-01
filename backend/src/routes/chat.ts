import express, { Router } from "express";
import { z } from "zod";
import { getKnowledgeIndex } from "../lib/chatbot/knowledge.js";
import { answer } from "../lib/chatbot/retrieval.js";
import { clientIp, rateLimit } from "../lib/rateLimit.js";

const chatSchema = z.object({
  message: z.string().trim().min(1, "Type a question first").max(300),
});

export const chatRouter = Router();

chatRouter.use(express.text({ type: "*/*", limit: "1mb" }));

chatRouter.post("/", async (req, res, next) => {
  try {
    const ip = clientIp(req);
    if (!rateLimit(`chat:${ip ?? "unknown"}`, 60, 60 * 1000)) {
      res.status(429).json({ ok: false, error: "Slow down a little." });
      return;
    }

    const raw = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? "");
    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      res.status(400).json({ ok: false, error: "Invalid JSON." });
      return;
    }

    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      res.status(422).json({
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid message.",
      });
      return;
    }

    const index = await getKnowledgeIndex();
    const result = answer(index, parsed.data.message);
    res.json({ ok: true, result });
  } catch (error) {
    next(error);
  }
});

chatRouter.all("/", (_req, res) => {
  res.status(405).json({ ok: false, error: "Method not allowed." });
});
