import { useEffect, useState } from "react";

const DEFAULT_HEADER_HEIGHT = 68;
const DEFAULT_HEADER_TOP = 12;
const HEADER_OFFSET_GAP = 16;

/**
 * Membaca nilai px token CSS header; fallback ke ukuran desktop bila CSS belum dimuat.
 * @param {string} name nama custom property, mis. "--header-height"
 * @param {number} fallback nilai px cadangan
 * @returns {number}
 */
function readCssPx(name, fallback) {
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    typeof window.getComputedStyle !== "function"
  ) {
    return fallback;
  }

  const raw = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue(name);
  const value = Number.parseFloat(raw);

  return Number.isFinite(value) ? value : fallback;
}

/**
 * Offset aman dari atas viewport: tinggi kapsul header + top + jarak.
 * @returns {number}
 */
export function getHeaderOffset() {
  return Math.ceil(
    readCssPx("--header-height", DEFAULT_HEADER_HEIGHT) +
      readCssPx("--header-top", DEFAULT_HEADER_TOP) +
      HEADER_OFFSET_GAP,
  );
}

/**
 * Menyorot tautan nav untuk bagian yang paling terlihat.
 * @param {string[]} ids id bagian yang dipantau, mis. ["layanan", "cara-kerja"]
 * @returns {string} id bagian aktif, atau "" bila belum ada
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState("");
  const key = ids.join("|");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const sections = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((node) => Boolean(node));
    if (sections.length === 0) return undefined;

    /** @type {Map<string, number>} */
    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }
        let best = "";
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = id;
          }
        }
        setActive(best);
      },
      {
        threshold: [0, 0.2, 0.4, 0.6, 0.8, 1],
        rootMargin: `-${getHeaderOffset()}px 0px -35% 0px`,
      },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [key]);

  return active;
}
