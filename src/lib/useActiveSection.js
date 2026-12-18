import { useEffect, useState } from "react";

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
        rootMargin: "-72px 0px -35% 0px",
      },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [key]);

  return active;
}
