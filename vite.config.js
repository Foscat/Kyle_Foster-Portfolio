import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import process from "node:process";

const normalizeModuleId = (id) => id.replaceAll("\\", "/");
const shouldReportCompressedSize = process.env.VITE_REPORT_COMPRESSED_SIZE === "true";
const projectRoot = import.meta.dirname;

export default defineConfig({
  plugins: [react({ jsxRuntime: "automatic" })],
  build: {
    chunkSizeWarningLimit: 1500,
    // Keep everyday builds focused on emitted assets; gzip reporting is available through build:report.
    reportCompressedSize: shouldReportCompressedSize,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = normalizeModuleId(id);

          if (!normalizedId.includes("/node_modules/")) {
            return;
          }

          if (
            normalizedId.includes("/node_modules/react/") ||
            normalizedId.includes("/node_modules/react-dom/") ||
            normalizedId.includes("/node_modules/scheduler/")
          ) {
            return "framework-react";
          }

          // The published 2.0 icon registry is a distinct vendor payload with its own budget.
          if (
            normalizedId.includes("/node_modules/ui-style-kit-icons/") &&
            /\.[cm]?js(?:$|\?)/u.test(normalizedId)
          ) {
            return "vendor-ste-icons";
          }

          // Allow Vite/Rolldown to auto-split remaining dependencies by usage.
          return;
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(projectRoot, "src"),
      components: path.resolve(projectRoot, "src/components"),
      assets: path.resolve(projectRoot, "src/assets"),
      pages: path.resolve(projectRoot, "src/pages"),
      navigation: path.resolve(projectRoot, "src/components/navigation"),
      hooks: path.resolve(projectRoot, "src/assets/hooks"),
      context: path.resolve(projectRoot, "src/assets/context"),
      data: path.resolve(projectRoot, "src/assets/data"),
      types: path.resolve(projectRoot, "src/types"),
      tests: path.resolve(projectRoot, "src/tests"),
      theme: path.resolve(projectRoot, "src/theme"),
      scripts: path.resolve(projectRoot, "scripts"),
    },
  },
  optimizeDeps: {
    // Mermaid/dayjs must be pre-bundled to avoid dev-time ESM interop errors
    // (`dayjs ... does not provide an export named 'default'`).
    // Pre-bundling avoids first-use hiccups in dev and keeps include aligned
    // to real dependencies in this repo.
    include: ["mermaid", "dayjs", "html-to-image"],
  },
});
