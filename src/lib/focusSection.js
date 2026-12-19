/**
 * Memindahkan fokus ke judul bagian tujuan setelah klik tautan anchor,
 * tanpa mengubah guliran halus bawaan browser.
 * @param {string} href href anchor, mis. "#layanan"
 */
export function focusAnchorTarget(href) {
  if (typeof document === "undefined") return;
  if (typeof href !== "string" || !href.startsWith("#")) return;
  const id = href.slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  const section = target.matches("section") ? target : target.closest("section") || target;
  const heading = section.querySelector("h1, h2, h3, h4, h5, h6");
  if (!heading) return;
  heading.setAttribute("tabindex", "-1");
  heading.setAttribute("data-scroll-focus", "");
  try {
    heading.focus({ preventScroll: true });
  } catch {
    heading.focus();
  }
}
