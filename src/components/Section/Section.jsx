/**
 * Bagian semantik dengan aria-labelledby.
 * @param {Object} props
 * @param {string} props.id
 * @param {string} props.labelledBy id judul bagian
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
export default function Section({ id, labelledBy, className, children }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
