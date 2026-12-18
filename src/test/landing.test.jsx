import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import LandingPage from "../pages/LandingPage.jsx";
import { CONTENT } from "../content.js";
import { CONFIG } from "../config.js";

describe("LandingPage", () => {
  it("merender semua teks utama persis", () => {
    render(<LandingPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Perbaikan rumah di Batam, lebih mudah.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(CONTENT.hero.badge)).toBeInTheDocument();
    expect(screen.getByText(CONTENT.hero.lead)).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Layanan yang tersedia" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Cara kerjanya" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Untuk siapa HandyMany" }),
    ).toHaveClass("visually-hidden");
    expect(
      screen.getByRole("heading", { level: 2, name: "Siap mencoba HandyMany?" }),
    ).toBeInTheDocument();

    expect(screen.getByText(CONTENT.closing.text)).toBeInTheDocument();

    expect(screen.getByText(CONTENT.brand, { selector: "p" })).toBeInTheDocument();
    expect(screen.getByText("Dari Batam, untuk rumah Anda.")).toBeInTheDocument();
  });

  it("merender 8 layanan berurutan dengan keterangan persis", () => {
    render(<LandingPage />);
    const section = document.getElementById("layanan");
    const items = within(section).getAllByRole("listitem");
    const expected = [
      ["Cuci AC", "Pembersihan unit AC di rumahmu."],
      ["Perbaikan Listrik", "Perbaikan instalasi dan titik listrik."],
      ["Perbaikan Ledeng", "Perbaikan pipa, keran, dan saluran air."],
      ["Jasa Kebersihan", "Pembersihan rumah per ruangan."],
      ["Pengecatan", "Pengecatan interior atau eksterior."],
      ["Servis Elektronik", "Servis perangkat elektronik rumah."],
      ["Perbaikan Atap", "Perbaikan atap per blok 10 m²."],
      ["Jasa Serbaguna", "Pekerjaan rumah lain di luar kategori."],
    ];
    expect(items).toHaveLength(8);
    expected.forEach(([label, description], index) => {
      expect(within(items[index]).getByText(label)).toBeInTheDocument();
      expect(within(items[index]).getByText(description)).toBeInTheDocument();
    });
  });

  it("merender 3 langkah cara kerja berurutan dengan teks persis", () => {
    render(<LandingPage />);
    const section = document.getElementById("cara-kerja");
    const list = within(section).getByRole("list");
    expect(list.tagName).toBe("OL");
    const items = within(list).getAllByRole("listitem");
    expect(items).toHaveLength(3);

    const expected = [
      [
        "Pilih teknisi",
        "Cari teknisi sesuai kebutuhan dan lihat profilnya.",
      ],
      [
        "Atur kunjungan",
        "Pilih tanggal, jam kedatangan, dan alamat rumahmu.",
      ],
      [
        "Bayar setelah selesai",
        "Pembayaran langsung ke teknisi, di luar aplikasi.",
      ],
    ];
    expected.forEach(([title, description], index) => {
      expect(within(items[index]).getByRole("heading", { level: 3 })).toHaveTextContent(
        title,
      );
      expect(within(items[index]).getByText(description)).toBeInTheDocument();
      expect(
        within(items[index]).getByText(String(index + 1)),
      ).toHaveAttribute("aria-hidden", "true");
    });
  });

  it("merender dua kartu audiens dengan teks dan tombol yang benar", () => {
    render(<LandingPage />);
    const section = document.getElementById("untuk-teknisi");
    expect(
      within(section).getByRole("heading", { level: 3, name: "Untuk Pelanggan" }),
    ).toBeInTheDocument();
    expect(
      within(section).getByText("Temukan teknisi di Batam tanpa ribet."),
    ).toBeInTheDocument();
    expect(
      within(section).getByRole("heading", { level: 3, name: "Untuk Teknisi" }),
    ).toBeInTheDocument();
    expect(
      within(section).getByText("Dapatkan pekerjaan dari warga sekitar."),
    ).toBeInTheDocument();
    expect(
      within(section).getByRole("link", { name: "Gabung sebagai Teknisi" }),
    ).toBeInTheDocument();
  });

  it("mengarahkan semua tombol 'Daftar Sekarang' ke CTA_URL", () => {
    render(<LandingPage />);
    const ctas = screen.getAllByRole("link", { name: "Daftar Sekarang" });
    expect(ctas).toHaveLength(4);
    for (const cta of ctas) {
      expect(cta).toHaveAttribute("href", CONFIG.CTA_URL);
    }
  });

  it("mengarahkan tautan teknisi ke CTA_TEKNISI_URL dengan peran teknisi", () => {
    render(<LandingPage />);
    const audienceLinks = screen.getAllByRole("link", {
      name: "Gabung sebagai Teknisi",
    });
    expect(audienceLinks).toHaveLength(2);
    const links = [
      screen.getByRole("link", { name: "Saya teknisi, ingin bergabung" }),
      ...audienceLinks,
    ];
    const expectedBase = new URL(CONFIG.CTA_TEKNISI_URL);
    for (const link of links) {
      const url = new URL(link.href);
      expect(url.origin + url.pathname).toBe(
        expectedBase.origin + expectedBase.pathname,
      );
      expect(url.searchParams.get("peran")).toBe(CONFIG.PERAN_TEKNISI);
    }
  });

  it("meneruskan UTM dari URL ke semua CTA saat render", () => {
    window.history.replaceState(
      {},
      "",
      "/?utm_source=ig&utm_medium=ads&utm_campaign=launch&utm_content=hero&utm_term=batam&email=rahasia",
    );
    try {
      render(<LandingPage />);
      const cta = screen.getAllByRole("link", { name: "Daftar Sekarang" })[0];
      const url = new URL(cta.href);
      expect(url.searchParams.get("utm_source")).toBe("ig");
      expect(url.searchParams.get("utm_medium")).toBe("ads");
      expect(url.searchParams.get("utm_campaign")).toBe("launch");
      expect(url.searchParams.get("utm_content")).toBe("hero");
      expect(url.searchParams.get("utm_term")).toBe("batam");
      expect(url.searchParams.get("email")).toBeNull();
      expect(cta.href).not.toContain("rahasia");

      const techLink = screen.getByRole("link", {
        name: "Saya teknisi, ingin bergabung",
      });
      const techUrl = new URL(techLink.href);
      expect(techUrl.searchParams.get("utm_source")).toBe("ig");
      expect(techUrl.searchParams.get("peran")).toBe("Teknisi");
    } finally {
      window.history.replaceState({}, "", "/");
    }
  });

  it("menyediakan navigasi ke anchor yang ada, footer, dan skip link", () => {
    render(<LandingPage />);
    const nav = screen.getByRole("navigation", { name: "Navigasi utama" });
    const navLinks = within(nav).getAllByRole("link");
    expect(navLinks.map((link) => link.textContent)).toEqual([
      "Layanan",
      "Cara Kerja",
      "Untuk Teknisi",
    ]);
    expect(navLinks.map((link) => link.getAttribute("href"))).toEqual([
      "#layanan",
      "#cara-kerja",
      "#untuk-teknisi",
    ]);
    for (const link of navLinks) {
      const id = link.getAttribute("href").slice(1);
      expect(document.getElementById(id)).toBeInTheDocument();
    }

    const skip = screen.getByRole("link", { name: "Lewati ke konten utama" });
    expect(skip).toHaveAttribute("href", "#konten");
    expect(document.getElementById("konten").tagName).toBe("MAIN");

    const footerNav = screen.getByRole("navigation", { name: "Tautan kaki" });
    const footerLinks = within(footerNav).getAllByRole("link");
    expect(footerLinks.map((link) => link.textContent)).toEqual([
      "Layanan",
      "Cara Kerja",
      "Untuk Teknisi",
      "Tampilan",
      "Pertanyaan Umum",
      "Alur Teknisi",
    ]);
    for (const link of footerLinks) {
      const id = link.getAttribute("href").slice(1);
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).queryByRole("link", { name: "Kebijakan Privasi" }),
    ).not.toBeInTheDocument();
    expect(footer).not.toHaveTextContent(CONTENT.footer.privacy);
    expect(footer).not.toHaveTextContent(`© ${new Date().getFullYear()}`);
    expect(footer).toBeInTheDocument();
  });

  it("memiliki satu h1, urutan judul tanpa lompatan, dan struktur landmark", () => {
    render(<LandingPage />);
    const headings = Array.from(
      document.querySelectorAll("h1, h2, h3, h4, h5, h6"),
    );
    expect(headings.filter((h) => h.tagName === "H1")).toHaveLength(1);
    expect(headings.map((h) => h.textContent)).toEqual([
      "Perbaikan rumah di Batam, lebih mudah.",
      "Layanan yang tersedia",
      "Cara kerjanya",
      "Pilih teknisi",
      "Atur kunjungan",
      "Bayar setelah selesai",
      "Lihat aplikasinya",
      "Untuk siapa HandyMany",
      "Untuk Pelanggan",
      "Untuk Teknisi",
      "Alur kerja untuk teknisi",
      "Daftar sebagai teknisi",
      "Pilih keahlian",
      "Verifikasi akun",
      "Terima pesanan",
      "Datang dan kerjakan",
      "Selesai dan terima bayaran",
      "Pertanyaan umum",
      ...CONTENT.faq.items.map((item) => item.question),
      CONTENT.faq.data.question,
      ...CONTENT.faq.afterData.map((item) => item.question),
      "Siap mencoba HandyMany?",
    ]);
    let previousLevel = 0;
    for (const heading of headings) {
      const level = Number(heading.tagName.slice(1));
      expect(level - previousLevel).toBeLessThanOrEqual(1);
      previousLevel = level;
    }

    expect(screen.getAllByRole("banner")).toHaveLength(1);
    expect(screen.getByRole("main")).toHaveAttribute("id", "konten");
    const sections = document.querySelectorAll("main section");
    expect(sections.length).toBeGreaterThanOrEqual(5);
    for (const section of sections) {
      const labelledBy = section.getAttribute("aria-labelledby");
      expect(labelledBy).toBeTruthy();
      expect(document.getElementById(labelledBy)).toBeInTheDocument();
    }
  });

  it("memberi alt pada gambar dan menyembunyikan semua ikon dekoratif", () => {
    render(<LandingPage />);
    const images = Array.from(document.querySelectorAll("img"));
    expect(images.length).toBeGreaterThan(0);
    for (const image of images) {
      expect(image).toHaveAttribute("alt");
      expect(image.getAttribute("alt").trim().length).toBeGreaterThan(0);
      expect(image).toHaveAttribute("width");
      expect(image).toHaveAttribute("height");
    }
    const heroImage = screen.getByRole("img", {
      name: "Tampilan aplikasi HandyMany",
    });
    expect(heroImage).toHaveAttribute("fetchpriority", "high");
    expect(heroImage).not.toHaveAttribute("loading", "lazy");

    const svgs = Array.from(document.querySelectorAll("svg"));
    expect(svgs).toHaveLength(23);
    for (const svg of svgs) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg).toHaveAttribute("focusable", "false");
    }
  });

  it("setiap tautan punya nama akses yang tidak kosong", () => {
    render(<LandingPage />);
    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(13);
    for (const link of links) {
      expect(link).toHaveAccessibleName();
    }
  });

  it("menampilkan placeholder bila gambar ponsel gagal dimuat", () => {
    render(<LandingPage />);
    const image = screen.getByRole("img", {
      name: "Tampilan aplikasi HandyMany",
    });
    fireEvent.error(image);
    expect(
      screen.queryByRole("img", { name: "Tampilan aplikasi HandyMany" }),
    ).not.toBeInTheDocument();
    const placeholder = screen.getByRole("img", {
      name: "Tangkapan layar aplikasi",
    });
    expect(placeholder).toBeInTheDocument();
    expect(placeholder).toHaveTextContent("Tangkapan layar aplikasi");
  });
});
