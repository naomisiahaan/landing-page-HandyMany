import Container from "../Container/Container.jsx";
import { CONTENT } from "../../content.js";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <p className={styles.brand}>{CONTENT.brand}</p>
            <p className={styles.slogan}>{CONTENT.footer.slogan}</p>
          </div>

          <nav className={styles.nav} aria-label={CONTENT.footer.navLabel}>
            {CONTENT.navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.privacy}>{CONTENT.footer.privacy}</p>
        </div>
      </Container>
    </footer>
  );
}
