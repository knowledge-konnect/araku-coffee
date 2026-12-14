import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  environments: {
    client: { build: { outDir: "dist" } },
    ssr: { build: { outDir: ".tanstack/server" } },
  },
  plugins: [
    tanstackStart({
      server: { entry: "server" },
      spa: { enabled: true },
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
      },
      pages: [{ path: "/confirmation", prerender: { enabled: true } }],
    }),
    react(),
    tailwindcss(),
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
  ],
});
