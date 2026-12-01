import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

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

function spaRoutesPlugin(): Plugin {
  return {
    name: "spa-redirects-and-404",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url ?? "/";
        const reqPath = rawUrl.split("?")[0].replace(/\/+$/, "") || "/";

        const redirectTarget = WIX_REDIRECTS[reqPath];
        if (redirectTarget) {
          res.statusCode = 308;
          res.setHeader("Location", redirectTarget);
          res.end();
          return;
        }

        const isAssetOrInternal =
          reqPath.startsWith("/api/") ||
          reqPath.startsWith("/@") ||
          reqPath.startsWith("/src/") ||
          reqPath.startsWith("/node_modules/") ||
          reqPath.includes(".");

        if (!isAssetOrInternal) {
          const isKnownCategory =
            reqPath.startsWith("/products/") &&
            KNOWN_CATEGORY_SLUGS.has(reqPath.slice("/products/".length));

          if (!KNOWN_STATIC_ROUTES.has(reqPath) && !isKnownCategory) {
            const origWriteHead = res.writeHead.bind(res);
            res.writeHead = ((_statusCode: number, ...args: unknown[]) => {
              return (origWriteHead as (...a: unknown[]) => typeof res)(404, ...args);
            }) as typeof res.writeHead;
            res.statusCode = 404;
          }
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), spaRoutesPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
    proxy: {
      "/api": {
        target: process.env.VITE_API_TARGET ?? "http://localhost:4000",
        changeOrigin: true,
      },
    },
  },
});
