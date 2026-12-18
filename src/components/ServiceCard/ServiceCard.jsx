import styles from "./ServiceCard.module.css";

/**
 * @param {Object} props
 * @param {() => React.ReactElement} props.icon komponen ikon dekoratif
 * @param {string} props.label
 * @param {string} props.description
 */
export default function ServiceCard({ icon: Icon, label, description }) {
  return (
    <li className={styles.card} data-reveal-item>
      <span className={styles.iconBox}>
        <Icon />
      </span>
      <span className={styles.label}>{label}</span>
      <p className={styles.description}>{description}</p>
    </li>
  );
}
