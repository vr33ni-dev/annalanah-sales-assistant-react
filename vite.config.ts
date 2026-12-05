import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { readFileSync } from "fs";
import { componentTagger } from "lovable-tagger";

const appVersion: string = JSON.parse(
  readFileSync(path.resolve(__dirname, "package.json"), "utf-8"),
).version;

/** Fills __APP_VERSION__ in index.html (used by the BugDrop widget's data-app-version). */
const appVersionHtml = (): Plugin => ({
  name: "app-version-html",
  transformIndexHtml: (html) => html.replaceAll("__APP_VERSION__", appVersion),
});

// Detect Lovable environment via env var or default to local dev port
const isLovable = process.env.LOVABLE === "true" || process.env.REPL_SLUG;
const serverPort = isLovable ? 8080 : 5002;

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "/",
  build: { sourcemap: mode !== "prod" },
  server: {
    host: "::",
    port: serverPort,
    // proxy /api to backend (no CORS in dev) - only active locally
    proxy: isLovable
      ? undefined
      : {
          "/api": { target: "http://localhost:8080", changeOrigin: true },
          "/auth": { target: "http://localhost:8080", changeOrigin: true },
        },
  },
  plugins: [
    react(),
    appVersionHtml(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
  },
}));
