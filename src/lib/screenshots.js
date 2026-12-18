import { SCREENSHOT_AVAILABILITY } from "../screenshot-manifest.js";

/**
 * @param {string} id
 * @param {Record<string, string | null>} [availability]
 * @returns {"webp" | "png" | "svg" | null}
 */
export function availableExtension(id, availability = SCREENSHOT_AVAILABILITY) {
  const ext = availability?.[id];
  return ext === "webp" || ext === "png" || ext === "svg" ? ext : null;
}

/**
 * @param {string} id
 * @param {"webp" | "png" | "svg"} ext
 * @returns {string}
 */
export function screenshotSrc(id, ext) {
  return `${import.meta.env.BASE_URL}assets/screens/${id}.${ext}`;
}

/**
 * @param {string} file
 * @returns {string}
 */
export function assetSrc(file) {
  return `${import.meta.env.BASE_URL}${file}`;
}
