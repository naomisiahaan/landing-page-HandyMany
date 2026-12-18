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
      within(section).getByRole("heading", { level: 2, name: "Lihat aplikasinya" }),
    ).toBeInTheDocument();
    expect(
      within(section).getByText("Beberapa tampilan dari versi uji coba."),
    ).toBeInTheDocument();

    const images = within(section).getAllByRole("img");
    expect(images).toHaveLength(3);
    images.forEach((image) => {
      expect(image.tagName).toBe("IMG");
      expect(image.getAttribute("alt")).toMatch(/di aplikasi HandyMany$/);
      expect(image).toHaveAttribute("width");
      expect(image).toHaveAttribute("height");
    });

    expect(
      SCREENSHOTS.gallery.map((item) => item.label),
    ).toEqual(["Cari teknisi", "Lihat profil", "Atur kunjungan"]);
    for (const item of SCREENSHOTS.gallery) {
      expect(within(section).getByText(item.label)).toBeInTheDocument();
      expect(
        within(section).getByRole("img", { name: item.alt }),
      ).toBeInTheDocument();
    }
    expect(within(section).getByRole("list")).toBeInTheDocument();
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
      const status = () => within(section).getByText(/^\d \/ 3$/);
      const prev = within(section).getByRole("button", {
        name: "Tampilan sebelumnya",
      });
      const next = within(section).getByRole("button", {
        name: "Tampilan berikutnya",
      });
      const track = within(section).getByRole("list", {
        name: "Tampilan aplikasi HandyMany",
      });

      expect(status()).toHaveTextContent("1 / 3");
      expect(prev).toBeDisabled();
      expect(next).toBeEnabled();
      expect(prev).toHaveAttribute("aria-controls", "galeri-tampilan");
      expect(next).toHaveAttribute("aria-controls", "galeri-tampilan");
      expect(track).toHaveAttribute("id", "galeri-tampilan");

      next.focus();
      await user.keyboard("{Enter}");
      expect(status()).toHaveTextContent("2 / 3");
      expect(prev).toBeEnabled();

      next.focus();
      await user.keyboard("{Enter}");
      expect(status()).toHaveTextContent("3 / 3");
      expect(next).toBeDisabled();

      prev.focus();
      await user.keyboard(" ");
      expect(status()).toHaveTextContent("2 / 3");

      prev.focus();
      await user.keyboard("{Home}");
      expect(status()).toHaveTextContent("1 / 3");
      expect(prev).toBeDisabled();

      next.focus();
      await user.keyboard("{End}");
      expect(status()).toHaveTextContent("3 / 3");
      expect(next).toBeDisabled();

      prev.focus();
      await user.keyboard("{ArrowLeft}");
      expect(status()).toHaveTextContent("2 / 3");

      next.focus();
      await user.keyboard("{ArrowRight}");
      expect(status()).toHaveTextContent("3 / 3");

      prev.focus();
      await user.keyboard("{Home}");
      expect(status()).toHaveTextContent("1 / 3");
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});

