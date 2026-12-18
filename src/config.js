/**
 * Satu-satunya berkas konfigurasi pemilik.
 * Ganti nilai GANTI_INI / GANTI-DOMAIN sebelum menerbitkan situs.
 */
export const CONFIG = {
  CTA_URL: "https://forms.gle/GANTI_INI",
  CTA_TEKNISI_URL: "https://forms.gle/GANTI_INI",
  UNDUH_URL: "https://drive.google.com/GANTI_INI",
  FORM_ENTRY_SUMBER: null,
  FORM_ENTRY_PERAN: null,
  PERAN_PELANGGAN: "Pelanggan",
  PERAN_TEKNISI: "Teknisi",
  ANALYTICS: "none",
  SITE_URL: "https://GANTI-DOMAIN.my.id",
  KONTAK_WHATSAPP: null,
  KONTAK_EMAIL: null,
};

const PLACEHOLDER_KEYS = [
  "CTA_URL",
  "CTA_TEKNISI_URL",
  "UNDUH_URL",
  "SITE_URL",
];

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
