import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const base = "/";

const SCREENSHOT_IDS = ["hero", "cari", "profil", "kunjungan"];

/** Menulis manifest ketersediaan gambar di public/assets/screens untuk runtime. */
function refreshScreenshotManifest() {
  const dir = resolve(import.meta.dirname, "public/assets/screens");
  const availability = {};
  for (const id of SCREENSHOT_IDS) {
    availability[id] =
      ["webp", "png", "svg"].find((ext) => existsSync(resolve(dir, `${id}.${ext}`))) ??
      null;
  }
  const target = resolve(import.meta.dirname, "src/screenshot-manifest.js");
  const content = `// Dibuat otomatis oleh vite.config.js dari public/assets/screens.\nexport const SCREENSHOT_AVAILABILITY = ${JSON.stringify(availability, null, 2)};\n`;
  let current = "";
  try {
    current = readFileSync(target, "utf8");
  } catch {
    current = "";
  }
  if (current !== content) writeFileSync(target, content, "utf8");
}

refreshScreenshotManifest();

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
        kebijakanPrivasi: resolve(
          import.meta.dirname,
          "kebijakan-privasi.html",
        ),
        notFound: resolve(import.meta.dirname, "404.html"),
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
