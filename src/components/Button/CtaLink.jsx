import Button from "./Button.jsx";
import linkStyles from "./CtaLink.module.css";
import { buildCtaUrl } from "../../lib/cta.js";
import { trackEvent } from "../../lib/analytics.js";

/**
 * @typedef {Object} CtaLinkProps
 * @property {string} base URL dasar dari config
 * @property {string} [peran] peran yang ditambahkan ke URL
 * @property {string} [eventName] nama event analitik (mis. "klik_daftar")
 * @property {string} [lokasi] lokasi tombol untuk props event
 * @property {string} [variant] varian Button (primary|secondary|inverse)
 * @property {"md" | "sm"} [size]
 * @property {boolean} [text] true = tautan teks biru, bukan tombol
 * @property {string} [className]
 * @property {React.ReactNode} children
 * @property {React.MouseEventHandler<HTMLAnchorElement>} [onClick]
 */

/**
 * Tautan CTA yang menghitung ulang URL saat render DAN saat klik (agar UTM terbaru terbawa),
 * lalu mengirim event analitik tanpa data pribadi.
 * @param {CtaLinkProps} props
 */
export default function CtaLink({
  base,
  peran,
  eventName,
  lokasi,
  text = false,
  onClick,
  className,
  children,
  ...rest
}) {
  const options = peran ? { peran } : undefined;
  const href = buildCtaUrl(base, options);

  /** @param {React.MouseEvent<HTMLAnchorElement>} event */
  const handleClick = (event) => {
    event.currentTarget.href = buildCtaUrl(base, options);
    if (eventName) {
      trackEvent(eventName, lokasi ? { lokasi } : undefined);
    }
    onClick?.(event);
  };

  if (text) {
    const classes = [linkStyles.textLink, className].filter(Boolean).join(" ");
    return (
      <a href={href} className={classes} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Button href={href} className={className} onClick={handleClick} {...rest}>
      {children}
    </Button>
  );
}
