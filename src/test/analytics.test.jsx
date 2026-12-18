import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { trackEvent } from "../lib/analytics.js";
import { CONFIG } from "../config.js";
import LandingPage from "../pages/LandingPage.jsx";
import ThankYouPage from "../pages/ThankYouPage.jsx";

/** Mencegah navigasi jsdom saat menguji klik tautan. */
function clickWithoutNavigation(element) {
  const prevent = (event) => event.preventDefault();
  document.addEventListener("click", prevent);
  try {
    fireEvent.click(element);
  } finally {
    document.removeEventListener("click", prevent);
  }
}

describe("trackEvent", () => {
  beforeEach(() => {
    CONFIG.ANALYTICS = "none";
  });

  afterEach(() => {
    CONFIG.ANALYTICS = "none";
    delete window.plausible;
    delete window.gtag;
  });

  it("tidak melakukan apa pun saat ANALYTICS 'none'", () => {
    window.plausible = vi.fn();
    window.gtag = vi.fn();
    trackEvent("klik_daftar", { lokasi: "hero" });
    expect(window.plausible).not.toHaveBeenCalled();
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it("memanggil adaptor Plausible yang benar", () => {
    CONFIG.ANALYTICS = "plausible";
    window.plausible = vi.fn();
    window.gtag = vi.fn();
    trackEvent("klik_daftar", { lokasi: "hero" });
    expect(window.plausible).toHaveBeenCalledWith("klik_daftar", {
      props: { lokasi: "hero" },
    });
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it("memanggil adaptor GA4 yang benar", () => {
    CONFIG.ANALYTICS = "ga4";
    window.plausible = vi.fn();
    window.gtag = vi.fn();
    trackEvent("klik_teknisi", { lokasi: "hero" });
    expect(window.gtag).toHaveBeenCalledWith("event", "klik_teknisi", {
      lokasi: "hero",
    });
    expect(window.plausible).not.toHaveBeenCalled();
  });

  it("tidak error bila fungsi global tidak ada", () => {
    CONFIG.ANALYTICS = "plausible";
    delete window.plausible;
    expect(() => trackEvent("klik_daftar", { lokasi: "nav" })).not.toThrow();
    CONFIG.ANALYTICS = "ga4";
    delete window.gtag;
    expect(() => trackEvent("klik_daftar", { lokasi: "nav" })).not.toThrow();
  });
});

describe("event klik CTA di halaman", () => {
  beforeEach(() => {
    CONFIG.ANALYTICS = "plausible";
    window.plausible = vi.fn();
  });

  afterEach(() => {
    CONFIG.ANALYTICS = "none";
    delete window.plausible;
  });

  it("mengirim lokasi yang benar untuk tiap tombol daftar dan teknisi", () => {
    render(<LandingPage />);

    const header = screen.getByRole("banner");
    const hero = document.getElementById("top");
    const audience = document.getElementById("untuk-teknisi");
    const closing = document.getElementById("siap-mencoba");

    clickWithoutNavigation(
      within(header).getByRole("link", { name: "Daftar Sekarang" }),
    );
    expect(window.plausible).toHaveBeenLastCalledWith("klik_daftar", {
      props: { lokasi: "nav" },
    });

    clickWithoutNavigation(
      within(hero).getByRole("link", { name: "Daftar Sekarang" }),
    );
    expect(window.plausible).toHaveBeenLastCalledWith("klik_daftar", {
      props: { lokasi: "hero" },
    });

    clickWithoutNavigation(
      within(hero).getByRole("link", { name: "Saya teknisi, ingin bergabung" }),
    );
    expect(window.plausible).toHaveBeenLastCalledWith("klik_teknisi", {
      props: { lokasi: "hero" },
    });

    clickWithoutNavigation(
      within(audience).getByRole("link", { name: "Daftar Sekarang" }),
    );
    expect(window.plausible).toHaveBeenLastCalledWith("klik_daftar", {
      props: { lokasi: "kartu_pelanggan" },
    });

    clickWithoutNavigation(
      within(audience).getByRole("link", { name: "Gabung sebagai Teknisi" }),
    );
    expect(window.plausible).toHaveBeenLastCalledWith("klik_teknisi", {
      props: { lokasi: "kartu_teknisi" },
    });

    clickWithoutNavigation(
      within(closing).getByRole("link", { name: "Daftar Sekarang" }),
    );
    expect(window.plausible).toHaveBeenLastCalledWith("klik_daftar", {
      props: { lokasi: "penutup" },
    });

    expect(window.plausible).toHaveBeenCalledTimes(6);
    for (const [eventName, payload] of window.plausible.mock.calls) {
      expect(["klik_daftar", "klik_teknisi"]).toContain(eventName);
      expect(Object.keys(payload.props)).toEqual(["lokasi"]);
    }
  });

  it("mengirim klik_unduh tanpa data pribadi di halaman terima kasih", () => {
    render(<ThankYouPage />);
    const download = screen.getByRole("link", {
      name: /Unduh Aplikasi \(Android\)/,
    });
    clickWithoutNavigation(download);
    expect(window.plausible).toHaveBeenCalledWith("klik_unduh", { props: {} });
  });

  it("memperbarui href dengan UTM terbaru saat klik", () => {
    window.history.replaceState({}, "", "/?utm_source=ig&utm_medium=ads");
    try {
      render(<LandingPage />);
      const hero = document.getElementById("top");
      const cta = within(hero).getByRole("link", { name: "Daftar Sekarang" });
      expect(new URL(cta.href).searchParams.get("utm_source")).toBe("ig");

      window.history.replaceState({}, "", "/?utm_source=telegram");
      clickWithoutNavigation(cta);
      expect(new URL(cta.href).searchParams.get("utm_source")).toBe("telegram");
    } finally {
      window.history.replaceState({}, "", "/");
    }
  });
});
