export const locales = ["es", "en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const languageNames = { es: "Español", en: "English", tr: "Türkçe" };