describe("FaqSection", () => {
  const faqItems = () => [
    ...CONTENT.faq.items,
    CONTENT.faq.data,
    ...CONTENT.faq.afterData,
  ];

  it("merender tujuh pertanyaan tertutup sebagai tombol ber-aria", () => {
    render(<LandingPage />);
    const section = document.getElementById("faq");
    expect(
      within(section).getByRole("heading", { level: 2, name: "Pertanyaan umum" }),
    ).toBeInTheDocument();

    const buttons = within(section).getAllByRole("button");
    const expectedQuestions = faqItems().map((item) => item.question);
    expect(buttons).toHaveLength(7);

    buttons.forEach((button, index) => {
      expect(button.closest("h3")).toBeInTheDocument();
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).toHaveAttribute("id", `faq-${index}-btn`);
      expect(button).toHaveAttribute("aria-controls", `faq-${index}-panel`);
      expect(button).toHaveTextContent(expectedQuestions[index]);

      const panel = document.getElementById(button.getAttribute("aria-controls"));
      expect(panel).toBeInTheDocument();
      expect(panel).toHaveAttribute("role", "region");
      expect(panel).toHaveAttribute("aria-labelledby", `faq-${index}-btn`);
      expect(panel).toHaveAttribute("inert");
      expect(panel).toHaveAttribute("aria-hidden", "true");
    });
  });

  it("membuka dan menutup dengan klik serta keyboard Enter dan Spasi", async () => {
    const user = userEvent.setup();
    render(<LandingPage />);
    const section = document.getElementById("faq");
    const button = within(section).getAllByRole("button")[0];
    const panel = document.getElementById("faq-0-panel");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(panel).not.toHaveAttribute("inert");
    expect(panel).not.toHaveAttribute("aria-hidden");
    expect(within(panel).getByText(faqItems()[0].answer)).toBeInTheDocument();

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveAttribute("inert");

    button.focus();
    await user.keyboard("{Enter}");
    expect(button).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Enter}");
    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.keyboard(" ");
    expect(button).toHaveAttribute("aria-expanded", "true");
    await user.keyboard(" ");
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("mengizinkan beberapa panel terbuka sekaligus", () => {
    render(<LandingPage />);
    const buttons = within(document.getElementById("faq")).getAllByRole("button");

    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[2]);
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[1]).toHaveAttribute("aria-expanded", "false");
    expect(buttons[2]).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("faq-0-panel")).not.toHaveAttribute("inert");
    expect(document.getElementById("faq-2-panel")).not.toHaveAttribute("inert");

    fireEvent.click(buttons[0]);
    expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
    expect(buttons[2]).toHaveAttribute("aria-expanded", "true");
  });

  it("tidak membuat tautan panel tertutup dapat difokus dan menampilkan jawaban data persis", () => {
    render(<LandingPage />);
    const buttons = within(document.getElementById("faq")).getAllByRole("button");
    const data = CONTENT.faq.data;
    const button = buttons[5];
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const link = within(panel).getByRole("link", { hidden: true });
    expect(link).toHaveTextContent(data.linkLabel);

    expect(button).toHaveTextContent(data.question);
    expect(panel).toHaveAttribute("inert");
    expect(link).toHaveAttribute("tabindex", "-1");

    fireEvent.click(button);
    expect(panel).not.toHaveAttribute("inert");
    expect(panel).toHaveTextContent(data.answerBefore);
    expect(panel).toHaveTextContent(data.answerAfter);
    expect(link).not.toHaveAttribute("tabindex");
    expect(link).toHaveAttribute("href", data.linkHref);
  });
});

describe("SiteFooter", () => {
  it("menyembunyikan blok kontak saat konfigurasi kosong atau hanya spasi", () => {
    CONFIG.KONTAK_WHATSAPP = null;
    CONFIG.KONTAK_EMAIL = null;
    const { rerender } = render(<SiteFooter />);
    expect(screen.queryByText(CONTENT.footer.contactLabel)).not.toBeInTheDocument();

    CONFIG.KONTAK_WHATSAPP = "   ";
    CONFIG.KONTAK_EMAIL = "";
    rerender(<SiteFooter />);
    expect(screen.queryByText(CONTENT.footer.contactLabel)).not.toBeInTheDocument();
  });

  it("menampilkan tautan WhatsApp dan email hanya bila diisi", () => {
    CONFIG.KONTAK_WHATSAPP = "+62 812-3456-7890";
    CONFIG.KONTAK_EMAIL = "halo@handymany.id";
    render(<SiteFooter />);

    expect(screen.getByText(CONTENT.footer.contactLabel)).toBeInTheDocument();
    const wa = screen.getByRole("link", {
      name: "WhatsApp: +62 812-3456-7890",
    });
    expect(wa).toHaveAttribute("href", "https://wa.me/6281234567890");
    const email = screen.getByRole("link", { name: "halo@handymany.id" });
    expect(email).toHaveAttribute("href", "mailto:halo@handymany.id");
  });

  it("tidak menampilkan baris hak cipta dan tautan privasi di footer", () => {
    render(<SiteFooter />);
    expect(
      screen.queryByText(`© ${new Date().getFullYear()} HandyMany`),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: CONTENT.footer.privacyLinkLabel }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(CONTENT.footer.privacy)).not.toBeInTheDocument();
  });

  it("mengarahkan tautan anchor footer ke index.html pada halaman lain", () => {
    render(<SiteFooter crossPage />);
    const nav = screen.getByRole("navigation", { name: "Tautan kaki" });
    for (const link of within(nav).getAllByRole("link")) {
      expect(link.getAttribute("href")).toMatch(/^index\.html#/);
    }
  });
});
