import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (name) => readFileSync(resolve(root, name), "utf8");

describe("HTML statis", () => {
  const index = read("index.html");
  const thanks = read("terima-kasih.html");

  it("index.html memuat meta SEO, bahasa, dan noscript", () => {
    expect(index).toContain('<html lang="id">');
    expect(index).toContain(
      "<title>HandyMany – Jasa Perbaikan Rumah di Batam</title>",
    );
    expect(index).toContain('<meta name="theme-color" content="#0B63CE" />');
    expect(index).toContain('rel="canonical"');
    expect(index).toContain('property="og:title"');
    expect(index).toContain('name="twitter:card"');
    expect(index).toContain("Pilih teknisi, atur jadwal kunjungan");
    expect(index).toContain("Versi uji coba untuk Android.");
    expect(index).toContain("<noscript>");
    expect(index).toContain('href="https://forms.gle/GANTI_INI"');
    expect(index).toContain('<div id="root"></div>');
    expect(index).not.toContain("og:image");
  });

  it("terima-kasih.html noindex dan memakai entri terpisah", () => {
    expect(thanks).toContain('<meta name="robots" content="noindex" />');
    expect(thanks).toContain('src="/src/thankyou.jsx"');
    expect(thanks).toContain('<div id="root"></div>');
  });

  it("robots.txt dan sitemap.xml tersedia di public", () => {
    const robots = read("public/robots.txt");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap:");
    const sitemap = read("public/sitemap.xml");
    expect(sitemap).toContain("<urlset");
    expect((sitemap.match(/<url>/g) ?? []).length).toBe(1);
    expect(sitemap).not.toContain("terima-kasih");
  });
});
