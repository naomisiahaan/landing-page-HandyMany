import { useEffect, useState } from "react";
import { useInView } from "../../lib/useInView.js";
import styles from "./Reveal.module.css";

const SAFETY_MS = 1500;

/** @returns {boolean} true hanya bila animasi boleh dan IntersectionObserver tersedia */
function motionAllowed() {
  if (typeof window === "undefined") return false;
  if (typeof IntersectionObserver === "undefined") return false;
  if (typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

/**
 * Fade + naik 12px saat masuk viewport, sekali saja.
 * Konten tetap terlihat bila IO tidak ada, reduced-motion, atau observer gagal (fallback 1,5 detik).
 * @param {{ children: React.ReactNode, className?: string, as?: React.ElementType }} props
 */
export default function Reveal({ children, className, as: Tag = "div" }) {
  const [animate] = useState(motionAllowed);
  const [timedOut, setTimedOut] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px",
    once: true,
  });

  useEffect(() => {
    if (!animate) return undefined;
    const timer = window.setTimeout(() => setTimedOut(true), SAFETY_MS);
    return () => window.clearTimeout(timer);
  }, [animate]);

  const visible = !animate || inView || timedOut;
  const classes = [styles.reveal, className].filter(Boolean).join(" ");

  return (
    <Tag
      ref={ref}
      className={classes}
      data-motion={animate ? "on" : "off"}
      data-visible={visible ? "true" : "false"}
    >
      {children}
    </Tag>
  );
}
