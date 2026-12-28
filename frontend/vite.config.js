import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const BACKEND = "http://127.0.0.1:8007";

export default defineConfig({
  base: "/",
  server: {
    host: "0.0.0.0",
    port: 5175,
    allowedHosts: ["justinecua.online", "ctf.justinecua.online"],
    proxy: {
      "/api": { target: BACKEND },
      "/media": { target: BACKEND },
      "/ws": {
        target: BACKEND,
        ws: true,
        headers: { origin: "http://localhost:5175" },
      },
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
