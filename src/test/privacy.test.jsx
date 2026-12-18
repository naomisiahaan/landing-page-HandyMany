import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import PrivacyPage from "../pages/PrivacyPage.jsx";
import { CONTENT } from "../content.js";
import { CONFIG } from "../config.js";

afterEach(() => {
  vi.unstubAllEnvs();
});

function pageText() {
  return document.body.textContent;
}

function headerAndFooterChecks() {
  const header = screen.getByRole("banner");
  const nav = within(header).getByRole("navigation", { name: "Navigasi utama" });
  expect(
    within(nav)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href")),
  ).toEqual([
    "index.html#layanan",
    "index.html#cara-kerja",
    "index.html#untuk-teknisi",
  ]);
  expect(within(header).getByRole("link", { name: "HandyMany" })).toHaveAttribute(
    "href",
    "index.html",
  );
  expect(
    within(header).getByRole("link", { name: "Daftar Sekarang" }),
  ).toHaveAttribute("href", CONFIG.CTA_URL);
  expect(
    within(header).getByRole("link", { name: "Lewati ke konten utama" }),
  ).toHaveAttribute("href", "#konten");
  expect(screen.getByRole("main")).toHaveAttribute("id", "konten");

  const footer = screen.getByRole("contentinfo");
  const footerNav = within(footer).getByRole("navigation", { name: "Tautan kaki" });
  for (const link of within(footerNav).getAllByRole("link")) {
    expect(link.getAttribute("href")).toMatch(/^index\.html#/);
  }
  expect(
    within(footer).getByRole("link", {
      name: CONTENT.footer.privacyLinkLabel,
    }),
  ).toHaveAttribute("href", CONTENT.footer.privacyLinkHref);
}

describe("PrivacyPage", () => {
  it("mode pengembangan: menampilkan peringatan kuning dan placeholder pemilik", () => {
    vi.stubEnv("DEV", true);
    render(<PrivacyPage />);

    expect(screen.getByRole("note")).toHaveTextContent(
      CONTENT.privacy.ownerNotice,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: CONTENT.privacy.title }),
    ).toBeInTheDocument();

    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings.map((heading) => heading.textContent)).toEqual(
      CONTENT.privacy.sections.map((section) => section.title),
    );

    for (const section of CONTENT.privacy.sections) {
      if (section.text) {
        expect(screen.getByText(section.text)).toBeInTheDocument();
      } else {
        expect(screen.getAllByText(section.placeholder).length).toBeGreaterThan(0);
      }
    }
    expect(pageText()).not.toContain(CONTENT.privacy.neutralFallback);

    const article = screen.getByRole("article");
    const updated = article.querySelector(":scope > p:last-child");
    expect(updated).toHaveTextContent(
      `${CONTENT.privacy.updatedLabel}: ${CONTENT.privacy.updatedFallback}`,
    );
    expect(
      article
        .querySelector("ol")
        .compareDocumentPosition(updated) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    headerAndFooterChecks();
  });

  it("mode produksi: tanpa peringatan, tanpa placeholder, memakai fallback netral", () => {
    vi.stubEnv("DEV", false);
    render(<PrivacyPage />);

    expect(screen.queryByRole("note")).not.toBeInTheDocument();
    expect(pageText()).not.toContain("[ISI PEMILIK");
    expect(screen.getAllByText(CONTENT.privacy.neutralFallback)).toHaveLength(4);

    for (const section of CONTENT.privacy.sections) {
      expect(
        screen.getByRole("heading", { level: 2, name: section.title }),
      ).toBeInTheDocument();
      if (section.text) {
        expect(screen.getByText(section.text)).toBeInTheDocument();
      }
    }

    const updated = screen
      .getByRole("article")
      .querySelector(":scope > p:last-child");
    expect(updated).toHaveTextContent(
      `${CONTENT.privacy.updatedLabel}: ${CONTENT.privacy.neutralFallback}`,
    );
  });
});
