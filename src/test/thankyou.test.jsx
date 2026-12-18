import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ThankYouPage from "../pages/ThankYouPage.jsx";
import { CONFIG } from "../config.js";

describe("ThankYouPage", () => {
  it("merender teks, tombol unduh, tiga langkah, dan tautan kembali", () => {
    render(<ThankYouPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Terima kasih sudah mendaftar",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Unduh versi uji coba di bawah ini."),
    ).toBeInTheDocument();

    const download = screen.getByRole("link", {
      name: "Unduh Aplikasi (Android) (membuka di tab baru)",
    });
    expect(download).toHaveAttribute("href", CONFIG.UNDUH_URL);
    expect(download).toHaveAttribute("target", "_blank");
    expect(download).toHaveAttribute("rel", "noopener noreferrer");

    const steps = within(document.getElementById("konten")).getAllByRole(
      "listitem",
    );
    expect(steps).toHaveLength(3);
    expect(steps.map((item) => item.textContent)).toEqual([
      "1Buka file yang diunduh",
      "2Izinkan instal dari sumber ini bila diminta",
      "3Buka HandyMany",
    ]);

    const back = screen.getByRole("link", { name: "Kembali ke beranda" });
    expect(back).toHaveAttribute("href", "index.html");
  });

  it("memakai header ringkas: tanpa tautan bagian, wordmark ke index.html", () => {
    render(<ThankYouPage />);
    expect(
      screen.queryByRole("navigation", { name: "Navigasi utama" }),
    ).not.toBeInTheDocument();
    const wordmark = screen.getByRole("link", { name: "HandyMany" });
    expect(wordmark).toHaveAttribute("href", "index.html");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Lewati ke konten utama" }),
    ).toHaveAttribute("href", "#konten");
  });

  it("memiliki satu h1 dan ikon dekoratif aria-hidden", () => {
    render(<ThankYouPage />);
    expect(document.querySelectorAll("h1")).toHaveLength(1);
    const svg = document.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("focusable", "false");
  });
});
