import Container from "../Container/Container.jsx";
import { CONTENT } from "../../content.js";
import logoUrl from "../../assets/logo fix.svg";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  const { footer } = CONTENT;

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.brand}>
          <img
            src={logoUrl}
            alt=""
            width="38"
            height="38"
            className={styles.logo}
            aria-hidden="true"
          />

          <div>
            <p className={styles.name}>{CONTENT.brand}</p>
            <p className={styles.tag}>{footer.tagline}</p>
          </div>
        </div>

        <div className={styles.meta}>
          <a className={styles.link} href="aplikasi.html">Isi Aplikasi</a>
          <p className={styles.copy}>{footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
