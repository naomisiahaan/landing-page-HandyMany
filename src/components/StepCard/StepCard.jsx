import styles from "./StepCard.module.css";

/**
 * @param {Object} props
 * @param {number} props.index urutan mulai 0 (ditampilkan sebagai angka 1..3, disembunyikan dari SR)
 * @param {() => React.ReactElement} props.icon komponen ikon dekoratif langkah
 * @param {string} props.title
 * @param {string} props.description
 * @param {"bridge"} [props.connector] konektor yang menyeberang ke kelompok berikutnya
 * @param {number} [props.revealDelay] jeda animasi masuk dalam milidetik
 */
export default function StepCard({
  index,
  icon: Icon,
  title,
  description,
  connector,
  revealDelay,
}) {
  const style =
    revealDelay == null ? undefined : { "--reveal-delay": `${revealDelay}ms` };

  return (
    <li
      className={styles.item}
      data-reveal-item
      data-connector={connector}
      style={style}
    >
      <span className={styles.number} aria-hidden="true">
        {index + 1}
      </span>
      <div className={styles.content}>
        <div className={styles.head}>
          <span className={styles.iconBox}>
            <Icon />
          </span>
          <h3 className={styles.title}>{title}</h3>
        </div>
        <p className={styles.description}>{description}</p>
      </div>
    </li>
  );
}
