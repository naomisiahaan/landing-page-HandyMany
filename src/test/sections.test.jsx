
import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import LandingPage from "../pages/LandingPage.jsx";
import SiteFooter from "../components/SiteFooter/SiteFooter.jsx";

import { CONTENT, SCREENSHOTS } from "../content.js";
import { CONFIG } from "../config.js";

const originalWhatsapp = CONFIG.KONTAK_WHATSAPP;
const originalEmail = CONFIG.KONTAK_EMAIL;

afterEach(() => {
  CONFIG.KONTAK_WHATSAPP = originalWhatsapp;
  CONFIG.KONTAK_EMAIL = originalEmail;
  vi.restoreAllMocks();
});

describe("ScreenshotsSection", () => {
  it("menampilkan tiga gambar galeri dengan label dan alt", () => {
    render(<LandingPage />);

    const section = document.getElementById("tampilan");

    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Lihat aplikasinya",
      }),
    ).toBeInTheDocument();

    expect(
      within(section).getByText(
        "Beberapa tampilan dari versi uji coba.",
      ),
    ).toBeInTheDocument();

    const images = within(section).getAllByRole("img");

    expect(images).toHaveLength(3);

    images.forEach((image) => {
      expect(image.tagName).toBe("IMG");
      expect(image.getAttribute("alt")).toMatch(
        /di aplikasi HandyMany$/,
      );
      expect(image).toHaveAttribute("width");
      expect(image).toHaveAttribute("height");
    });

    expect(
      SCREENSHOTS.gallery.map((item) => item.label),
    ).toEqual([
      "Cari teknisi",
      "Lihat profil",
      "Atur kunjungan",
    ]);

    for (const item of SCREENSHOTS.gallery) {
      expect(
        within(section).getByText(item.label),
      ).toBeInTheDocument();

      expect(
        within(section).getByRole("img", {
          name: item.alt,
        }),
      ).toBeInTheDocument();
    }

    expect(
      within(section).getByRole("list"),
    ).toBeInTheDocument();
  });

  it("menggeser carousel lewat tombol dengan Enter, Spasi, Home, End, dan panah", async () => {
    const originalMatchMedia = window.matchMedia;

    window.matchMedia = (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent() {
        return false;
      },
    });

    try {
      const user = userEvent.setup();

      render(<LandingPage />);

      const section = document.getElementById("tampilan");

      const status = () =>
        within(section).getByText(
          /Tampilan\s*\d+\s*dari\s*3/,
        );

      const prev = within(section).getByRole("button", {
        name: "Tampilan sebelumnya",
      });

      const next = within(section).getByRole("button", {
        name: "Tampilan berikutnya",
      });

      const track = within(section).getByRole("list", {
        name: "Tampilan aplikasi HandyMany",
      });

      expect(status()).toHaveTextContent("Tampilan 1 dari 3");

      expect(prev).toBeDisabled();
      expect(next).toBeEnabled();

      expect(prev).toHaveAttribute(
        "aria-controls",
        "galeri-tampilan",
      );

      expect(next).toHaveAttribute(
        "aria-controls",
        "galeri-tampilan",
      );

      expect(track).toHaveAttribute(
        "id",
        "galeri-tampilan",
      );

      // Enter: maju ke tampilan kedua
      next.focus();
      await user.keyboard("{Enter}");

      expect(status()).toHaveTextContent("Tampilan 2 dari 3");
      expect(prev).toBeEnabled();

      // Enter: maju ke tampilan ketiga
      next.focus();
      await user.keyboard("{Enter}");

      expect(status()).toHaveTextContent("Tampilan 3 dari 3");
      expect(next).toBeDisabled();

      // Spasi: mundur ke tampilan kedua
      prev.focus();
      await user.keyboard(" ");

      expect(status()).toHaveTextContent("Tampilan 2 dari 3");

      // Home: kembali ke tampilan pertama
      prev.focus();
      await user.keyboard("{Home}");

      expect(status()).toHaveTextContent("Tampilan 1 dari 3");
      expect(prev).toBeDisabled();

      // End: menuju tampilan terakhir
      next.focus();
      await user.keyboard("{End}");

      expect(status()).toHaveTextContent("Tampilan 3 dari 3");
      expect(next).toBeDisabled();

      // ArrowLeft: mundur satu tampilan
      prev.focus();
      await user.keyboard("{ArrowLeft}");

      expect(status()).toHaveTextContent("Tampilan 2 dari 3");

      // ArrowRight: maju satu tampilan
      next.focus();
      await user.keyboard("{ArrowRight}");

      expect(status()).toHaveTextContent("Tampilan 3 dari 3");

      // Home: kembali ke awal
      prev.focus();
      await user.keyboard("{Home}");

      expect(status()).toHaveTextContent("Tampilan 1 dari 3");
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});

