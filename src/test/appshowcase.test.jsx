import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LandingPage from "../pages/LandingPage.jsx";
import AppPage from "../pages/AppPage.jsx";
import { ScreenImage } from "../components/AppShowcaseSection/AppShowcaseSection.jsx";
import { ORDER_STAGES, ROLES } from "../data/appTour.js";
import { CONFIG } from "../config.js";

function clickWithoutNavigation(element) {
  const prevent = (event) => event.preventDefault();
  document.addEventListener("click", prevent);
  try { fireEvent.click(element); } finally { document.removeEventListener("click", prevent); }
}

function expectNavIcon(button) {
  const svg = button.querySelector("svg");
  expect(svg).not.toBeNull();
  expect(svg).toBeVisible();
  expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
  expect(svg).toHaveAttribute("aria-hidden", "true");
  expect(svg).toHaveAttribute("focusable", "false");
  const style = window.getComputedStyle(button);
  expect(Number.parseFloat(style.width)).toBeGreaterThanOrEqual(48);
  expect(Number.parseFloat(style.height)).toBeGreaterThanOrEqual(48);
}

function expectNavReady(panel, firstIndex, lastIndex = 3) {
  const prev = within(panel).getByRole("button", { name: "Layar sebelumnya" });
  const next = within(panel).getByRole("button", { name: "Layar berikutnya" });
  expect(prev).toHaveClass(/navBtn/);
  expect(next).toHaveClass(/navBtn/);
  expect(prev.disabled).toBe(firstIndex === 0);
  expect(next.disabled).toBe(firstIndex === lastIndex);
  expectNavIcon(prev);
  expectNavIcon(next);
  return { prev, next };
}

afterEach(() => {
  CONFIG.ANALYTICS = "none";
  delete window.plausible;
  window.history.replaceState({}, "", "/");
  vi.restoreAllMocks();
});

describe("LandingPage Pilih Peran", () => {
  it("kartu punya tombol Lihat detail ke halaman aplikasi dengan peran", () => {
    CONFIG.ANALYTICS = "plausible";
    window.plausible = vi.fn();
    render(<LandingPage />);
    const peran = document.getElementById("peran");
    const links = within(peran).getAllByRole("link", { name: /Lihat detail/ });
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "aplikasi.html#pengguna");
    expect(links[1]).toHaveAttribute("href", "aplikasi.html#teknisi");
    clickWithoutNavigation(links[0]);
    expect(window.plausible).toHaveBeenCalledWith("lihat_detail", { props: { peran: "pengguna", lokasi: "kartu_peran" } });
    clickWithoutNavigation(links[1]);
    expect(window.plausible).toHaveBeenCalledWith("lihat_detail", { props: { peran: "teknisi", lokasi: "kartu_peran" } });
  });
});

