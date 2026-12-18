import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import StepCard from "../StepCard/StepCard.jsx";
import { STEP_ICONS } from "../Icons.jsx";
import { CONTENT } from "../../content.js";
import styles from "./HowItWorks.module.css";

export default function HowItWorks() {
  return (
    <Section
      id="cara-kerja"
      labelledBy="how-title"
      className={styles.section}
    >
      <Container>
        <Reveal>
          <h2 id="how-title" className={styles.title}>
            {CONTENT.howItWorks.title}
          </h2>
        </Reveal>
        <Reveal as="ol" className={styles.list} stagger>
          {CONTENT.howItWorks.steps.map((step, index) => (
            <StepCard
              key={step.title}
              index={index}
              icon={STEP_ICONS[index]}
              title={step.title}
              description={step.description}
            />
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
