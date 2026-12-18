import styles from "./ServiceCard.module.css";

/**
 * @param {Object} props
 * @param {() => React.ReactElement} props.icon komponen ikon dekoratif
 * @param {string} props.label
 */
export default function ServiceCard({ icon: Icon, label }) {
  return (
    <li className={styles.card}>
      <span className={styles.iconBox}>
        <Icon />
      </span>
      <span className={styles.label}>{label}</span>
    </li>
  );
}
