import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const proxyTarget = process.env.VITE_PROXY_TARGET ?? "http://localhost:3000";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/auth": {
        target: proxyTarget,
        changeOrigin: true,
      },
      "/users": {
        target: proxyTarget,
        changeOrigin: true,
      },
      "/barbers": {
        target: proxyTarget,
        changeOrigin: true,
      },
      "/specialties": {
        target: proxyTarget,
        changeOrigin: true,
      },
      "/schedules": {
        target: proxyTarget,
        changeOrigin: true,
      },
    },
  },
});
