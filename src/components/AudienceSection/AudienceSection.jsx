import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import CtaLink from "../Button/CtaLink.jsx";
import { CheckCircleIcon } from "../Icons.jsx";
import { CONTENT } from "../../content.js";
import { CONFIG } from "../../config.js";
import styles from "./AudienceSection.module.css";

function Benefits({ items, light = false }) {
  return (
    <ul className={light ? styles.roleListLight : styles.roleList}>
      {items.map((item) => (
        <li key={item}>
          <CheckCircleIcon />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AudienceSection() {
  const { audience } = CONTENT;

  return (
    <Section
      id="untuk-teknisi"
      labelledBy="audience-title"
      className={styles.section}
    >
      <Container>
        <Reveal>
          <h2 id="audience-title" className="visually-hidden">
            {audience.hiddenTitle}
          </h2>
        </Reveal>

        <Reveal className={styles.roleGrid} stagger>
          <article className={styles.roleCard} data-reveal-item>
            <span className={styles.roleTag}>{audience.customers.tag}</span>

            <h3 className={styles.roleTitle}>{audience.customers.title}</h3>

            <Benefits items={audience.customers.benefits} />

            <CtaLink
              base={CONFIG.CTA_URL}
              eventName="klik_daftar"
              lokasi="kartu_pelanggan"
              fullWidth
            >
              {audience.customers.cta}
            </CtaLink>
          </article>

          <article className={styles.roleCardNavy} data-reveal-item>
            <span className={styles.roleTagLight}>
              {audience.technicians.tag}
            </span>

            <h3 className={styles.roleTitleLight}>
              {audience.technicians.title}
            </h3>

            <Benefits items={audience.technicians.benefits} light />

            <CtaLink
              base={CONFIG.CTA_TEKNISI_URL}
              peran={CONFIG.PERAN_TEKNISI}
              eventName="klik_teknisi"
              lokasi="kartu_teknisi"
              fullWidth
            >
              {audience.technicians.cta}
            </CtaLink>
          </article>
        </Reveal>
      </Container>
    </Section>
  );
}
