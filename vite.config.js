import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["8qlmgj-5173.csb.app"],
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
});
