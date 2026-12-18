import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
import ServicesSection from "../components/ServicesSection/ServicesSection.jsx";

class SilentObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe("Reveal", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("menampilkan konten langsung saat IntersectionObserver tidak tersedia", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<ServicesSection />);
    const wrappers = document.querySelectorAll("[data-motion]");
    expect(wrappers.length).toBeGreaterThan(0);
    for (const wrapper of wrappers) {
      expect(wrapper).toHaveAttribute("data-motion", "off");
      expect(wrapper).toHaveAttribute("data-visible", "true");
    }
    const items = document.querySelectorAll("[data-reveal-item]");
    expect(items).toHaveLength(8);
  });

  it("menampilkan konten langsung saat prefers-reduced-motion", () => {
    vi.stubGlobal("IntersectionObserver", SilentObserver);
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    render(<ServicesSection />);
    const wrapper = document.querySelector("[data-motion]");
    expect(wrapper).toHaveAttribute("data-motion", "off");
    expect(wrapper).toHaveAttribute("data-visible", "true");
  });

  it("tetap menampilkan konten via fallback bila observer tidak pernah memicu", () => {
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", SilentObserver);
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    render(<ServicesSection />);
    const wrapper = document.querySelector("[data-motion]");
    expect(wrapper).toHaveAttribute("data-motion", "on");
    expect(wrapper).toHaveAttribute("data-visible", "false");
    act(() => {
      vi.advanceTimersByTime(1600);
    });
    expect(wrapper).toHaveAttribute("data-visible", "true");
  });
});
