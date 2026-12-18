import Container from "../Container/Container.jsx";
import { CONTENT } from "../../content.js";
import { CONFIG } from "../../config.js";
import styles from "./SiteFooter.module.css";

function whatsappHref(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

export default function SiteFooter({ crossPage = false }) {
  const { footer } = CONTENT;
  const year = new Date().getFullYear();
  const prefix = crossPage ? "index.html" : "";
  const navLinks = [...CONTENT.navLinks, ...footer.extraLinks];
  const waRaw =
    typeof CONFIG.KONTAK_WHATSAPP === "string"
      ? CONFIG.KONTAK_WHATSAPP.trim()
      : "";
  const emailRaw =
    typeof CONFIG.KONTAK_EMAIL === "string"
      ? CONFIG.KONTAK_EMAIL.trim().replace(/[\r\n]/g, "")
      : "";
  const waHref = whatsappHref(waRaw);
  const emailHref = emailRaw ? `mailto:${emailRaw}` : null;
  const hasContact = Boolean(waHref || emailHref);

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <p className={styles.brand}>{CONTENT.brand}</p>
            <p className={styles.slogan}>{footer.slogan}</p>
          </div>

          <div className={styles.side}>
            <nav className={styles.nav} aria-label={footer.navLabel}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={`${prefix}${link.href}`}
                  className={styles.navLink}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {hasContact && (
              <div className={styles.contact}>
                <p className={styles.contactTitle}>{footer.contactLabel}</p>
                <ul className={styles.contactList}>
                  {waHref && (
                    <li>
                      <a className={styles.contactLink} href={waHref}>
                        WhatsApp: {waRaw}
                      </a>
                    </li>
                  )}
                  {emailHref && (
                    <li>
                      <a className={styles.contactLink} href={emailHref}>
                        {emailRaw}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.legal}>
            <p className={styles.privacy}>{footer.privacy}</p>
            <a
              className={styles.privacyLink}
              href={footer.privacyLinkHref}
            >
              {footer.privacyLinkLabel}
            </a>
          </div>
          <p className={styles.copyright}>
            © {year} {CONTENT.brand}
          </p>
        </div>
      </Container>
    </footer>
  );
}
