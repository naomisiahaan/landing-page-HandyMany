import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import LandingPage from "../pages/LandingPage.jsx";
import { CONTENT } from "../content.js";
import { CONFIG } from "../config.js";

describe("LandingPage", () => {
  it("merender struktur utama landing dan section Pilih Peran", () => {
    render(<LandingPage />);

    expect(screen.getByRole("heading", { level: 1, name: CONTENT.hero.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Mengapa Bergabung dengan HandyMany?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Mudah untuk pelanggan, jelas untuk teknisi" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Siap mencoba HandyMany?" })).toBeInTheDocument();

    const peran = document.getElementById("peran");
    expect(peran).toBeInTheDocument();
    expect(within(peran).getByRole("heading", { level: 3, name: "Temukan layanan rumah tangga dengan lebih mudah." })).toBeInTheDocument();
    expect(within(peran).getByRole("heading", { level: 3, name: "Kembangkan peluang usahamu bersama HandyMany." })).toBeInTheDocument();

    const customerCard = within(peran).getByRole("heading", { level: 3, name: "Temukan layanan rumah tangga dengan lebih mudah." }).closest("article");
    const techCard = within(peran).getByRole("heading", { level: 3, name: "Kembangkan peluang usahamu bersama HandyMany." }).closest("article");
    expect(within(customerCard).getByText("Pengguna")).toBeInTheDocument();
    expect(within(techCard).getByText("Teknisi")).toBeInTheDocument();

    for (const item of CONTENT.audience.customers.benefits) {
      expect(within(customerCard).getByText(item)).toBeInTheDocument();
    }
    for (const item of CONTENT.audience.technicians.benefits) {
      const li = within(techCard).getByText(item).closest("li");
      expect(li).toBeInTheDocument();
    }
    // tidak ada fitur segera pada data tur saat ini
    expect(within(techCard).queryByText("Segera hadir")).not.toBeInTheDocument();
    expect(within(customerCard).queryByText("Segera hadir")).not.toBeInTheDocument();

    const detailLinks = within(peran).getAllByRole("link", { name: /Lihat detail/ });
    expect(detailLinks).toHaveLength(2);
    expect(detailLinks[0]).toHaveAttribute("href", "aplikasi.html#pengguna");
    expect(detailLinks[1]).toHaveAttribute("href", "aplikasi.html#teknisi");

    // tur tidak ada di landing
    expect(screen.queryByRole("heading", { level: 2, name: "Lihat isi aplikasi" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3, name: "Alur satu pesanan" })).not.toBeInTheDocument();
  });

  it("nav menunjuk ke section landing termasuk Pilih Peran", () => {
    render(<LandingPage />);
    const nav = screen.getByRole("navigation", { name: "Menu utama" });
    const navLinks = within(nav).getAllByRole("link");
    expect(navLinks.map((l) => l.textContent)).toEqual(["Layanan", "Cara Kerja", "Pilih Peran", "FAQ"]);
    expect(navLinks.map((l) => l.getAttribute("href"))).toEqual(["#layanan", "#cara-kerja", "#peran", "#faq"]);
  });

  it("CTA utama tetap ke form dengan UTM dan CTA teknisi tetap benar", () => {
    window.history.replaceState({}, "", "/?utm_source=ig&utm_campaign=launch");
    try {
      render(<LandingPage />);
      const main = document.getElementById("konten");
      const ctas = within(main).getAllByRole("link", { name: "Daftar Sekarang" });
      expect(ctas.length).toBeGreaterThanOrEqual(2);
      for (const cta of ctas) {
        const url = new URL(cta.href);
        expect(url.href).toContain("docs.google.com/forms/");
        expect(url.searchParams.get("utm_source")).toBe("ig");
        expect(url.searchParams.get("utm_campaign")).toBe("launch");
      }
      const techLinks = within(main).getAllByRole("link", { name: "Gabung sebagai Teknisi" });
      for (const link of techLinks) {
        const url = new URL(link.href);
        expect(url.origin + url.pathname).toBe(new URL(CONFIG.CTA_TEKNISI_URL, window.location.origin).origin + new URL(CONFIG.CTA_TEKNISI_URL, window.location.origin).pathname);
        expect(url.searchParams.get(CONFIG.FORM_ENTRY_PERAN)).toBe(CONFIG.PERAN_TEKNISI);
      }
    } finally {
      window.history.replaceState({}, "", "/");
    }
  });

  it("memiliki satu h1 dan landmark yang benar", () => {
    render(<LandingPage />);
    const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6"));
    expect(headings.filter((h) => h.tagName === "H1")).toHaveLength(1);
    expect(document.getElementById("peran")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "konten");
  });
});
