
import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import LandingPage from "../pages/LandingPage.jsx";
import SiteFooter from "../components/SiteFooter/SiteFooter.jsx";

import { CONTENT, SCREENSHOTS } from "../content.js";
import { CONFIG } from "../config.js";
import { FAQ_ICONS } from "../components/Icons.jsx";

const originalWhatsapp = CONFIG.KONTAK_WHATSAPP;
const originalEmail = CONFIG.KONTAK_EMAIL;

function clickWithoutNavigation(element) {
  const prevent = (event) => event.preventDefault();
  document.addEventListener("click", prevent);
  try {
    fireEvent.click(element);
  } finally {
    document.removeEventListener("click", prevent);
  }
}

afterEach(() => {
  CONFIG.KONTAK_WHATSAPP = originalWhatsapp;
  CONFIG.KONTAK_EMAIL = originalEmail;
  CONFIG.ANALYTICS = "none";
  delete window.plausible;
  window.history.replaceState({}, "", "/");
  vi.unstubAllGlobals();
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
  const faqItems = () => [
    ...CONTENT.faq.items,
    ...(CONTENT.faq.data ? [CONTENT.faq.data] : []),
    ...(CONTENT.faq.afterData ?? []),
  ];

  it("menjaga urutan DOM pengantar, akordeon, lalu kartu bantuan", () => {
    CONFIG.KONTAK_WHATSAPP = null;
    CONFIG.KONTAK_EMAIL = null;
    render(<LandingPage />);

    const section = document.getElementById("faq");
    const subtitle = within(section).getByText(CONTENT.faq.subtitle);
    const firstButton = within(section).getAllByRole("button")[0];
    within(section).getByRole("heading", {
      level: 3,
      name: CONTENT.faq.help.title,
    });

    expect(section).toHaveAttribute("aria-labelledby", "faq-title");
    expect(
      subtitle.compareDocumentPosition(firstButton) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("membuka pertanyaan pertama dan menutup sisanya dengan tombol ber-aria", () => {
    render(<LandingPage />);

    const section = document.getElementById("faq");
    const items = faqItems();

    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: CONTENT.faq.title,
      }),
    ).toHaveAttribute("id", "faq-title");
    expect(within(section).getByText(CONTENT.faq.badge)).toBeInTheDocument();
    expect(
      within(section).getByText(CONTENT.faq.help.title),
    ).toBeInTheDocument();

    const buttons = within(section).getAllByRole("button");
    expect(buttons).toHaveLength(7);

    buttons.forEach((button, index) => {
      expect(button.closest("h3")).toBeInTheDocument();
      expect(button).toHaveAttribute("id", `faq-${index}-btn`);
      expect(button).toHaveAttribute("aria-controls", `faq-${index}-panel`);
      expect(button).toHaveTextContent(items[index].question);

      const open = index === 0;
      const panel = document.getElementById(
        button.getAttribute("aria-controls"),
      );

      expect(button).toHaveAttribute(
        "aria-expanded",
        open ? "true" : "false",
      );
      expect(panel).toBeInTheDocument();
      expect(panel).toHaveAttribute("role", "region");
      expect(panel).toHaveAttribute("aria-labelledby", `faq-${index}-btn`);

      if (open) {
        expect(panel).not.toHaveAttribute("inert");
        expect(panel).not.toHaveAttribute("aria-hidden");
      } else {
        expect(panel).toHaveAttribute("inert");
        expect(panel).toHaveAttribute("aria-hidden", "true");
      }
    });

    expect(within(section).getByText(items[0].answer)).toBeInTheDocument();

    expect(FAQ_ICONS).toHaveLength(7);
    const svgs = Array.from(section.querySelectorAll("svg"));
    expect(svgs).toHaveLength(8);
    for (const svg of svgs) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg).toHaveAttribute("focusable", "false");
    }
  });

  it("membuka dan menutup dengan klik serta keyboard Enter dan Spasi", async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const section = document.getElementById("faq");
    const buttons = within(section).getAllByRole("button");
    const first = buttons[0];
    const second = buttons[1];
    const firstPanel = document.getElementById("faq-0-panel");
    const secondPanel = document.getElementById("faq-1-panel");

    expect(first).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(first.closest("[data-open]")).toHaveAttribute("data-open", "false");
    expect(firstPanel).toHaveAttribute("inert");
    expect(firstPanel).toHaveAttribute("aria-hidden", "true");

    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(first.closest("[data-open]")).toHaveAttribute("data-open", "true");
    expect(firstPanel).not.toHaveAttribute("inert");

    second.focus();
    await user.keyboard("{Enter}");
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(secondPanel).not.toHaveAttribute("inert");

    await user.keyboard(" ");
    expect(second).toHaveAttribute("aria-expanded", "false");
    expect(secondPanel).toHaveAttribute("inert");
  });

  it("hanya membuka satu panel dan menutup panel sebelumnya", () => {
    render(<LandingPage />);

    const section = document.getElementById("faq");
    const buttons = within(section).getAllByRole("button");

    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(buttons[2]);

    expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
    expect(buttons[1]).toHaveAttribute("aria-expanded", "false");
    expect(buttons[2]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[0].closest("[data-open]")).toHaveAttribute(
      "data-open",
      "false",
    );
    expect(buttons[2].closest("[data-open]")).toHaveAttribute(
      "data-open",
      "true",
    );
    expect(document.getElementById("faq-0-panel")).toHaveAttribute("inert");
    expect(document.getElementById("faq-2-panel")).not.toHaveAttribute("inert");

    fireEvent.click(buttons[0]);

    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[2]).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("faq-0-panel")).not.toHaveAttribute("inert");
    expect(document.getElementById("faq-2-panel")).toHaveAttribute("inert");
  });

  it("aman untuk klik ganda cepat pada panel yang sama", () => {
    render(<LandingPage />);

    const section = document.getElementById("faq");
    const buttons = within(section).getAllByRole("button");
    const firstPanel = document.getElementById("faq-0-panel");

    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(firstPanel).not.toHaveAttribute("inert");

    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[0]);

    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(firstPanel).not.toHaveAttribute("inert");
    expect(buttons[0].closest("[data-open]")).toHaveAttribute(
      "data-open",
      "true",
    );
  });

  it("tetap bisa dibuka saat pengguna memilih reduced motion", () => {
    const originalMatchMedia = window.matchMedia;

    window.matchMedia = (query) => ({
      matches: query.includes("prefers-reduced-motion: reduce"),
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
      render(<LandingPage />);

      const section = document.getElementById("faq");
      const buttons = within(section).getAllByRole("button");

      fireEvent.click(buttons[1]);

      expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
      expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
      expect(document.getElementById("faq-1-panel")).not.toHaveAttribute(
        "inert",
      );
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it("menampilkan jawaban data persis dan mengatur fokus tautan", () => {
    render(<LandingPage />);

    const section = document.getElementById("faq");
    const data = CONTENT.faq.data;
    const button = within(section).getAllByRole("button")[5];
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const link = panel.querySelector("a");

    expect(button).toHaveTextContent(data.question);
    expect(link).toHaveTextContent(data.linkLabel);
    expect(link).toHaveAttribute("tabindex", "-1");
    expect(panel).toHaveAttribute("inert");

    fireEvent.click(button);

    expect(panel).not.toHaveAttribute("inert");
    expect(panel).toHaveTextContent(data.answerBefore);
    expect(panel).toHaveTextContent(data.answerAfter);
    expect(link).not.toHaveAttribute("tabindex");
    expect(link).toHaveAttribute("href", data.linkHref);
  });

  it("menampilkan CTA daftar cadangan saat kontak kosong", () => {
    CONFIG.KONTAK_WHATSAPP = null;
    CONFIG.KONTAK_EMAIL = "   ";
    window.history.replaceState({}, "", "/?utm_source=ig&email=rahasia");

    try {
      render(<LandingPage />);
      const section = document.getElementById("faq");

      expect(
        within(section).getByText(CONTENT.faq.help.fallbackText),
      ).toBeInTheDocument();
      expect(
        within(section).queryByText(CONTENT.faq.help.contactText),
      ).not.toBeInTheDocument();

      const link = within(section).getByRole("link", {
        name: CONTENT.faq.help.fallbackCta,
      });
      const url = new URL(link.href);

      expect(link.getAttribute("href")).toContain("docs.google.com/forms/");
      expect(url.searchParams.get("utm_source")).toBe("ig");
      expect(link.href).not.toContain("rahasia");
    } finally {
      window.history.replaceState({}, "", "/");
    }
  });

  it("mengutamakan WhatsApp lalu jatuh ke email bila tersedia", () => {
    CONFIG.KONTAK_WHATSAPP = "+62 812-3456-7890";
    CONFIG.KONTAK_EMAIL = "halo@handymany.id";

    const { unmount } = render(<LandingPage />);
    let section = document.getElementById("faq");

    expect(
      within(section).getByText(CONTENT.faq.help.contactText),
    ).toBeInTheDocument();
    expect(
      within(section).queryByText(CONTENT.faq.help.fallbackText),
    ).not.toBeInTheDocument();

    const wa = within(section).getByRole("link", {
      name: CONTENT.faq.help.whatsappCta,
    });
    expect(wa).toHaveAttribute("href", "https://wa.me/6281234567890");
    expect(
      within(section).queryByRole("link", {
        name: CONTENT.faq.help.emailCta,
      }),
    ).not.toBeInTheDocument();
    expect(
      within(section).queryByRole("link", {
        name: CONTENT.faq.help.fallbackCta,
      }),
    ).not.toBeInTheDocument();

    unmount();
    CONFIG.KONTAK_WHATSAPP = null;

    render(<LandingPage />);
    section = document.getElementById("faq");
    const email = within(section).getByRole("link", {
      name: CONTENT.faq.help.emailCta,
    });
    expect(email).toHaveAttribute("href", "mailto:halo@handymany.id");
  });

  it("mengirim event klik_kontak dan klik_daftar dengan lokasi faq", () => {
    CONFIG.ANALYTICS = "plausible";
    window.plausible = vi.fn();
    CONFIG.KONTAK_WHATSAPP = "+62 812-3456-7890";

    const { unmount } = render(<LandingPage />);
    const section = document.getElementById("faq");
    const wa = within(section).getByRole("link", {
      name: CONTENT.faq.help.whatsappCta,
    });

    clickWithoutNavigation(wa);
    expect(window.plausible).toHaveBeenLastCalledWith("klik_kontak", {
      props: { lokasi: "faq" },
    });

    unmount();
    CONFIG.KONTAK_WHATSAPP = null;

    render(<LandingPage />);
    const fallback = within(document.getElementById("faq")).getByRole("link", {
      name: CONTENT.faq.help.fallbackCta,
    });

    clickWithoutNavigation(fallback);
    expect(window.plausible).toHaveBeenLastCalledWith("klik_daftar", {
      props: { lokasi: "faq" },
    });
  });

  it("menampilkan seluruh FAQ saat IntersectionObserver tidak tersedia", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<LandingPage />);

    const section = document.getElementById("faq");
    const wrappers = section.querySelectorAll("[data-motion]");
    const list = section.querySelector("[data-stagger]");

    expect(wrappers.length).toBeGreaterThan(0);
    for (const wrapper of wrappers) {
      expect(wrapper).toHaveAttribute("data-motion", "off");
      expect(wrapper).toHaveAttribute("data-visible", "true");
    }

    expect(list).toBeInTheDocument();
    for (const item of section.querySelectorAll("[data-reveal-item]")) {
      expect(item).toBeInTheDocument();
    }
    expect(within(section).getAllByRole("button")).toHaveLength(7);
  });
});

describe("SiteFooter", () => {
  it("menampilkan footer sederhana tanpa blok kontak atau nav footer", () => {
    CONFIG.KONTAK_WHATSAPP = "+62 812-3456-7890";
    CONFIG.KONTAK_EMAIL = "halo@handymany.id";
    render(<SiteFooter />);

    expect(screen.getByText("HandyMany", { selector: "p" })).toBeInTheDocument();
    expect(screen.getByText(CONTENT.footer.tagline)).toBeInTheDocument();
    expect(screen.getByText(CONTENT.footer.copyright)).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Tautan kaki" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Kebijakan Privasi" })).not.toBeInTheDocument();
  });
});
