import styles from "./Button.module.css";

/**
 * @typedef {Object} ButtonProps
 * @property {string} href tujuan tautan (selalu <a>, bukan <button>)
 * @property {"primary" | "secondary" | "inverse"} [variant]
 * @property {"md" | "sm"} [size]
 * @property {boolean} [fullWidth]
 * @property {string} [className]
 * @property {React.ReactNode} children
 * @property {React.MouseEventHandler<HTMLAnchorElement>} [onClick]
 * @property {string} [target]
 * @property {string} [rel]
 * @property {string} [ariaLabel]
 */

/**
 * Tombol CTA berbasis tautan.
 * @param {ButtonProps & React.AnchorHTMLAttributes<HTMLAnchorElement>} props
 */
export default function Button({
  href,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  children,
  onClick,
  target,
  rel,
  ariaLabel,
  ...rest
}) {
  const classes = [
    styles.button,
    styles[variant],
    size === "sm" ? styles.small : "",
    fullWidth ? styles.fullWidth : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href == null) {
    return (
      <button
        type={type}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        {...rest}
      >
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      target={target}
      rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
    </a>
  );
}
