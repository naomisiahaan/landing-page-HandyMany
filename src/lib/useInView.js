import { useEffect, useRef, useState } from "react";

/**
 * @typedef {Object} UseInViewOptions
 * @property {number | number[]} [threshold]
 * @property {string} [rootMargin]
 * @property {boolean} [once]
 */

/**
 * Mengamati satu elemen dengan IntersectionObserver.
 * Bila IntersectionObserver tidak tersedia, elemen dianggap terlihat.
 * @param {UseInViewOptions} [options]
 * @returns {{ ref: React.RefObject<HTMLElement | null>, inView: boolean }}
 */
export function useInView(options = {}) {
  const { threshold = 0.15, rootMargin = "0px 0px -8% 0px", once = true } =
    options;
  const ref = useRef(null);
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
