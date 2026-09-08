import { es } from "./es";
import { en } from "./en";
import type { SiteContent } from "./types";
import type { Locale } from "./config";

export const content: Record<Locale, SiteContent> = { es, en };

export function useContent(locale: Locale): SiteContent {
  return content[locale];
}

export * from "./config";
export type { SiteContent } from "./types";
