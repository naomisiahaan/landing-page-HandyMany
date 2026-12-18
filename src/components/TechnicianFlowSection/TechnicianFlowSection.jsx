import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import StepCard from "../StepCard/StepCard.jsx";
import CtaLink from "../Button/CtaLink.jsx";
import { TECHNICIAN_FLOW_ICONS } from "../Icons.jsx";
import { CONTENT } from "../../content.js";
import { CONFIG } from "../../config.js";
import styles from "./TechnicianFlowSection.module.css";

export default function TechnicianFlowSection() {
  const { technicianFlow } = CONTENT;
  const lastGroupIndex = technicianFlow.groups.length - 1;

  return (
    <Section
      id="alur-teknisi"
      labelledBy="techflow-title"
      className={styles.section}
    >
      <Container>
        <Reveal className={styles.head}>
          <h2 id="techflow-title" className={styles.title}>
            {technicianFlow.title}
          </h2>
          <p className={styles.subtitle}>{technicianFlow.subtitle}</p>
        </Reveal>

        <Reveal className={styles.groups} stagger>
          {technicianFlow.groups.map((group, groupIndex) => {
            const offset = group.start - 1;
            const isLastGroup = groupIndex === lastGroupIndex;

            return (
              <div key={group.id} className={styles.group}>
                {groupIndex > 0 && (
                  <span className={styles.rowArrow} aria-hidden="true" />
                )}
                <p className={styles.groupLabel}>{group.label}</p>
                <ol
                  className={[
                    styles.list,
                    groupIndex === 0 ? styles.listFirst : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-label={group.label}
                  start={group.start > 1 ? group.start : undefined}
                >
                  {group.steps.map((step, stepIndex) => {
                    const index = offset + stepIndex;
                    const isLastStep = stepIndex === group.steps.length - 1;

                    return (
                      <StepCard
                        key={step.title}
                        index={index}
                        icon={TECHNICIAN_FLOW_ICONS[index]}
                        title={step.title}
                        description={step.description}
                        revealDelay={index * 60}
                        connector={
                          isLastStep && !isLastGroup ? "bridge" : undefined
                        }
                      />
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </Reveal>

        <Reveal className={styles.ctaRow}>
          <CtaLink
            base={CONFIG.CTA_TEKNISI_URL}
            peran={CONFIG.PERAN_TEKNISI}
            eventName="klik_teknisi"
            lokasi="alur_teknisi"
            variant="secondary"
          >
            {technicianFlow.cta}
          </CtaLink>
        </Reveal>
      </Container>
    </Section>
  );
}
