
import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import { CONTENT } from "../../content.js";
import styles from "./Hero.module.css";

import gambarPengguna from "../../assets/15 – Beranda Pengguna.png";
import gambarTeknisi from "../../assets/61 · Dashboard Penyedia — Gratis.png";

export default function Hero() {
  return (
    <Section id="top" labelledBy="hero-title" className={styles.hero}>
      <Container className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            {CONTENT.hero.badge}
          </p>

          <h1 id="hero-title" className={styles.title}>
            {CONTENT.hero.title}
          </h1>

          <p className={styles.lead}>{CONTENT.hero.lead}</p>
        </div>

        <div className={styles.mockup}>
          <div className={`${styles.phone} ${styles.phoneUser}`}>
            <img
              src={gambarPengguna}
              alt="Tampilan beranda aplikasi HandyMany untuk pengguna jasa"
            />
          </div>

          <div className={`${styles.phone} ${styles.phoneTechnician}`}>
            <img
              src={gambarTeknisi}
              alt="Tampilan dashboard aplikasi HandyMany untuk teknisi"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}