import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SiteHeader from "../components/SiteHeader/SiteHeader.jsx";
import styles from "../components/SiteHeader/SiteHeader.module.css";
import { CONTENT } from "../content.js";
import { getHeaderOffset } from "../lib/useActiveSection.js";

class CapturingObserver {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.targets = [];
    observers.push(this);
  }

  observe(target) {
    this.targets.push(target);
  }

  unobserve() {}

  disconnect() {}
}

let observers = [];

function renderHeader() {
  render(
    <>
      <SiteHeader />
      <main id="konten">
        <section id="layanan" aria-labelledby="layanan-title">
          <h2 id="layanan-title">Layanan</h2>
        </section>
        <section id="cara-kerja" aria-labelledby="cara-kerja-title">
          <h2 id="cara-kerja-title">Cara Kerja</h2>
        </section>
        <section id="untuk-teknisi" aria-labelledby="untuk-teknisi-title">
          <h2 id="untuk-teknisi-title">Untuk Teknisi</h2>
        </section>
        <section id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">FAQ</h2>
        </section>
      </main>
    </>,
  );

  return {
    header: screen.getByRole("banner"),
    observer: observers.find((item) => item.targets.length === 4),
  };
}

beforeEach(() => {
  observers = [];
  vi.stubGlobal("IntersectionObserver", CapturingObserver);
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    value: 0,
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("SiteHeader", () => {
  it("merender wordmark, nav Menu utama, skip link pertama, dan CTA", async () => {
    const { header } = renderHeader();
    const user = userEvent.setup();

    const brand = within(header).getByRole("link", { name: CONTENT.brand });
    expect(brand).toHaveAttribute("href", "#top");
    expect(brand.querySelector("img")?.getAttribute("src")).toMatch(
      /logo.*fix.*svg/i,
    );

    const nav = within(header).getByRole("navigation", {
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

    const cta = within(header).getByRole("link", {
      name: CONTENT.ctaDaftar,
    });
    expect(cta).toHaveAttribute("href", "#untuk-teknisi");

    const skip = screen.getByRole("link", {
      name: "Lewati ke konten utama",
    });
    expect(skip).toHaveAttribute("href", "#konten");

    await user.tab();
    expect(skip).toHaveFocus();
  });

  it("memakai rootMargin observer sesuai tinggi kapsul, top, dan jarak 16px", () => {
    const { observer } = renderHeader();

    expect(observer).toBeTruthy();
    expect(observer.options.rootMargin).toBe(
      `-${getHeaderOffset()}px 0px -35% 0px`,
    );
    expect(observer.targets.map((target) => target.id)).toEqual([
      "layanan",
      "cara-kerja",
      "untuk-teknisi",
      "faq",
    ]);
    expect(observer.options.threshold).toEqual([0, 0.2, 0.4, 0.6, 0.8, 1]);
  });

  it("menandai tautan aktif dengan aria-current dan tanpa menggeser lebar", () => {
    const { header, observer } = renderHeader();
    const nav = within(header).getByRole("navigation", {
      name: "Menu utama",
    });
    const [layanan, caraKerja, untukTeknisi] =
      within(nav).getAllByRole("link");
    const section = document.getElementById("cara-kerja");

    act(() => {
      observer.callback([
        {
          target: section,
          isIntersecting: true,
          intersectionRatio: 0.8,
        },
      ]);
    });

    expect(caraKerja).toHaveAttribute("aria-current", "location");
    expect(caraKerja).toHaveClass(styles.navLinkActive);
    expect(layanan).not.toHaveAttribute("aria-current");
    expect(untukTeknisi).not.toHaveAttribute("aria-current");
    expect(caraKerja.querySelector("[data-text]")).toHaveAttribute(
      "data-text",
      "Cara Kerja",
    );
  });

  it("memadat setelah scroll lebih dari 8px dan kembali saat di atas", () => {
    const { header } = renderHeader();

    expect(header).not.toHaveClass(styles.scrolled);
    expect(header).toHaveClass(styles.header);

    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 9,
    });
    fireEvent.scroll(window);
    expect(header).toHaveClass(styles.scrolled);

    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 8,
    });
    fireEvent.scroll(window);
    expect(header).not.toHaveClass(styles.scrolled);
  });

  it("memindahkan fokus ke heading section saat tautan nav diklik", () => {
    const { header } = renderHeader();
    const nav = within(header).getByRole("navigation", {
      name: "Menu utama",
    });
    const layanan = within(nav).getByRole("link", { name: "Layanan" });

    layanan.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(layanan);

    const heading = document.querySelector("#layanan h2");
    expect(heading).toHaveAttribute("tabindex", "-1");
    expect(heading).toHaveAttribute("data-scroll-focus");
    expect(heading).toHaveFocus();
  });
});
