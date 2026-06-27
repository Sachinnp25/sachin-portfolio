import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteCompression from "vite-plugin-compression";

// Vite config: React + gzip compression + manual chunk splitting
// so heavy libraries (three.js, gsap) load as separate, cacheable bundles.
export default defineConfig({
  plugins: [react(), viteCompression({ algorithm: "gzip" })],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ["three", "@react-three/fiber", "@react-three/drei"],
          gsap: ["gsap"],
          motion: ["framer-motion"],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
