/**
 * Pembungkus konten: lebar maks 1200px, tengah, padding horizontal responsif (.container di base.css).
 * @param {{ children: React.ReactNode, className?: string }} props
 */
export default function Container({ children, className }) {
  const classes = className ? `container ${className}` : "container";
  return <div className={classes}>{children}</div>;
}
