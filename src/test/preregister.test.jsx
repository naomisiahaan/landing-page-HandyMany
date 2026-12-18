
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import PreRegisterPage from "../pages/PreRegisterPage.jsx";
import { CONFIG } from "../config.js";

describe("PreRegisterPage", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/pre-register.html");

    Element.prototype.scrollIntoView = vi.fn();

    CONFIG.GOOGLE_FORM_URL = "";
    CONFIG.FORM_ENTRY_PERAN = null;

    vi.spyOn(window, "open").mockImplementation(() => null);
  });

  it("memakai brand navbar yang sama dengan landing page", () => {
    render(<PreRegisterPage />);

    const brand = screen.getByRole("link", {
      name: "HandyMany",
    });

    expect(brand).toHaveAttribute("href", "index.html");
    expect(brand.textContent).toBe("HandyMany");

    expect(brand.querySelector("img").getAttribute("src")).toMatch(
      /logo.*fix.*svg\.png/i,
    );

    expect(screen.queryByText("H", { exact: true })).toBeNull();
  });

  it("mengarahkan CTA navbar ke bagian pilih peran", () => {
    render(<PreRegisterPage />);

    const header = screen.getByRole("banner");
    const ctas = header.querySelectorAll('a[href="#pilih-peran"]');

    expect(ctas).toHaveLength(2);

    for (const cta of ctas) {
      expect(cta).toHaveAttribute("href", "#pilih-peran");
    }

    fireEvent.click(ctas[0]);

    expect(window.location.hash).toBe("#pilih-peran");
  });

  it("membuka form pengguna dari tombol kampanye", () => {
    render(<PreRegisterPage />);

    const campaign = screen.getByRole("region", {
      name: "Kampanye early access",
    });

    expect(screen.getByText("Pilih jenis akun dulu")).toBeInTheDocument();

    fireEvent.click(
      within(campaign).getByRole("button", {
        name: "Daftar sebagai Pengguna",
      }),
    );

    expect(
      screen.getByRole("radio", { name: "Pengguna" }),
    ).toBeChecked();

    expect(
      screen.getByRole("button", {
        name: "Kirim Minat Pengguna",
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("status")).toHaveTextContent(
      "Formulir Pengguna siap diisi.",
    );

    expect(
      screen.queryByLabelText("Keahlian utama"),
    ).not.toBeInTheDocument();
  });

  it("membuka form teknisi dari tombol kampanye", () => {
    render(<PreRegisterPage />);

    const campaign = screen.getByRole("region", {
      name: "Kampanye early access",
    });

    fireEvent.click(
      within(campaign).getByRole("button", {
        name: "Daftar sebagai Teknisi/Penyedia Jasa",
      }),
    );

    expect(
      screen.getByRole("radio", {
        name: "Teknisi/Penyedia Jasa",
      }),
    ).toBeChecked();

    expect(
      screen.getByRole("button", {
        name: "Kirim Minat Teknisi/Penyedia Jasa",
      }),
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Keahlian utama")).toBeInTheDocument();
    expect(screen.getByLabelText("Area layanan")).toBeInTheDocument();
  });

  it("membuka form sesuai kartu jenis akun", () => {
    render(<PreRegisterPage />);

    const roles = screen.getByRole("region", {
      name: "Gabung Sesuai Kebutuhanmu",
    });

    fireEvent.click(
      within(roles).getByRole("button", {
        name: "Gabung sebagai Pengguna",
      }),
    );

    expect(
      screen.getByRole("button", {
        name: "Kirim Minat Pengguna",
      }),
    ).toBeInTheDocument();

    fireEvent.click(
      within(roles).getByRole("button", {
        name: "Gabung sebagai Teknisi/Penyedia Jasa",
      }),
    );

    expect(
      screen.getByRole("button", {
        name: "Kirim Minat Teknisi/Penyedia Jasa",
      }),
    ).toBeInTheDocument();
  });

  it("kembali ke pilihan jenis akun dari kedua formulir", () => {
    render(<PreRegisterPage />);

    const campaign = screen.getByRole("region", {
      name: "Kampanye early access",
    });

    const back = () =>
      screen.getByRole("button", {
        name: /Kembali ke pilihan jenis akun/,
      });

    fireEvent.click(
      within(campaign).getByRole("button", {
        name: "Daftar sebagai Pengguna",
      }),
    );

    fireEvent.click(back());

    expect(screen.getByText("Pilih jenis akun dulu")).toBeInTheDocument();

    fireEvent.click(
      within(campaign).getByRole("button", {
        name: "Daftar sebagai Teknisi/Penyedia Jasa",
      }),
    );

    fireEvent.click(back());

    expect(screen.getByText("Pilih jenis akun dulu")).toBeInTheDocument();
  });

  it("memvalidasi form pengguna bila data wajib belum diisi", () => {
    render(<PreRegisterPage />);

    const campaign = screen.getByRole("region", {
      name: "Kampanye early access",
    });

    fireEvent.click(
      within(campaign).getByRole("button", {
        name: "Daftar sebagai Pengguna",
      }),
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Kirim Minat Pengguna",
      }),
    );

    expect(screen.getByText("Nama wajib diisi.")).toBeInTheDocument();
    expect(screen.getByText("Email wajib diisi.")).toBeInTheDocument();
    expect(
      screen.getByText("Nomor WhatsApp wajib diisi."),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Nama lengkap"), {
      target: { value: "Nama Uji" },
    });

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "nama@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Nomor WhatsApp"), {
      target: { value: "081234567890" },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Kirim Minat Pengguna",
      }),
    );

    expect(
      screen.getByText(
        "Formulir pendaftaran belum tersedia. URL Google Forms belum diisi.",
      ),
    ).toBeInTheDocument();

    expect(window.open).not.toHaveBeenCalled();

    expect(
      screen.queryByLabelText("Ringkasan pendaftaran"),
    ).not.toBeInTheDocument();

    for (const link of document.querySelectorAll("a[href]")) {
      expect(link.getAttribute("href")).not.toContain("GANTI_INI");
      expect(link.getAttribute("href")).not.toContain("forms.gle");
    }

    expect(document.querySelectorAll("a:not([href])")).toHaveLength(0);
  });

  it("membuka Google Forms dengan peran Pengguna Jasa yang ter-encode", () => {
    CONFIG.GOOGLE_FORM_URL =
      "https://docs.google.com/forms/d/e/1FAIpQLSf2VKQBnXsM-mWEwgbQX79T1T_BN2M1I5Fa7ZP8dz-UsNHelg/viewform";

    CONFIG.FORM_ENTRY_PERAN = "entry.664295309";
    CONFIG.PERAN_PELANGGAN = "Pengguna Jasa";

    render(<PreRegisterPage />);

    const campaign = screen.getByRole("region", {
      name: "Kampanye early access",
    });

    fireEvent.click(
      within(campaign).getByRole("button", {
        name: "Daftar sebagai Pengguna",
      }),
    );

    fireEvent.change(screen.getByLabelText("Nama lengkap"), {
      target: { value: "Nama Uji" },
    });

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "nama@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Nomor WhatsApp"), {
      target: { value: "081234567890" },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Kirim Minat Pengguna",
      }),
    );

    const opened = window.open.mock.calls[0][0];
    const url = new URL(opened);

    expect(url.origin + url.pathname).toBe(CONFIG.GOOGLE_FORM_URL);

    expect(url.searchParams.get("entry.664295309")).toBe(
      "Pengguna Jasa",
    );

    expect(opened).toContain("entry.664295309=Pengguna+Jasa");

    expect(url.searchParams.has("nama")).toBe(false);
    expect(url.searchParams.has("email")).toBe(false);
    expect(url.searchParams.has("whatsapp")).toBe(false);
  });

  it("membuka Google Forms dengan peran Teknisi/Penyedia Jasa yang ter-encode", () => {
    CONFIG.GOOGLE_FORM_URL =
      "https://docs.google.com/forms/d/e/1FAIpQLSf2VKQBnXsM-mWEwgbQX79T1T_BN2M1I5Fa7ZP8dz-UsNHelg/viewform";

    CONFIG.FORM_ENTRY_PERAN = "entry.664295309";
    CONFIG.PERAN_TEKNISI = "Teknisi/Penyedia Jasa";

    render(<PreRegisterPage />);

    const campaign = screen.getByRole("region", {
      name: "Kampanye early access",
    });

    fireEvent.click(
      within(campaign).getByRole("button", {
        name: "Daftar sebagai Teknisi/Penyedia Jasa",
      }),
    );

    fireEvent.change(screen.getByLabelText("Nama lengkap"), {
      target: { value: "Nama Uji" },
    });

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "nama@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Nomor WhatsApp"), {
      target: { value: "081234567890" },
    });

    fireEvent.change(screen.getByLabelText("Keahlian utama"), {
      target: { value: "Listrik" },
    });

    fireEvent.change(screen.getByLabelText("Area layanan"), {
      target: { value: "Batam Kota" },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Kirim Minat Teknisi/Penyedia Jasa",
      }),
    );

    const opened = window.open.mock.calls[0][0];
    const url = new URL(opened);

    expect(url.searchParams.get("entry.664295309")).toBe(
      "Teknisi/Penyedia Jasa",
    );

    expect(opened).toContain(
      "entry.664295309=Teknisi%2FPenyedia+Jasa",
    );

    expect(screen.queryByText(/berhasil/i)).not.toBeInTheDocument();
  });

  it("membuka form teknisi otomatis dari parameter URL", () => {
    window.history.replaceState(
      {},
      "",
      "/pre-register.html?peran=Teknisi%2FPenyedia%20Jasa",
    );

    render(<PreRegisterPage />);

    expect(
      screen.getByRole("radio", {
        name: "Teknisi/Penyedia Jasa",
      }),
    ).toBeChecked();

    expect(screen.getByLabelText("Keahlian utama")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Kirim Minat Teknisi/Penyedia Jasa",
      }),
    ).toBeInTheDocument();
  });

  it("menghitung FAQ dan memastikan tautan navigasi memiliki target", () => {
    render(<PreRegisterPage />);

    const faq = screen.getByRole("region", {
      name: "Pertanyaan yang Sering Diajukan",
    });

    const triggers = within(faq).getAllByRole("button");

    expect(triggers).toHaveLength(5);

    fireEvent.click(triggers[1]);

    expect(triggers[1]).toHaveAttribute("aria-expanded", "true");
    expect(triggers[0]).toHaveAttribute("aria-expanded", "false");

    const nav = screen.getByRole("navigation", {
      name: "Navigasi pre-registration",
    });

    for (const link of within(nav).getAllByRole("link")) {
      const href = link.getAttribute("href");

      expect(href).toMatch(/^#[a-z-]+$/);
      expect(document.getElementById(href.slice(1))).toBeInTheDocument();
    }

    const menu = document.querySelector(
      'button[aria-controls="pre-nav"]',
    );

    expect(menu).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menu);

    expect(menu).toHaveAttribute("aria-expanded", "true");
    expect(menu).toHaveAttribute("aria-label", "Tutup menu");
  });
});