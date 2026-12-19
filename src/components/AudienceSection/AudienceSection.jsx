import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import Button from "../Button/Button.jsx";
import { CheckCircleIcon } from "../Icons.jsx";
import { CONTENT } from "../../content.js";
import { trackEvent } from "../../lib/analytics.js";
import { ROLES } from "../../data/appTour.js";
import styles from "./AudienceSection.module.css";

function Benefits({ items, light = false, soonIndex = -1 }) {
  return (
    <ul className={light ? styles.roleListLight : styles.roleList}>
      {items.map((item, index) => (
        <li key={item}>
          <CheckCircleIcon />
          <span className={styles.benefitText}>
            {item}
            {index === soonIndex && <span className={styles.badgeSoon}>Segera hadir</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function AudienceSection() {
  const { audience } = CONTENT;
  const techRole = ROLES.find((r) => r.id === "teknisi");
  const lastAvailable = techRole ? techRole.features.map((f) => f.status).lastIndexOf("tersedia") : -1;
  const techPostRegSoon = techRole
    ? techRole.features.slice(lastAvailable + 1).some((f) => f.status === "segera")
    : false;
  const techSoonIndex = techPostRegSoon ? 2 : -1;

  return (
    <Section id="peran" labelledBy="peran-title" className={styles.section}>
      <Container>
        <Reveal>
          <h2 id="peran-title" className="visually-hidden">
            {audience.hiddenTitle}
          </h2>
        </Reveal>

        <Reveal className={styles.roleGrid} stagger>
          <article className={styles.roleCard} data-reveal-item>
            <span className={styles.roleTag}>{audience.customers.tag}</span>
            <h3 className={styles.roleTitle}>{audience.customers.title}</h3>
            <Benefits items={audience.customers.benefits} />
            <Button
              href="aplikasi.html#pengguna"
              fullWidth
              className={styles.cta}
              onClick={() => trackEvent("lihat_detail", { peran: "pengguna", lokasi: "kartu_peran" })}
            >
              Lihat detail
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Button>
          </article>

          <article className={styles.roleCardNavy} data-reveal-item>
            <span className={styles.roleTagLight}>{audience.technicians.tag}</span>
            <h3 className={styles.roleTitleLight}>{audience.technicians.title}</h3>
            <Benefits items={audience.technicians.benefits} light soonIndex={techSoonIndex} />
            <Button
              href="aplikasi.html#teknisi"
              fullWidth
              className={styles.cta}
              onClick={() => trackEvent("lihat_detail", { peran: "teknisi", lokasi: "kartu_peran" })}
            >
              Lihat detail
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Button>
          </article>
        </Reveal>
      </Container>
    </Section>
  );
}