describe("AppPage", () => {
  it("merender h1, breadcrumb, dan header link ke landing", () => {
    render(<AppPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Lihat isi aplikasi" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Remah roti" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Beranda" })).toHaveAttribute("href", "index.html");
    const header = screen.getByRole("banner");
    const nav = within(header).getByRole("navigation", { name: "Menu utama" });
    expect(within(nav).getAllByRole("link").map((l) => l.getAttribute("href"))).toEqual([
      "index.html#layanan", "index.html#cara-kerja", "index.html#peran", "index.html#faq",
    ]);
    expect(within(nav).getByRole("link", { name: "Pilih Peran" })).toHaveAttribute("aria-current", "location");
  });

  it("memilih tab dari hash dan menampilkan 4 fitur utama per peran", async () => {
    window.history.replaceState({}, "", "/aplikasi.html#teknisi");
    render(<AppPage />);
    const section = document.getElementById("isi-aplikasi");
    expect(within(section).getByRole("tab", { name: "Teknisi" })).toHaveAttribute("aria-selected", "true");
    const panelT = document.getElementById("panel-teknisi");
    const techCards = within(panelT).getAllByRole("button").filter((b) => b.closest("ol"));
    expect(techCards).toHaveLength(4);
    const titles = techCards.map((c) => c.textContent);
    ["Daftar sebagai penyedia", "Pilih keahlian", "Verifikasi akun", "Terima pesanan"].forEach((t) => expect(titles.some((x) => x.includes(t))).toBe(true));
    expect(techCards.some((c) => c.textContent.includes("Segera hadir"))).toBe(false);

    const user = userEvent.setup();
    await user.click(within(section).getByRole("tab", { name: "Pengguna" }));
    const panelP = document.getElementById("panel-pengguna");
    const pCards = within(panelP).getAllByRole("button").filter((b) => b.closest("ol"));
    expect(pCards).toHaveLength(4);
    const expected = ["Cari teknisi", "Profil teknisi", "Atur kunjungan", "Pantau pesanan"];
    expected.forEach((title) => expect(pCards.some((c) => c.textContent.includes(title))).toBe(true));
    expect(pCards.some((c) => c.textContent.includes("Segera hadir"))).toBe(false);
  });

  it("tanpa hash memilih Pengguna", () => {
    window.history.replaceState({}, "", "/aplikasi.html");
    render(<AppPage />);
    expect(screen.getByRole("tab", { name: "Pengguna" })).toHaveAttribute("aria-selected", "true");
  });

  it("render awal #teknisi memakai ikon nav SVG dan tombol 48x48", () => {
    window.history.replaceState({}, "", "/aplikasi.html#teknisi");
    render(<AppPage />);
    const panel = document.getElementById("panel-teknisi");
    expect(screen.getByRole("tab", { name: "Teknisi" })).toHaveAttribute("aria-selected", "true");
    expect(within(panel).getByText("Daftar sebagai penyedia")).toBeInTheDocument();
    expectNavReady(panel, 0);
  });

  it("klik tab Teknisi dari #pengguna memakai kontrol nav yang sama", async () => {
    window.history.replaceState({}, "", "/aplikasi.html#pengguna");
    render(<AppPage />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("tab", { name: "Teknisi" }));
    expect(window.location.hash).toBe("#teknisi");
    const panel = document.getElementById("panel-teknisi");
    expectNavReady(panel, 0);
  });

  it("nav berikon di layar pertama, tengah, dan terakhir untuk kedua peran", async () => {
    window.history.replaceState({}, "", "/aplikasi.html#pengguna");
    render(<AppPage />);
    const user = userEvent.setup();
    for (const roleId of ["pengguna", "teknisi"]) {
      if (roleId === "teknisi") await user.click(screen.getByRole("tab", { name: "Teknisi" }));
      const panel = document.getElementById(`panel-${roleId}`);
      const dots = within(panel).getAllByRole("button", { name: /^Layar \d+ dari 4:/ });
      expect(dots).toHaveLength(4);
      for (const index of [0, 2, 3]) {
        await user.click(dots[index]);
        expectNavReady(panel, index);
      }
    }
  });

  it("fitur teknisi segera tanpa gambar tetap memakai ikon nav", async () => {
    const feature = ROLES.find((r) => r.id === "teknisi").features[3];
    const original = { ...feature };
    Object.assign(feature, { status: "segera", gambar: undefined, layar: undefined });
    try {
      window.history.replaceState({}, "", "/aplikasi.html#teknisi");
      render(<AppPage />);
      const panel = document.getElementById("panel-teknisi");
      const dots = within(panel).getAllByRole("button", { name: /^Layar \d+ dari 4:/ });
      await userEvent.setup().click(dots[3]);
      expect(within(panel).getByRole("img", { name: "Layar Terima pesanan di aplikasi HandyMany" })).toHaveTextContent("Segera hadir");
      expectNavReady(panel, 3);
    } finally {
      Object.assign(feature, original);
    }
  });

  it("tidak mencatat error atau warn konsol saat membuka #teknisi", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    window.history.replaceState({}, "", "/aplikasi.html#teknisi");
    render(<AppPage />);
    const panel = document.getElementById("panel-teknisi");
    const dots = within(panel).getAllByRole("button", { name: /^Layar \d+ dari 4:/ });
    const user = userEvent.setup();
    for (const index of [1, 2, 3]) await user.click(dots[index]);
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const img = panel.querySelector("img");
      if (img) fireEvent.error(img);
    }
    expect(error).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
  });

  it("CTA tur punya href/UTM/lokasi event benar", async () => {
    CONFIG.ANALYTICS = "plausible";
    window.plausible = vi.fn();
    window.history.replaceState({}, "", "/aplikasi.html?utm_source=ig#pengguna");
    const user = userEvent.setup();
    render(<AppPage />);

    const panelP = document.getElementById("panel-pengguna");
    const ctaP = within(panelP).getByRole("link", { name: "Daftar Sekarang" });
    expect(new URL(ctaP.href).searchParams.get("utm_source")).toBe("ig");
    clickWithoutNavigation(ctaP);
    expect(window.plausible).toHaveBeenCalledWith("klik_daftar", { props: { lokasi: "tur_pengguna" } });

    await user.click(screen.getByRole("tab", { name: "Teknisi" }));
    const panelT = document.getElementById("panel-teknisi");
    const ctaT = within(panelT).getAllByRole("link", { name: "Gabung sebagai Teknisi" })[0];
    const urlT = new URL(ctaT.href);
    expect(urlT.origin + urlT.pathname).toBe(new URL(CONFIG.CTA_TEKNISI_URL, window.location.origin).origin + new URL(CONFIG.CTA_TEKNISI_URL, window.location.origin).pathname);
    expect(urlT.searchParams.get(CONFIG.FORM_ENTRY_PERAN)).toBe(CONFIG.PERAN_TEKNISI);
    clickWithoutNavigation(ctaT);
    expect(window.plausible).toHaveBeenCalledWith("klik_teknisi", { props: { lokasi: "tur_teknisi" } });
  });

  it("menampilkan alur dua jalur dan CTA penutup seperti halaman utama", () => {
    render(<AppPage />);
    expect(screen.getByRole("heading", { level: 2, name: "Alur satu pesanan" })).toBeInTheDocument();
    for (const stage of ORDER_STAGES) expect(screen.getAllByText(stage.label).length).toBeGreaterThan(0);
    const closing = document.getElementById("siap-mencoba");
    expect(within(closing).getByRole("heading", { level: 2, name: "Siap mencoba HandyMany?" })).toBeInTheDocument();
    expect(within(closing).getByRole("link", { name: "Daftar Sekarang" })).toBeInTheDocument();
  });
});

describe("ScreenImage", () => {
  it("fallback webp->png->svg->placeholder", () => {
    const feature = { id: "beranda", judul: "Beranda", deskripsi: "d", layar: "01-beranda", status: "tersedia" };
    const { container } = render(<ScreenImage roleId="pengguna" feature={feature} eager />);
    let img = container.querySelector("img");
    expect(img.getAttribute("src")).toContain("01-beranda.webp");
    fireEvent.error(img);
    expect(container.querySelector("img").getAttribute("src")).toContain("01-beranda.png");
    fireEvent.error(container.querySelector("img"));
    expect(container.querySelector("img").getAttribute("src")).toContain("01-beranda.svg");
    fireEvent.error(container.querySelector("img"));
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByRole("img", { name: "Layar Beranda di aplikasi HandyMany" })).toHaveTextContent("Tangkapan layar");
  });
});


