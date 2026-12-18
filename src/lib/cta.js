import { CONFIG } from "../config.js";

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

const MAX_VALUE_LENGTH = 100;

/**
 * Membersihkan satu nilai UTM: buang karakter kontrol/kutip, trim, batasi 100 karakter.
 * @param {unknown} value
 * @returns {string}
 */
export function sanitizeUtmValue(value) {
  if (typeof value !== "string") return "";
  const blocked = new Set(["<", ">", '"', "'"]);
  return Array.from(value)
    .filter((char) => {
      const code = char.charCodeAt(0);
      return code > 0x1f && code !== 0x7f && !blocked.has(char);
    })
    .join("")
    .trim()
    .slice(0, MAX_VALUE_LENGTH);
}

/**
 * Membaca hanya lima kunci UTM yang diizinkan dari query string.
 * @param {string} [search] query string (mis. "?utm_source=ig"); default window.location.search
 * @returns {Record<string, string>}
 */
export function getUtmParams(search) {
  const source =
    typeof search === "string"
      ? search
      : typeof window !== "undefined"
        ? window.location.search
        : "";
  const params = new URLSearchParams(source);
  /** @type {Record<string, string>} */
  const result = {};
  for (const key of UTM_KEYS) {
    const clean = sanitizeUtmValue(params.get(key) ?? "");
    if (clean) result[key] = clean;
  }
  return result;
}

/**
 * @typedef {Object} BuildCtaOptions
 * @property {string} [peran] peran yang dikirim (mis. "Teknisi"); bila kosong tidak ditambahkan
 * @property {Partial<typeof CONFIG>} [config] untuk pengujian; default CONFIG
 * @property {string} [search] untuk pengujian; default window.location.search
 */

/**
 * Menyusun URL CTA: mempertahankan parameter base, meneruskan UTM yang diizinkan,
 * memetakan ke kolom prefill Google Form bila FORM_ENTRY_* terisi.
 * URL tidak valid dikembalikan apa adanya tanpa melempar error.
 * @param {string} base
 * @param {BuildCtaOptions} [options]
 * @returns {string}
 */
export function buildCtaUrl(base, options = {}) {
  const { peran, config = CONFIG, search } = options;
  if (!base) return base;
  let url;
  let relativePath = null;
  try {
    url = new URL(base);
  } catch {
    if (/\s/.test(base)) return base;
    const fallback =
      typeof window !== "undefined" && window.location?.href
        ? window.location.href
        : "http://localhost/";
    try {
      url = new URL(base, fallback);
      relativePath = base.split(/[?#]/, 1)[0];
    } catch {
      return base;
    }
  }

  const utm = getUtmParams(search);
  const params = url.searchParams;

  const isRelative = relativePath !== null;

  for (const key of UTM_KEYS) {
    if (!(key in utm)) continue;
    if (key === "utm_source" && config.FORM_ENTRY_SUMBER && !isRelative) {
      params.set(config.FORM_ENTRY_SUMBER, utm[key]);
    } else {
      params.set(key, utm[key]);
    }
  }

  if (config.FORM_ENTRY_SUMBER && !isRelative) {
    params.set(config.FORM_ENTRY_SUMBER, utm.utm_source || "langsung");
  }

  if (peran) {
    const cleanPeran = sanitizeUtmValue(String(peran));
    if (cleanPeran) {
      if (config.FORM_ENTRY_PERAN && !isRelative) {
        params.set(config.FORM_ENTRY_PERAN, cleanPeran);
      } else {
        params.set("peran", cleanPeran);
      }
    }
  }

  if (relativePath !== null) {
    return `${relativePath}${url.search}${url.hash}`;
  }
  return url.toString();
}
