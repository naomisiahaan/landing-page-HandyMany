import { CONFIG } from "../config.js";

/**
 * Adaptor analitik yang aman. Tidak pernah memuat skrip sendiri dan tidak melempar error
 * bila fungsi global belum ada. Tidak mengirim data pribadi.
 * @param {string} name
 * @param {Record<string, string | number | boolean>} [props]
 */
export function trackEvent(name, props) {
  if (typeof window === "undefined") return;
  try {
    if (CONFIG.ANALYTICS === "plausible") {
      window.plausible?.(name, { props: props ?? {} });
    } else if (CONFIG.ANALYTICS === "ga4") {
      window.gtag?.("event", name, props ?? {});
    }
  } catch {
    // Analitik tidak boleh mengganggu navigasi.
  }
}
