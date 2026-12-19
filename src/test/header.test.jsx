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
  observe(target) { this.targets.push(target); }
  unobserve() {}
  disconnect() {}
}
let observers = [];

function renderHeader() {
  render(
    <>
      <SiteHeader />
      <main id="konten">
        <section id="layanan" aria-labelledby="layanan-title"><h2 id="layanan-title">Layanan</h2></section>
        <section id="cara-kerja" aria-labelledby="cara-kerja-title"><h2 id="cara-kerja-title">Cara Kerja</h2></section>
        <section id="peran" aria-labelledby="peran-title"><h2 id="peran-title">Pilih Peran</h2></section>
        <section id="faq" aria-labelledby="faq-title"><h2 id="faq-title">FAQ</h2></section>
      </main>
    </>,
  );
  return { header: screen.getByRole("banner"), observer: observers.find((item) => item.targets.length === 4) };
}

beforeEach(() => {
  observers = [];
  vi.stubGlobal("IntersectionObserver", CapturingObserver);
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
});
afterEach(() => { vi.unstubAllGlobals(); });

describe("SiteHeader", () => {
  it("merender nav dengan Pilih Peran dan CTA ke #peran", async () => {
    const { header } = renderHeader();
    const user = userEvent.setup();
    const nav = within(header).getByRole("navigation", { name: "Menu utama" });
    const navLinks = within(nav).getAllByRole("link");
    expect(navLinks.map((link) => link.textContent)).toEqual(["Layanan", "Cara Kerja", "Pilih Peran", "FAQ"]);
    expect(navLinks.map((link) => link.getAttribute("href"))).toEqual(["#layanan", "#cara-kerja", "#peran", "#faq"]);
    const cta = within(header).getByRole("link", { name: CONTENT.ctaDaftar });
    expect(cta).toHaveAttribute("href", "#peran");
    const skip = screen.getByRole("link", { name: "Lewati ke konten utama" });
    await user.tab();
    expect(skip).toHaveFocus();
  });

  it("observer dan active state bekerja pada #peran", () => {
    const { header, observer } = renderHeader();
    expect(observer.options.rootMargin).toBe(`-${getHeaderOffset()}px 0px -35% 0px`);
    expect(observer.targets.map((target) => target.id)).toEqual(["layanan", "cara-kerja", "peran", "faq"]);
    const nav = within(header).getByRole("navigation", { name: "Menu utama" });
    const peran = within(nav).getByRole("link", { name: "Pilih Peran" });
    act(() => { observer.callback([{ target: document.getElementById("peran"), isIntersecting: true, intersectionRatio: 0.8 }]); });
    expect(peran).toHaveAttribute("aria-current", "location");
    expect(peran).toHaveClass(styles.navLinkActive);
  });

  it("memadat saat scroll", () => {
    const { header } = renderHeader();
    expect(header).not.toHaveClass(styles.scrolled);
    Object.defineProperty(window, "scrollY", { configurable: true, value: 9 });
    fireEvent.scroll(window);
    expect(header).toHaveClass(styles.scrolled);
  });

  it("memindahkan fokus ke heading section saat tautan nav diklik", () => {
    renderHeader();
    const nav = screen.getByRole("navigation", { name: "Menu utama" });
    const layanan = within(nav).getByRole("link", { name: "Layanan" });
    layanan.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(layanan);
    const heading = document.querySelector("#layanan h2");
    expect(heading).toHaveAttribute("tabindex", "-1");
    expect(heading).toHaveFocus();
  });
});
