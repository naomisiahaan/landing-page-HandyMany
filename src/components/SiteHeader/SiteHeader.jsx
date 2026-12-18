
import { useEffect, useState } from "react";
import Container from "../Container/Container.jsx";
import Button from "../Button/Button.jsx";
import { CONTENT } from "../../content.js";
import { useActiveSection } from "../../lib/useActiveSection.js";
import { focusAnchorTarget } from "../../lib/focusSection.js";
import { trackEvent } from "../../lib/analytics.js";
import logoUrl from "../../assets/logo fix.svg";
import styles from "./SiteHeader.module.css";

const SECTION_IDS = ["layanan", "cara-kerja", "untuk-teknisi", "faq"];

export function SiteBrand({ href = "#top" }) {
  return (
    <a className={styles.brand} href={href}>
      <img
        src={logoUrl}
        alt=""
        width="32"
        height="32"
        className={styles.logo}
        aria-hidden="true"
      />
      <span>{CONTENT.brand}</span>
    </a>
  );
}

/**
 * @param {Object} props
 * @param {boolean} [props.minimal] true di halaman terima kasih: tanpa tautan bagian
 * @param {boolean} [props.crossPage] true di halaman selain landing: tautan anchor diarahkan ke index.html
 */
export default function SiteHeader({ minimal = false, crossPage = false }) {
  const ctaCrossPage = minimal || crossPage;
  const active = useActiveSection(
    ctaCrossPage ? [] : SECTION_IDS,
  );

  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 8,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClass = scrolled
    ? `${styles.header} ${styles.scrolled}`
    : styles.header;

  return (
    <header className={headerClass}>
      <a className={styles.skipLink} href="#konten">
        {CONTENT.skipLink}
      </a>

      <Container>
        <div className={styles.inner}>
          <SiteBrand
            href={minimal || crossPage ? "index.html" : "#top"}
          />

          {!minimal && (
            <nav className={styles.nav} aria-label={CONTENT.navLabel}>
              {CONTENT.navLinks.map((link) => {
                const id = link.href.slice(1);
                const isActive = active === id;

                return (
                  <a
                    key={link.href}
                    href={crossPage ? `index.html${link.href}` : link.href}
                    className={
                      isActive
                        ? `${styles.navLink} ${styles.navLinkActive}`
                        : styles.navLink
                    }
                    aria-current={isActive ? "location" : undefined}
                    onClick={
                      crossPage
                        ? undefined
                        : () => focusAnchorTarget(link.href)
                    }
                  >
                    <span
                      className={styles.navLabel}
                      data-text={link.label}
                    >
                      {link.label}
                    </span>
                  </a>
                );
              })}
            </nav>
          )}

          <Button
            href={
              ctaCrossPage ? "index.html#untuk-teknisi" : "#untuk-teknisi"
            }
            size="sm"
            className={styles.headerCta}
            onClick={
              ctaCrossPage
                ? () => trackEvent("klik_daftar", { lokasi: "nav" })
                : () => {
                    trackEvent("klik_daftar", { lokasi: "nav" });
                    focusAnchorTarget("#untuk-teknisi");
                  }
            }
          >
            {CONTENT.ctaDaftar}
          </Button>
        </div>
      </Container>
    </header>
  );
}