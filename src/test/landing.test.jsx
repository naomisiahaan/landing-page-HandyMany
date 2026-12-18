
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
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
      screen.getByRole("heading", {
        level: 2,
        name: "Mengapa Bergabung dengan HandyMany?",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Cara kerjanya",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Untuk siapa HandyMany",
      }),
    ).toHaveClass("visually-hidden");

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Siap mencoba HandyMany?",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(CONTENT.closing.text, {
        selector: "#siap-mencoba p",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText(CONTENT.brand, { selector: "p" })).toBeInTheDocument();
    expect(screen.getAllByText(CONTENT.footer.tagline).length).toBeGreaterThan(0);
    expect(screen.getByText(CONTENT.footer.copyright)).toBeInTheDocument();
    expect(screen.getAllByText(CONTENT.faq.badge).length).toBeGreaterThan(0);
    expect(screen.getByText(CONTENT.faq.subtitle)).toBeInTheDocument();
    expect(screen.getByText(CONTENT.faq.help.title)).toBeInTheDocument();
  });

  it("memakai brand HandyMany dengan logo asli di navbar", () => {
    render(<LandingPage />);

    const brand = screen.getByRole("link", { name: CONTENT.brand });
    const logo = brand.querySelector("img");

    expect(brand).toHaveAttribute("href", "#top");
    expect(logo).toBeInTheDocument();
    expect(logo.getAttribute("src")).toMatch(/logo.*fix.*svg/i);
  });

  it("merender benefit layanan dengan judul dan deskripsi persis", () => {
    render(<LandingPage />);

    const section = document.getElementById("layanan");
    const expected = [
      ["Platform layanan rumah tangga lokal", "Dibangun untuk kebutuhan warga Batam dengan layanan yang relevan dan dekat."],
      ["Profil penyedia jasa", "Tampilkan keahlian dan informasi layanan agar mudah ditemukan pelanggan."],
      ["Portofolio pekerjaan", "Bantu calon pelanggan melihat kualitas kerja sebelum memilih."],
      ["Rating dan ulasan", "Bangun kepercayaan lewat pengalaman nyata dari pengguna."],
      ["Pemesanan praktis", "Alur yang sederhana dari mencari layanan sampai menghubungi penyedia jasa."],
    ];

    expect(within(section).getByText("Kenapa HandyMany")).toBeInTheDocument();
    for (const [title, description] of expected) {
      expect(within(section).getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
      expect(within(section).getByText(description)).toBeInTheDocument();
    }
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
      expect(
        within(items[index]).getByRole("heading", { level: 3 }),
      ).toHaveTextContent(title);

      expect(
        within(items[index]).getByText(description),
      ).toBeInTheDocument();

      expect(
        within(items[index]).getByText(String(index + 1)),
      ).toHaveAttribute("aria-hidden", "true");
    });
  });

  it("merender dua kartu audiens dengan teks dan tombol yang benar", () => {
    render(<LandingPage />);

    const section = document.getElementById("untuk-teknisi");

    expect(
      within(section).getByText(CONTENT.audience.customers.tag),
    ).toBeInTheDocument();

    expect(
      within(section).getByRole("heading", {
        level: 3,
        name: CONTENT.audience.customers.title,
      }),
    ).toBeInTheDocument();

    expect(
      within(section).getByText(CONTENT.audience.technicians.tag),
    ).toBeInTheDocument();

    expect(
      within(section).getByRole("heading", {
        level: 3,
        name: CONTENT.audience.technicians.title,
      }),
    ).toBeInTheDocument();

    for (const benefit of CONTENT.audience.customers.benefits) {
      expect(within(section).getByText(benefit)).toBeInTheDocument();
    }

    for (const benefit of CONTENT.audience.technicians.benefits) {
      expect(within(section).getByText(benefit)).toBeInTheDocument();
    }

    expect(
      within(section).getByRole("link", {
        name: CONTENT.audience.customers.cta,
      }),
    ).toBeInTheDocument();

    expect(
      within(section).getByRole("link", {
        name: CONTENT.audience.technicians.cta,
      }),
    ).toBeInTheDocument();
  });

  it("mengarahkan semua tombol pendaftaran di konten ke form Google", () => {
    render(<LandingPage />);

    const main = document.getElementById("konten");
    const ctas = within(main).getAllByRole("link", {
      name: "Daftar Sekarang",
    });

    expect(ctas).toHaveLength(4);

    const registrationLinks = [
      ...ctas,
      within(main).getByRole("link", {
        name: "Saya teknisi, ingin bergabung",
      }),
      ...within(main).getAllByRole("link", {
        name: "Gabung sebagai Teknisi",
      }),
    ];

    for (const link of registrationLinks) {
      expect(link.getAttribute("href")).toContain("docs.google.com/forms/");
      expect(link.getAttribute("href")).not.toContain("GANTI_INI");
    }
  });

  it("mengarahkan tautan teknisi ke CTA_TEKNISI_URL dengan peran teknisi", () => {
    render(<LandingPage />);
    const links = [
      screen.getByRole("link", { name: "Saya teknisi, ingin bergabung" }),
      ...screen.getAllByRole("link", { name: "Gabung sebagai Teknisi" }),
    ];

    const expectedBase = new URL(
      CONFIG.CTA_TEKNISI_URL,
      window.location.origin,
    );

    for (const link of links) {
      const url = new URL(link.href);

      expect(url.origin + url.pathname).toBe(
        expectedBase.origin + expectedBase.pathname,
      );

      expect(
        url.searchParams.get("peran") ||
          url.searchParams.get(CONFIG.FORM_ENTRY_PERAN),
      ).toBe(CONFIG.PERAN_TEKNISI);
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

      const cta = within(document.getElementById("konten")).getAllByRole(
        "link",
        {
          name: "Daftar Sekarang",
        },
      )[0];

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

      expect(
        techUrl.searchParams.get("peran") ||
          techUrl.searchParams.get(CONFIG.FORM_ENTRY_PERAN),
      ).toBe(CONFIG.PERAN_TEKNISI);
    } finally {
      window.history.replaceState({}, "", "/");
    }
  });

  it("menyediakan navigasi ke anchor yang ada, footer, dan skip link", () => {
    render(<LandingPage />);

    const nav = screen.getByRole("navigation", {
      name: "Menu utama",
    });

    const navLinks = within(nav).getAllByRole("link");

    expect(navLinks.map((link) => link.textContent)).toEqual([
      "Layanan",
      "Cara Kerja",
      "Pilih Peran",
      "FAQ",
    ]);

    expect(navLinks.map((link) => link.getAttribute("href"))).toEqual([
      "#layanan",
      "#cara-kerja",
      "#untuk-teknisi",
      "#faq",
    ]);

    for (const link of navLinks) {
      const id = link.getAttribute("href").slice(1);

      expect(document.getElementById(id)).toBeInTheDocument();
    }

    const skip = screen.getByRole("link", {
      name: "Lewati ke konten utama",
    });

    expect(skip).toHaveAttribute("href", "#konten");
    expect(document.getElementById("konten").tagName).toBe("MAIN");

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText("HandyMany", { selector: "p" })).toBeInTheDocument();
    expect(within(footer).getByText(CONTENT.footer.tagline)).toBeInTheDocument();
    expect(within(footer).getByText(CONTENT.footer.copyright)).toBeInTheDocument();
    expect(within(footer).queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("memiliki satu h1, urutan judul tanpa lompatan, dan struktur landmark", () => {
    render(<LandingPage />);

    const headings = Array.from(
      document.querySelectorAll("h1, h2, h3, h4, h5, h6"),
    );

    expect(
      headings.filter((h) => h.tagName === "H1"),
    ).toHaveLength(1);

    expect(headings.map((h) => h.textContent)).toEqual([
      "Perbaikan rumah di Batam, lebih mudah.",
      CONTENT.services.title,
      ...CONTENT.services.items.map((item) => item.title),
      "Cara kerjanya",
      "Pilih teknisi",
      "Atur kunjungan",
      "Bayar setelah selesai",
      "Lihat aplikasinya",
      "Untuk siapa HandyMany",
      CONTENT.audience.customers.title,
      CONTENT.audience.technicians.title,
      "Alur kerja untuk teknisi",
      "Daftar sebagai teknisi",
      "Pilih keahlian",
      "Verifikasi akun",
      "Terima pesanan",
      "Datang dan kerjakan",
      "Selesai dan terima bayaran",
      "Pertanyaan umum",
      CONTENT.faq.help.title,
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

      if (image.getAttribute("aria-hidden") === "true") {
        expect(image.getAttribute("alt")).toBe("");
      } else {
        expect(image).toHaveAccessibleName();
      }
    }

    const hero = screen.getByRole("region", {
      name: "Perbaikan rumah di Batam, lebih mudah.",
    });

    expect(
      within(hero).getByRole("img", {
        name: "Tampilan beranda aplikasi HandyMany untuk pengguna jasa",
      }),
    ).toBeInTheDocument();

    expect(
      within(hero).getByRole("img", {
        name: "Tampilan dashboard aplikasi HandyMany untuk teknisi",
      }),
    ).toBeInTheDocument();

    const svgs = Array.from(document.querySelectorAll("svg"));
    expect(svgs.length).toBeGreaterThan(0);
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

  it("menampilkan dua gambar aplikasi pada bagian hero", () => {
    render(<LandingPage />);

    const hero = screen.getByRole("region", {
      name: "Perbaikan rumah di Batam, lebih mudah.",
    });

    const userImage = within(hero).getByRole("img", {
      name: "Tampilan beranda aplikasi HandyMany untuk pengguna jasa",
    });

    const technicianImage = within(hero).getByRole("img", {
      name: "Tampilan dashboard aplikasi HandyMany untuk teknisi",
    });

    expect(userImage).toBeInTheDocument();
    expect(technicianImage).toBeInTheDocument();
  });
});