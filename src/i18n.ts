import type { Lang } from "./content";

const KEY = "lang";

// Zona waktu Indonesia. Situs ini static (tanpa server), jadi lokasi pengunjung
// ditebak dari zona waktu perangkat + bahasa browser, tanpa mengirim IP ke pihak ketiga.
const ID_TIMEZONES = new Set(["Asia/Jakarta", "Asia/Pontianak", "Asia/Makassar", "Asia/Jayapura"]);

export function detectLang(): Lang {
  // 1. Pilihan manual pengunjung selalu menang.
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "id") return saved;
  } catch {
    /* storage diblokir: abaikan */
  }
  // 2. Link langsung ?lang=id / ?lang=en
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "id") return q;
  // 3. Pengunjung dari Indonesia → Bahasa Indonesia, selain itu English.
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (ID_TIMEZONES.has(tz)) return "id";
  } catch {
    /* ignore */
  }
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  if (langs.some((l) => l?.toLowerCase().startsWith("id"))) return "id";
  return "en";
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* ignore */
  }
}
