import express from "express";
import fs from "node:fs";
import path from "node:path";
import { env } from "./config/env.js";
import { chatRouter } from "./routes/chat.js";
import { enquiryRouter } from "./routes/enquiry.js";
import { healthRouter } from "./routes/health.js";

const WIX_REDIRECTS: Record<string, string> = {
  "/blank": "/products/speciality-labels",
  "/blank-1": "/products/paper-labels",
  "/blank-1-1": "/products/film-labels",
  "/blank-2": "/products/direct-thermal-barcode-labels",
  "/blank-3": "/products/papers-boards-print-media",
};

const KNOWN_CATEGORY_SLUGS = new Set([
  "paper-labels",
  "film-labels",
  "speciality-labels",
  "direct-thermal-barcode-labels",
  "papers-boards-print-media",
]);

const KNOWN_STATIC_ROUTES = new Set([
  "/",
  "/about-us",
  "/products",
  "/contact",
  "/terms-and-conditions",
  "/privacy-policy",
  "/accessibility-statement",
]);

export function createApp() {
  const app = express();

  app.use((req, res, next) => {
    const origin = req.header("origin");
    if (origin && origin === env.corsOrigin) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    }
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }
    next();
  });

  app.use("/api/health", healthRouter);
  app.use("/api/enquiry", enquiryRouter);
  app.use("/api/chat", chatRouter);

  // Old Wix placeholder URL redirects
  app.get(Object.keys(WIX_REDIRECTS), (req, res) => {
    const target = WIX_REDIRECTS[req.path];
    if (target) {
      res.redirect(308, target);
      return;
    }
    res.status(404).end();
  });

  // Serve built frontend in production if present, returning real 404 for unknown routes/categories.
  const frontendDist = path.resolve(process.cwd(), "../frontend/dist");
  if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist));

    app.get("/{*path}", (req, res) => {
      const reqPath = req.path.replace(/\/+$/, "") || "/";
      const isKnownCategory =
        reqPath.startsWith("/products/") &&
        KNOWN_CATEGORY_SLUGS.has(reqPath.slice("/products/".length));

      const status = KNOWN_STATIC_ROUTES.has(reqPath) || isKnownCategory ? 200 : 404;
      res.status(status).sendFile(path.join(frontendDist, "index.html"));
    });
  }

  app.use((_req, res) => {
    res.status(404).json({ ok: false, error: "Not found." });
  });

  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      void _next;
      console.error("Unhandled server error:", err);
      res.status(500).json({ ok: false, error: "Internal server error." });
    },
  );

  return app;
}
