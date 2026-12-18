import styles from "./StepCard.module.css";

/**
 * @param {Object} props
 * @param {number} props.index urutan mulai 0 (ditampilkan sebagai angka 1..3, disembunyikan dari SR)
 * @param {() => React.ReactElement} props.icon komponen ikon dekoratif langkah
 * @param {string} props.title
 * @param {string} props.description
 */
export default function StepCard({ index, icon: Icon, title, description }) {
  return (
    <li className={styles.item}>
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
