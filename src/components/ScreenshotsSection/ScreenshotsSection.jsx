
import { useEffect, useRef, useState } from "react";

import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";

import { CONTENT, SCREENSHOTS } from "../../content.js";

import {
  availableExtension,
  screenshotSrc,
} from "../../lib/screenshots.js";
import { useInView } from "../../lib/useInView.js";
import styles from "./ScreenshotsSection.module.css";

const GALLERY = SCREENSHOTS.gallery;
const DESKTOP_QUERY = "(min-width: 900px)";

function GalleryItem({ item }) {
  const [stage, setStage] = useState(() =>
    availableExtension(item.id) ? "asset" : "placeholder",
  );
  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: "0px",
    once: false,
  });
  const ext = availableExtension(item.id);

  return (
    <li
      ref={ref}
      className={styles.item}
      data-reveal-item
      data-active={inView ? "true" : "false"}
    >
      <figure className={styles.figure}>
        <div className={styles.frame}>
          <span
            className={styles.shadow}
            aria-hidden="true"
            data-active={inView ? "true" : "false"}
          />
          {stage === "asset" && ext ? (
            <img
              className={styles.image}
              src={screenshotSrc(item.id, ext)}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
              onError={() => setStage("placeholder")}
            />
          ) : (
            <div
              role="img"
              aria-label={item.placeholder}
              className={styles.placeholder}
            >
              <span aria-hidden="true">{item.placeholder}</span>
            </div>
          )}
        </div>

        <figcaption className={styles.caption}>
          {item.label}
        </figcaption>
      </figure>
    </li>
  );
}

export default function ScreenshotsSection() {
  const [active, setActive] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);

    const update = () => setIsDesktop(media.matches);

    update();

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isDesktop) return;

    const track = trackRef.current;
    if (!track) return;

    const items = Array.from(track.children);
    const currentItem = items[active];

    if (!currentItem) return;

    const targetPosition =
      currentItem.offsetLeft - track.offsetLeft;

    if (typeof track.scrollTo === "function") {
      const reduce =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      track.scrollTo({
        left: targetPosition,
        behavior: reduce ? "auto" : "smooth",
      });
    } else {
      track.scrollLeft = targetPosition;
    }
  }, [active, isDesktop]);

  const goTo = (index) => {
    setActive(
      Math.max(0, Math.min(index, GALLERY.length - 1)),
    );
  };

  const handleKeyboard = (event) => {
    switch (event.key) {
      case "Home":
        event.preventDefault();
        goTo(0);
        break;

      case "End":
        event.preventDefault();
        goTo(GALLERY.length - 1);
        break;

      case "ArrowLeft":
        event.preventDefault();
        goTo(active - 1);
        break;

      case "ArrowRight":
        event.preventDefault();
        goTo(active + 1);
        break;

      default:
        break;
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;

    if (!track || isDesktop) return;

    const items = Array.from(track.children);
    const center =
      track.scrollLeft + track.clientWidth / 2;

    let nearestIndex = 0;
    let nearestDistance = Infinity;

    items.forEach((item, index) => {
      const itemCenter =
        item.offsetLeft + item.offsetWidth / 2;

      const distance = Math.abs(center - itemCenter);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActive(nearestIndex);
  };

  const screenshots = CONTENT.screenshots;

  return (
    <Section
      id="tampilan"
      labelledBy="screenshots-title"
      className={styles.section}
    >
      <Container>
        <Reveal>
          <div className={styles.head}>
            <h2
              id="screenshots-title"
              className={styles.title}
            >
              {screenshots.title}
            </h2>

            <p className={styles.subtitle}>
              {screenshots.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal stagger>
          <div
            className={styles.carousel}
            role="region"
            aria-roledescription="carousel"
            aria-label={screenshots.listLabel}
          >
            <ul
              ref={trackRef}
              id="galeri-tampilan"
              className={styles.track}
              aria-label={screenshots.listLabel}
              onScroll={handleScroll}
            >
              {GALLERY.map((item) => (
                <GalleryItem
                  key={item.id}
                  item={item}
                />
              ))}
            </ul>

            {!isDesktop && (
              <div className={styles.controls}>
                <button
                  type="button"
                  onClick={() => goTo(active - 1)}
                  onKeyDown={handleKeyboard}
                  aria-controls="galeri-tampilan"
                  disabled={active === 0}
                  aria-label="Tampilan sebelumnya"
                >
                  Sebelumnya
                </button>

                <button
                  type="button"
                  onClick={() => goTo(active + 1)}
                  onKeyDown={handleKeyboard}
                  aria-controls="galeri-tampilan"
                  disabled={active === GALLERY.length - 1}
                  aria-label="Tampilan berikutnya"
                >
                  Berikutnya
                </button>
              </div>
            )}

            <p
              className="visually-hidden"
              aria-live="polite"
            >
              Tampilan {active + 1} dari {GALLERY.length}
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}