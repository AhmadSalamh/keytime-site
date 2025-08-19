import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["swiper"],
  },
  build: {
    outDir: 'dist',  // Ensure the build output directory is 'dist'
    chunkSizeWarningLimit: 8000,
    emptyOutDir: false, // Prevent Vite from cleaning the output directory
  },
});
