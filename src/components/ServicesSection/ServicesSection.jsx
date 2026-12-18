import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import ServiceCard from "../ServiceCard/ServiceCard.jsx";
import { SERVICE_ICONS } from "../Icons.jsx";
import { CONTENT } from "../../content.js";
import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
  return (
    <Section id="layanan" labelledBy="services-title" className={styles.section}>
      <Container>
        <Reveal>
          <h2 id="services-title" className={styles.title}>
            {CONTENT.services.title}
          </h2>
        </Reveal>
        <Reveal as="ul" className={styles.grid} stagger>
          {CONTENT.services.items.map((item) => (
            <ServiceCard
              key={item.id}
              icon={SERVICE_ICONS[item.id]}
              label={item.label}
              description={item.description}
            />
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