describe("FaqSection", () => {
  it("merender enam pertanyaan tertutup dengan urutan dan teks persis", () => {
    render(<LandingPage />);

    const section = document.getElementById("faq");

    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Pertanyaan umum",
      }),
    ).toBeInTheDocument();

    const details = Array.from(
      section.querySelectorAll("details"),
    );

    expect(details).toHaveLength(6);

    expect(
      details.map((item) => item.open),
    ).toEqual([
      false,
      false,
      false,
      false,
      false,
      false,
    ]);

    const expectedQuestions = [
      ...CONTENT.faq.items.map((item) => item.question),
      CONTENT.faq.data.question,
    ];

    details.forEach((detail, index) => {
      expect(
        detail.querySelector("summary"),
      ).toHaveTextContent(expectedQuestions[index]);
    });
  });

  it("membuka dan menutup dengan klik serta keyboard Enter dan Spasi", async () => {
    const user = userEvent.setup();

    render(<LandingPage />);

    const details = document.querySelector(
      "#faq details",
    );

    const summary = details.querySelector("summary");

    fireEvent.click(summary);

    expect(details.open).toBe(true);

    expect(
      within(details).getByText(
        CONTENT.faq.items[0].answer,
      ),
    ).toBeInTheDocument();

    fireEvent.click(summary);

    expect(details.open).toBe(false);

    summary.focus();

    await user.keyboard("{Enter}");

    expect(details.open).toBe(true);

    await user.keyboard("{Enter}");

    expect(details.open).toBe(false);

    await user.keyboard(" ");

    expect(details.open).toBe(true);

    await user.keyboard(" ");

    expect(details.open).toBe(false);
  });

  it("menampilkan jawaban data dengan tautan ke kebijakan privasi", () => {
    render(<LandingPage />);

    const details = document.querySelectorAll(
      "#faq details",
    )[5];

    const summary = details.querySelector("summary");

    fireEvent.click(summary);

    expect(details.open).toBe(true);

    const { data } = CONTENT.faq;

    expect(details).toHaveTextContent(data.answerBefore);
    expect(details).toHaveTextContent(data.answerAfter);

    const link = within(details).getByRole("link", {
      name: data.linkLabel,
    });

    expect(link).toHaveAttribute(
      "href",
      data.linkHref,
    );
  });
});

describe("SiteFooter", () => {
  it("menyembunyikan blok kontak saat konfigurasi kosong atau hanya spasi", () => {
    CONFIG.KONTAK_WHATSAPP = null;
    CONFIG.KONTAK_EMAIL = null;

    const { rerender } = render(<SiteFooter />);

    expect(
      screen.queryByText(CONTENT.footer.contactLabel),
    ).not.toBeInTheDocument();

    CONFIG.KONTAK_WHATSAPP = "   ";
    CONFIG.KONTAK_EMAIL = "";

    rerender(<SiteFooter />);

    expect(
      screen.queryByText(CONTENT.footer.contactLabel),
    ).not.toBeInTheDocument();
  });

  it("menampilkan tautan WhatsApp dan email hanya bila diisi", () => {
    CONFIG.KONTAK_WHATSAPP = "+62 812-3456-7890";
    CONFIG.KONTAK_EMAIL = "halo@handymany.id";

    render(<SiteFooter />);

    expect(
      screen.getByText(CONTENT.footer.contactLabel),
    ).toBeInTheDocument();

    const wa = screen.getByRole("link", {
      name: "WhatsApp: +62 812-3456-7890",
    });

    expect(wa).toHaveAttribute(
      "href",
      "https://wa.me/6281234567890",
    );

    const email = screen.getByRole("link", {
      name: "halo@handymany.id",
    });

    expect(email).toHaveAttribute(
      "href",
      "mailto:halo@handymany.id",
    );
  });

  it("menampilkan hak cipta dengan tahun berjalan dan tautan privasi", () => {
    render(<SiteFooter />);

    expect(
      screen.getByText(
        `© ${new Date().getFullYear()} HandyMany`,
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: CONTENT.footer.privacyLinkLabel,
      }),
    ).toHaveAttribute(
      "href",
      CONTENT.footer.privacyLinkHref,
    );
  });

  it("mengarahkan tautan anchor footer ke index.html pada halaman lain", () => {
    render(<SiteFooter crossPage />);

    const nav = screen.getByRole("navigation", {
      name: "Tautan kaki",
    });

    for (const link of within(nav).getAllByRole("link")) {
      expect(link.getAttribute("href")).toMatch(
        /^index\.html#/,
      );
    }

    expect(
      screen.getByRole("link", {
        name: CONTENT.footer.privacyLinkLabel,
      }),
    ).toHaveAttribute(
      "href",
      CONTENT.footer.privacyLinkHref,
    );
  });
});