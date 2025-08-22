import { defineConfig } from "vite";

export default defineConfig({
  root: ".", // Root at project root
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port: 3000,
  },
});
