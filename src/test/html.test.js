
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (name) => readFileSync(resolve(root, name), "utf8");

describe("HTML statis", () => {
  const index = read("index.html");
  const thanks = read("terima-kasih.html");
  const privacy = read("kebijakan-privasi.html");
  const notFound = read("404.html");
  const preRegister = read("pre-register.html");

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
    expect(index).toContain("docs.google.com/forms/");
    expect(index).not.toContain("GANTI_INI");
    expect(index).not.toContain("forms.gle");
    expect(index).toContain('<div id="root"></div>');
    expect(index).not.toContain("og:image");
  });

  it("terima-kasih.html noindex dan memakai entri terpisah", () => {
    expect(thanks).toContain('<meta name="robots" content="noindex" />');
    expect(thanks).toContain('src="/src/thankyou.jsx"');
    expect(thanks).toContain('<div id="root"></div>');
  });

  it("kebijakan-privasi.html dapat diindeks dan memakai entri terpisah", () => {
    expect(privacy).toContain('<html lang="id">');
    expect(privacy).toContain("<title>Kebijakan Privasi — HandyMany</title>");
    expect(privacy).not.toContain("<title>HandyMany");
    expect(privacy).toContain('<meta name="robots" content="index, follow" />');
    expect(privacy).toContain(
      'href="https://GANTI-DOMAIN.my.id/kebijakan-privasi.html"',
    );
    expect(privacy).toContain('name="description"');
    expect(privacy).toContain('property="og:title"');
    expect(privacy).toContain('rel="icon"');
    expect(privacy).toContain('src="/src/privacy.jsx"');
    expect(privacy).toContain("<noscript>");
    expect(privacy).toContain("index.html");
    expect(privacy).toContain('<div id="root"></div>');
  });

  it("404.html statis sederhana, noindex, dan menautkan kembali ke beranda", () => {
    expect(notFound).toContain('<html lang="id">');
    expect(notFound).toContain('<meta name="robots" content="noindex" />');
    expect(notFound).toContain("Halaman tidak ditemukan");
    expect(notFound).toContain('href="/"');
    expect(notFound).toContain("Kembali ke beranda");
    expect(notFound).toContain('<header class="site-header">');
    expect(notFound).toContain("Lewati ke konten utama");
    expect(notFound).not.toContain("<script");
  });

  it("pre-register.html noindex dan memakai entri terpisah", () => {
    expect(preRegister).toContain('<html lang="id">');
    expect(preRegister).toContain('<meta name="robots" content="noindex" />');
    expect(preRegister).toContain('<meta name="theme-color" content="#0B63CE" />');
    expect(preRegister).toContain('src="/src/preregister.jsx"');
    expect(preRegister).not.toContain("GANTI_INI");
    expect(preRegister).toContain('<div id="root"></div>');
  });

  it("robots.txt dan sitemap.xml tersedia di public", () => {
    const robots = read("public/robots.txt");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap:");

    const sitemap = read("public/sitemap.xml");
    expect(sitemap).toContain("<urlset");
    expect((sitemap.match(/<url>/g) ?? []).length).toBe(2);
    expect(sitemap).toContain("https://GANTI-DOMAIN.my.id/");
    expect(sitemap).toContain("kebijakan-privasi.html");
    expect(sitemap).not.toContain("terima-kasih");
  });
});