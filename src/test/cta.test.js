import { describe, expect, it } from "vitest";
import {
  buildCtaUrl,
  getUtmParams,
  sanitizeUtmValue,
  UTM_KEYS,
} from "../lib/cta.js";
import { CONFIG } from "../config.js";

const BASE = "https://forms.gle/GANTI_INI";

describe("getUtmParams", () => {
  it("hanya mengambil lima kunci UTM yang diizinkan", () => {
    const search =
      "?utm_source=ig&utm_medium=ads&utm_campaign=launch&utm_content=hero&utm_term=batam&email=a%40b.c&peran=Teknisi";
    expect(getUtmParams(search)).toEqual({
      utm_source: "ig",
      utm_medium: "ads",
      utm_campaign: "launch",
      utm_content: "hero",
      utm_term: "batam",
    });
    expect(UTM_KEYS).toHaveLength(5);
  });

  it("mengabaikan nilai kosong dan membatasi panjang 100 karakter", () => {
    const long = "x".repeat(150);
    const params = getUtmParams(
      `?utm_source=&utm_medium=${long}&utm_campaign=${encodeURIComponent('<b>"bad"</b>')}`,
    );
    expect(params.utm_source).toBeUndefined();
    expect(params.utm_medium).toHaveLength(100);
    expect(params.utm_campaign).toBe("bbad/b");
  });
});

describe("sanitizeUtmValue", () => {
  it("membuang karakter kontrol, kutip, kurung sudut, dan spasi tepi", () => {
    expect(sanitizeUtmValue('  <script>"x"</script>\u0000  ')).toBe(
      "scriptx/script",
    );
    expect(sanitizeUtmValue(null)).toBe("");
    expect(sanitizeUtmValue("a".repeat(101))).toHaveLength(100);
  });
});

describe("buildCtaUrl", () => {
  it("meneruskan UTM yang diizinkan, mengabaikan kunci lain", () => {
    const url = new URL(
      buildCtaUrl(BASE, {
        search:
          "?utm_source=ig&utm_medium=ads&utm_campaign=launch&utm_content=hero&utm_term=batam&email=a%40b.c&foo=bar",
      }),
    );
    expect(url.searchParams.get("utm_source")).toBe("ig");
    expect(url.searchParams.get("utm_medium")).toBe("ads");
    expect(url.searchParams.get("utm_campaign")).toBe("launch");
    expect(url.searchParams.get("utm_content")).toBe("hero");
    expect(url.searchParams.get("utm_term")).toBe("batam");
    expect(url.searchParams.get("email")).toBeNull();
    expect(url.searchParams.get("foo")).toBeNull();
  });

  it("mempertahankan parameter yang sudah ada di base", () => {
    const url = new URL(
      buildCtaUrl(`${BASE}?usp=sf_link&existing=1`, {
        search: "?utm_source=ig",
      }),
    );
    expect(url.searchParams.get("usp")).toBe("sf_link");
    expect(url.searchParams.get("existing")).toBe("1");
    expect(url.searchParams.get("utm_source")).toBe("ig");
  });

  it("menambahkan parameter peran polos bila FORM_ENTRY_PERAN null", () => {
    const url = new URL(
      buildCtaUrl(BASE, { peran: "Teknisi", search: "?utm_source=ig" }),
    );
    expect(url.searchParams.get("peran")).toBe("Teknisi");
    expect(url.searchParams.get("utm_source")).toBe("ig");
  });

  it("memetakan ke FORM_ENTRY_SUMBER dan FORM_ENTRY_PERAN bila diisi", () => {
    const config = {
      ...CONFIG,
      FORM_ENTRY_SUMBER: "entry.111",
      FORM_ENTRY_PERAN: "entry.222",
    };
    const url = new URL(
      buildCtaUrl(BASE, {
        peran: "Teknisi",
        search: "?utm_source=ig&utm_medium=ads",
        config,
      }),
    );
    expect(url.searchParams.get("entry.111")).toBe("ig");
    expect(url.searchParams.get("entry.222")).toBe("Teknisi");
    expect(url.searchParams.get("utm_source")).toBeNull();
    expect(url.searchParams.get("utm_medium")).toBe("ads");
    expect(url.searchParams.get("peran")).toBeNull();
  });

  it("menulis 'langsung' ke FORM_ENTRY_SUMBER bila utm_source kosong", () => {
    const config = { ...CONFIG, FORM_ENTRY_SUMBER: "entry.111" };
    const url = new URL(
      buildCtaUrl(BASE, { search: "?utm_medium=ads", config }),
    );
    expect(url.searchParams.get("entry.111")).toBe("langsung");
    expect(url.searchParams.get("utm_medium")).toBe("ads");
  });

  it("mengembalikan base apa adanya untuk URL tidak valid tanpa error", () => {
    expect(buildCtaUrl("bukan url", { search: "?utm_source=ig" })).toBe(
      "bukan url",
    );
    expect(buildCtaUrl("", { search: "?utm_source=ig" })).toBe("");
  });

  it("tidak error dan tetap berfungsi dengan URL placeholder", () => {
    expect(() =>
      buildCtaUrl("https://forms.gle/GANTI_INI", {
        peran: "Teknisi",
        search: "?utm_source=ig",
      }),
    ).not.toThrow();
    const url = new URL(
      buildCtaUrl("https://forms.gle/GANTI_INI", {
        peran: "Teknisi",
        search: "?utm_source=ig",
      }),
    );
    expect(url.pathname).toBe("/GANTI_INI");
    expect(url.searchParams.get("peran")).toBe("Teknisi");
  });

  it("menghitung UTM dari window.location.search bila search tidak diberikan", () => {
    window.history.replaceState({}, "", "/?utm_source=ig&utm_campaign=launch");
    try {
      const url = new URL(buildCtaUrl(BASE));
      expect(url.searchParams.get("utm_source")).toBe("ig");
      expect(url.searchParams.get("utm_campaign")).toBe("launch");
    } finally {
      window.history.replaceState({}, "", "/");
    }
  });

  it("tidak menambah parameter apa pun bila tidak ada UTM dan peran", () => {
    expect(buildCtaUrl(BASE, { search: "" })).toBe(BASE);
  });
});
