/**
 * Satu-satunya berkas konfigurasi pemilik.
 * Ganti nilai GANTI-DOMAIN sebelum menerbitkan situs.
 */
export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf2VKQBnXsM-mWEwgbQX79T1T_BN2M1I5Fa7ZP8dz-UsNHelg/viewform";

export const CONFIG = {
  CTA_URL: "https://docs.google.com/forms/d/e/1FAIpQLSf2VKQBnXsM-mWEwgbQX79T1T_BN2M1I5Fa7ZP8dz-UsNHelg/viewform",
  CTA_TEKNISI_URL: "https://docs.google.com/forms/d/e/1FAIpQLSf2VKQBnXsM-mWEwgbQX79T1T_BN2M1I5Fa7ZP8dz-UsNHelg/viewform",
  UNDUH_URL: "https://docs.google.com/forms/d/e/1FAIpQLSf2VKQBnXsM-mWEwgbQX79T1T_BN2M1I5Fa7ZP8dz-UsNHelg/viewform",
  GOOGLE_FORM_URL: "https://docs.google.com/forms/d/e/1FAIpQLSf2VKQBnXsM-mWEwgbQX79T1T_BN2M1I5Fa7ZP8dz-UsNHelg/viewform",
  FORM_ENTRY_SUMBER: null,
  FORM_ENTRY_PERAN: "entry.664295309",
  PERAN_PELANGGAN: "Pengguna Jasa",
  PERAN_TEKNISI: "Teknisi/Penyedia Jasa",
  ANALYTICS: "none",
  SITE_URL: "https://GANTI-DOMAIN.my.id",
  KONTAK_WHATSAPP: null,
  KONTAK_EMAIL: null,
};

const PLACEHOLDER_KEYS = ["SITE_URL"];

export function buildGoogleFormUrl(role, config = CONFIG) {
  const raw = String(config.GOOGLE_FORM_URL ?? "").trim();
  if (!raw || raw.toUpperCase().includes("GANTI")) return "";

  try {
    const url = new URL(raw);
    const entry = String(config.FORM_ENTRY_PERAN ?? "").trim();
    if (entry && role) url.searchParams.set(entry, role);
    return url.toString();
  } catch {
    return "";
  }
}

/**
 * Memperingatkan di konsol HANYA saat mode dev bila masih ada placeholder.
 * @param {Partial<typeof CONFIG>} [config]
 */
export function warnIfPlaceholders(config = CONFIG) {
  if (!import.meta.env?.DEV) return;
  const pending = PLACEHOLDER_KEYS.filter((key) =>
    String(config[key] ?? "").includes("GANTI"),
  );
  if (pending.length > 0 && typeof console !== "undefined") {
    console.warn(
      `[HandyMany] Variabel config masih placeholder: ${pending.join(", ")}. Ganti di src/config.js sebelum rilis.`,
    );
  }
}
