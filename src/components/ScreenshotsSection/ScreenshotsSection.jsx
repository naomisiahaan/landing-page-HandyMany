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

function isDesktop() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(DESKTOP_QUERY).matches
  );
}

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
              className={styles.placeholder}
              role="img"
              aria-label={item.placeholder}
            >
              <span aria-hidden="true">{item.placeholder}</span>
            </div>
          )}
        </div>
        <figcaption className={styles.caption}>{item.label}</figcaption>
      </figure>
    </li>
  );
}

function scrollBehavior() {
  if (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return "auto";
  }
  return "smooth";
}

export default function ScreenshotsSection() {
  const { screenshots } = CONTENT;
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(isDesktop);
  const trackRef = useRef(null);
  const lastIndex = GALLERY.length - 1;

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;
    const query = window.matchMedia(DESKTOP_QUERY);
    const update = () => setDesktop(query.matches);
    update();
    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", update);
      return () => query.removeEventListener("change", update);
    }
    if (typeof query.addListener === "function") {
      query.addListener(update);
      return () => query.removeListener(update);
    }
    return undefined;
  }, []);

  const goTo = (index) => {
    const next = Math.min(Math.max(index, 0), lastIndex);
    setActive(next);

    const track = trackRef.current;
    const target = track?.children?.[next];
    if (!track || !target) return;

    if (typeof track.scrollTo === "function") {
      const left =
        target.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft;
      track.scrollTo({ left, behavior: scrollBehavior() });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (!rect.width) return;

    const center = rect.left + rect.width / 2;
    let nearest = 0;
    let smallest = Infinity;
    Array.from(track.children).forEach((item, index) => {
      const itemRect = item.getBoundingClientRect();
      const distance = Math.abs((itemRect.left + itemRect.right) / 2 - center);
      if (distance < smallest) {
        smallest = distance;
        nearest = index;
      }
    });
    if (nearest !== active) setActive(nearest);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(lastIndex);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <Section
      id="tampilan"
      labelledBy="screenshots-title"
      className={styles.section}
    >
      <Container>
        <Reveal>
          <div className={styles.head}>
            <h2 id="screenshots-title" className={styles.title}>
              {screenshots.title}
            </h2>
            <p className={styles.subtitle}>{screenshots.subtitle}</p>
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
              id="galeri-tampilan"
              ref={trackRef}
              className={styles.track}
              aria-label={screenshots.listLabel}
              onScroll={handleScroll}
            >
              {GALLERY.map((item) => (
                <GalleryItem key={item.id} item={item} />
              ))}
            </ul>

            {!desktop && (
              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.control}
                  aria-label="Tampilan sebelumnya"
                  aria-controls="galeri-tampilan"
                  disabled={active === 0}
                  onClick={() => goTo(active - 1)}
                  onKeyDown={handleKeyDown}
                >
                  <span aria-hidden="true">←</span>
                </button>
                <p className={styles.status} aria-live="polite">
                  {active + 1} / {GALLERY.length}
                </p>
                <button
                  type="button"
                  className={styles.control}
                  aria-label="Tampilan berikutnya"
                  aria-controls="galeri-tampilan"
                  disabled={active === lastIndex}
                  onClick={() => goTo(active + 1)}
                  onKeyDown={handleKeyDown}
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            )}
            <p className="visually-hidden">
              {`Tampilan ${active + 1} dari ${GALLERY.length}`}
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
