import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Plain client-side Vite + React SPA (no SSR / nitro / Cloudflare Workers).
// `vite build` emits a static bundle to dist/, ready for static hosting on Vercel.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    outDir: "dist",
  },
});
