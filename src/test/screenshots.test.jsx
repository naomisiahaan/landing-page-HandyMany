
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";

import LandingPage from "../pages/LandingPage.jsx";
import { SCREENSHOTS } from "../content.js";

describe("Screenshots dengan aset tersedia", () => {
  it("menampilkan dua screenshot aplikasi pada hero", () => {
    render(<LandingPage />);

    const hero = screen.getByRole("region", {
      name: "Perbaikan rumah di Batam, lebih mudah.",
    });

    const userImage = within(hero).getByRole("img", {
      name: "Tampilan beranda aplikasi HandyMany untuk pengguna jasa",
    });

    const technicianImage = within(hero).getByRole("img", {
      name: "Tampilan dashboard aplikasi HandyMany untuk teknisi",
    });

    expect(userImage).toBeInTheDocument();
    expect(technicianImage).toBeInTheDocument();

    expect(userImage.getAttribute("src")).toContain(
      "15%20%E2%80%93%20Beranda%20Pengguna.png",
    );

    expect(technicianImage.getAttribute("src")).toContain(
      "61%20%C2%B7%20Dashboard%20Penyedia",
    );
  });

  it("merender gambar galeri dengan atribut yang benar", () => {
    render(<LandingPage />);

    const section = document.getElementById("tampilan");
    const [cari, profil, kunjungan] = SCREENSHOTS.gallery;

    const cariImage = within(section).getByRole("img", {
      name: cari.alt,
    });

    expect(cariImage).toHaveAttribute(
      "src",
      "/assets/screens/cari.svg",
    );
    expect(cariImage).toHaveAttribute("width", "390");
    expect(cariImage).toHaveAttribute("height", "844");
    expect(cariImage).toHaveAttribute("loading", "lazy");

    const profilImage = within(section).getByRole("img", {
      name: profil.alt,
    });

    expect(profilImage).toHaveAttribute(
      "src",
      "/assets/screens/profil.png",
    );
    expect(profilImage).toHaveAttribute("width", "720");
    expect(profilImage).toHaveAttribute("height", "1491");
    expect(profilImage).toHaveAttribute("loading", "lazy");

    const kunjunganImage = within(section).getByRole("img", {
      name: kunjungan.alt,
    });

    expect(kunjunganImage).toHaveAttribute(
      "src",
      "/assets/screens/kunjungan.svg",
    );
    expect(kunjunganImage).toHaveAttribute("width", "390");
    expect(kunjunganImage).toHaveAttribute("height", "844");
    expect(kunjunganImage).toHaveAttribute("loading", "lazy");

    for (const image of section.querySelectorAll("img")) {
      expect(image.getAttribute("alt")).toBeTruthy();
      expect(image).toHaveAttribute("width");
      expect(image).toHaveAttribute("height");
      expect(image).toHaveAttribute("loading", "lazy");
    }
  });

  it("menampilkan placeholder ketika gambar galeri gagal dimuat", () => {
    render(<LandingPage />);

    const section = document.getElementById("tampilan");
    const [, , kunjungan] = SCREENSHOTS.gallery;

    const kunjunganImage = within(section).getByRole("img", {
      name: kunjungan.alt,
    });

    fireEvent.error(kunjunganImage);

    const placeholder = within(section).getByRole("img", {
      name: kunjungan.placeholder,
    });

    expect(placeholder).toBeInTheDocument();

    expect(
      within(section).getByText(kunjungan.label),
    ).toBeInTheDocument();

    expect(
      within(section).queryByRole("img", {
        name: kunjungan.alt,
      }),
    ).not.toBeInTheDocument();
  });
});