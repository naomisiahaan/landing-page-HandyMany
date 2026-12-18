import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";

vi.mock("../screenshot-manifest.js", () => ({
  SCREENSHOT_AVAILABILITY: {
    hero: "webp",
    cari: "svg",
    profil: "png",
    kunjungan: null,
  },
}));

import LandingPage from "../pages/LandingPage.jsx";
import { SCREENSHOTS } from "../content.js";

describe("Screenshots dengan aset tersedia", () => {
  it("memakai gambar hero dari daftar manifest dan turun ke fallback saat gagal", () => {
    render(<LandingPage />);

    const hero = screen.getByRole("img", { name: "Tampilan aplikasi HandyMany" });
    expect(hero.tagName).toBe("IMG");
    expect(hero).toHaveAttribute("src", "/assets/screens/hero.webp");
    expect(hero).toHaveAttribute("width", "540");
    expect(hero).toHaveAttribute("height", "1170");
    expect(hero).toHaveAttribute("fetchpriority", "high");
    expect(hero).not.toHaveAttribute("loading");

    fireEvent.error(hero);
    const fallback = screen.getByRole("img", {
      name: "Tampilan aplikasi HandyMany",
    });
    expect(fallback).toHaveAttribute("src", "/assets/app-screenshot.svg");
    expect(fallback).toHaveAttribute("width", "323");
    expect(fallback).toHaveAttribute("height", "506");

    fireEvent.error(fallback);
    expect(
      screen.queryByRole("img", { name: "Tampilan aplikasi HandyMany" }),
    ).not.toBeInTheDocument();
    const placeholder = screen.getByRole("img", {
      name: SCREENSHOTS.hero.placeholder,
    });
    expect(placeholder).toHaveTextContent(SCREENSHOTS.hero.placeholder);
  });

  it("merender galeri campuran gambar dan placeholder serta fallback error", () => {
    render(<LandingPage />);
    const section = document.getElementById("tampilan");
    const [cari, profil, kunjungan] = SCREENSHOTS.gallery;

    const cariImage = within(section).getByRole("img", { name: cari.alt });
    expect(cariImage).toHaveAttribute("src", "/assets/screens/cari.svg");
    expect(cariImage).toHaveAttribute("width", "390");
    expect(cariImage).toHaveAttribute("height", "844");
    expect(cariImage).toHaveAttribute("loading", "lazy");

    const profilImage = within(section).getByRole("img", { name: profil.alt });
    expect(profilImage).toHaveAttribute("src", "/assets/screens/profil.png");
    expect(profilImage).toHaveAttribute("width", "720");
    expect(profilImage).toHaveAttribute("height", "1491");

    const placeholders = within(section).getAllByRole("img", {
      name: kunjungan.placeholder,
    });
    expect(placeholders).toHaveLength(1);
    expect(within(section).getByText(kunjungan.label)).toBeInTheDocument();

    for (const image of section.querySelectorAll("img")) {
      expect(image.getAttribute("alt")).toBeTruthy();
      expect(image).toHaveAttribute("width");
      expect(image).toHaveAttribute("height");
    }

    fireEvent.error(cariImage);
    expect(
      within(section).queryByRole("img", { name: cari.alt }),
    ).not.toBeInTheDocument();
    expect(
      within(section).getAllByRole("img", { name: kunjungan.placeholder }),
    ).toHaveLength(2);
    expect(within(section).getByText(cari.label)).toBeInTheDocument();
    expect(within(section).getByText(profil.label)).toBeInTheDocument();
  });
});
