import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build`         -> normal site in dist/ (path URLs like /menu)
// `npm run build:preview` -> one self-contained HTML file in dist-preview/ (hash URLs like #menu)
export default defineConfig(({ mode }) => ({
  plugins: mode === "preview" ? [react(), viteSingleFile()] : [react()],
  build: { outDir: mode === "preview" ? "dist-preview" : "dist" },
}));
