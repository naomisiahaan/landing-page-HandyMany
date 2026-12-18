import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

const base = "/";

/** Menambahkan preload font Inter latin hanya pada build produksi (nama berkas stabil). */
function interFontPreload() {
  return {
    name: "inter-font-preload",
    apply: "build",
    transformIndexHtml() {
      return [
        {
          tag: "link",
          attrs: {
            rel: "preload",
            href: `${base}assets/fonts/inter-latin-wght-normal.woff2`,
            as: "font",
            type: "font/woff2",
            crossorigin: "",
          },
          injectTo: "head",
        },
      ];
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), interFontPreload()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        terimaKasih: resolve(import.meta.dirname, "terima-kasih.html"),
      },
      output: {
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? assetInfo.name ?? "";
          if (/\.(woff2?|ttf|otf)$/i.test(name)) {
            return "assets/fonts/[name][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    css: true,
    restoreMocks: true,
  },
});
