import express, { Router } from "express";
import { enquirySchema } from "../lib/enquiry/schema.js";
import { saveEnquiry } from "../lib/enquiry/store.js";
import { clientIp, rateLimit } from "../lib/rateLimit.js";

const MAX_BODY_BYTES = 16 * 1024;

export const enquiryRouter = Router();

enquiryRouter.use(express.text({ type: "*/*", limit: "1mb" }));

enquiryRouter.post("/", async (req, res, next) => {
  try {
    const ip = clientIp(req);
    if (!rateLimit(`enquiry:${ip ?? "unknown"}`, 5, 10 * 60 * 1000)) {
      res.status(429).json({
        ok: false,
        error: "Too many enquiries. Please try again in a few minutes.",
      });
      return;
    }

    const raw = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? "");
    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
      res.status(413).json({ ok: false, error: "Request is too large." });
      return;
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      res.status(400).json({ ok: false, error: "Invalid JSON." });
      return;
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      res.status(422).json({
        ok: false,
        error: "Please check the form.",
        fields: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    // Honeypot filled: pretend success so bots get no signal.
    if (parsed.data.website) {
      res.status(201).json({ ok: true, id: null });
      return;
    }

    const enquiry = { ...parsed.data };
    delete (enquiry as { website?: string }).website;
    const record = await saveEnquiry(enquiry, ip);
    res.status(201).json({ ok: true, id: record.id });
  } catch (error) {
    next(error);
  }
});

enquiryRouter.all("/", (_req, res) => {
  res.status(405).json({ ok: false, error: "Method not allowed." });
});
