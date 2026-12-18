import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, within } from "@testing-library/react";
import LandingPage from "../pages/LandingPage.jsx";
import TechnicianFlowSection from "../components/TechnicianFlowSection/TechnicianFlowSection.jsx";
import { CONTENT } from "../content.js";
import { CONFIG } from "../config.js";
import { TECHNICIAN_FLOW_ICONS } from "../components/Icons.jsx";

const expectedGroups = [
  {
    label: "Mendaftar",
    start: 1,
    steps: [
      ["Daftar sebagai teknisi", "Isi data dirimu lewat aplikasi."],
      ["Pilih keahlian", "Tentukan jenis layanan yang kamu kerjakan."],
      ["Verifikasi akun", "Kirim data verifikasi agar akunmu bisa ditinjau."],
    ],
  },
  {
    label: "Saat ada pesanan",
    start: 4,
    steps: [
      [
        "Terima pesanan",
        "Pelanggan memesan, kamu mengonfirmasi jadwal kunjungan.",
      ],
      [
        "Datang dan kerjakan",
        "Menuju lokasi sesuai jadwal, lalu kerjakan pekerjaannya.",
      ],
      [
        "Selesai dan terima bayaran",
        "Setelah pekerjaan disetujui, pembayaran langsung dari pelanggan, di luar aplikasi.",
      ],
    ],
  },
];

afterEach(() => {
  window.history.replaceState({}, "", "/");
  CONFIG.ANALYTICS = "none";
  delete window.plausible;
  vi.unstubAllGlobals();
});

