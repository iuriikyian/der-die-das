import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// base: './' makes the built files work from any folder or static host (even file://-adjacent hosting)
export default defineConfig({
  base: "/der-die-das/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.ico",
        "favicon.svg",
        "apple-touch-icon-180x180.png",
      ],
      manifest: {
        name: "der-die-das",
        short_name: "der-die-das",
        description: "Memorize German articles with a quiz game",
        lang: "en",
        theme_color: "#0d78f2",
        background_color: "#f3f8fe",
        display: "standalone",
        start_url: "/der-die-das/",
        scope: "/der-die-das/",
        icons: [
          { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
});