describe("TechnicianFlowSection", () => {
  it("menampilkan judul, subjudul, dua kelompok, dan teks langkah persis", () => {
    render(<TechnicianFlowSection />);
    const section = document.getElementById("alur-teknisi");

    expect(section).toHaveAttribute("aria-labelledby", "techflow-title");
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Alur kerja untuk teknisi",
      }),
    ).toHaveAttribute("id", "techflow-title");
    expect(
      within(section).getByText(
        "Dari mendaftar sampai menerima pembayaran, begini prosesnya.",
      ),
    ).toBeInTheDocument();

    const lists = within(section).getAllByRole("list");
    expect(lists).toHaveLength(2);

    expectedGroups.forEach((group, groupIndex) => {
      const list = lists[groupIndex];
      expect(list.tagName).toBe("OL");
      expect(list).toHaveAttribute("aria-label", group.label);
      expect(
        within(section).getByText(group.label, { selector: "p" }),
      ).toBeInTheDocument();

      if (group.start === 1) {
        expect(list).not.toHaveAttribute("start");
      } else {
        expect(list).toHaveAttribute("start", String(group.start));
      }

      const items = within(list).getAllByRole("listitem");
      expect(items).toHaveLength(3);

      group.steps.forEach(([title, description], stepIndex) => {
        const item = items[stepIndex];
        expect(
          within(item).getByRole("heading", { level: 3 }),
        ).toHaveTextContent(title);
        expect(within(item).getByText(description)).toBeInTheDocument();
        expect(
          within(item).getByText(String(group.start + stepIndex)),
        ).toHaveAttribute("aria-hidden", "true");
      });
    });
  });

  it("menampilkan enam ikon outline dekoratif dan menghubungkan langkah 3 ke 4", () => {
    render(<TechnicianFlowSection />);
    const section = document.getElementById("alur-teknisi");
    const svgs = Array.from(section.querySelectorAll("svg"));

    expect(TECHNICIAN_FLOW_ICONS).toHaveLength(6);
    expect(svgs).toHaveLength(6);
    for (const svg of svgs) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg).toHaveAttribute("focusable", "false");
    }

    const items = within(section).getAllByRole("listitem");
    expect(items[2]).toHaveAttribute("data-connector", "bridge");
    expect(items[5]).not.toHaveAttribute("data-connector");
  });

  it("memberi jeda reveal 60ms berurutan untuk enam kartu", () => {
    render(<TechnicianFlowSection />);
    const section = document.getElementById("alur-teknisi");
    const stagger = section.querySelector("[data-stagger]");
    const items = within(section).getAllByRole("listitem");

    expect(stagger).toBeInTheDocument();
    expect(items).toHaveLength(6);
    expect(
      items.map((item) =>
        item.style.getPropertyValue("--reveal-delay"),
      ),
    ).toEqual(["0ms", "60ms", "120ms", "180ms", "240ms", "300ms"]);
    for (const item of items) {
      expect(item).toHaveAttribute("data-reveal-item");
    }
  });

  it("tetap menampilkan semua langkah saat IntersectionObserver tidak tersedia", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<TechnicianFlowSection />);
    const wrappers = document.querySelectorAll("[data-motion]");

    expect(wrappers.length).toBeGreaterThan(0);
    for (const wrapper of wrappers) {
      expect(wrapper).toHaveAttribute("data-motion", "off");
      expect(wrapper).toHaveAttribute("data-visible", "true");
    }
    expect(
      within(document.getElementById("alur-teknisi")).getAllByRole("listitem"),
    ).toHaveLength(6);
  });

  it("mengarahkan CTA teknisi dengan peran dan UTM yang benar", () => {
    window.history.replaceState(
      {},
      "",
      "/?utm_source=ig&utm_medium=ads&utm_campaign=launch&utm_content=alur&utm_term=batam&email=rahasia",
    );
    render(<TechnicianFlowSection />);
    const cta = within(document.getElementById("alur-teknisi")).getByRole(
      "link",
      { name: "Gabung sebagai Teknisi" },
    );

    const url = new URL(cta.href);
    const expectedBase = new URL(
      CONFIG.CTA_TEKNISI_URL,
      window.location.origin,
    );
    expect(url.origin + url.pathname).toBe(
      expectedBase.origin + expectedBase.pathname,
    );
    expect(url.searchParams.get("peran") || url.searchParams.get(CONFIG.FORM_ENTRY_PERAN)).toBe(CONFIG.PERAN_TEKNISI);
    expect(url.searchParams.get("utm_source")).toBe("ig");
    expect(url.searchParams.get("utm_medium")).toBe("ads");
    expect(url.searchParams.get("utm_campaign")).toBe("launch");
    expect(url.searchParams.get("utm_content")).toBe("alur");
    expect(url.searchParams.get("utm_term")).toBe("batam");
    expect(url.searchParams.get("email")).toBeNull();
    expect(cta.href).not.toContain("rahasia");
  });

  it("mengirim klik_teknisi dengan lokasi alur_teknisi", () => {
    CONFIG.ANALYTICS = "plausible";
    window.plausible = vi.fn();
    render(<TechnicianFlowSection />);
    const cta = within(document.getElementById("alur-teknisi")).getByRole(
      "link",
      { name: "Gabung sebagai Teknisi" },
    );

    const prevent = (event) => event.preventDefault();
    document.addEventListener("click", prevent);
    try {
      fireEvent.click(cta);
    } finally {
      document.removeEventListener("click", prevent);
    }

    expect(window.plausible).toHaveBeenCalledWith("klik_teknisi", {
      props: { lokasi: "alur_teknisi" },
    });
    expect(window.plausible).toHaveBeenCalledTimes(1);
  });

  it("menempatkan bagian setelah kartu audiens dan sebelum FAQ", () => {
    render(<LandingPage />);
    const audience = document.getElementById("untuk-teknisi");
    const flow = document.getElementById("alur-teknisi");
    const faq = document.getElementById("faq");

    expect(audience.nextElementSibling).toBe(flow);
    expect(flow.nextElementSibling).toBe(faq);
  });

  it("menambah pertanyaan cara bergabung sebagai teknisi di daftar FAQ", () => {
    render(<LandingPage />);
    const section = document.getElementById("faq");
    const buttons = within(section).getAllByRole("button");
    const button = within(section).getByRole("button", {
      name: "Bagaimana cara bergabung sebagai teknisi?",
    });

    expect(CONTENT.faq.afterData.at(-1).id).toBe("gabung-teknisi");
    expect(button).toHaveTextContent("Bagaimana cara bergabung sebagai teknisi?");
    expect(buttons.at(-1)).toBe(button);
    expect(buttons).toHaveLength(
      CONTENT.faq.items.length + 1 + CONTENT.faq.afterData.length,
    );

    const panel = document.getElementById(button.getAttribute("aria-controls"));
    fireEvent.click(button);
    expect(panel).toHaveTextContent(
      "Daftar lewat tombol Gabung sebagai Teknisi, pilih keahlianmu, lalu lengkapi verifikasi akun.",
    );
    expect(panel).not.toHaveAttribute("inert");
  });
});
