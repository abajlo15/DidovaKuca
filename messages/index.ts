import type { Locale } from "@/lib/i18n/locales";
import type { Messages } from "./types";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { hr } from "./hr";
import { it } from "./it";
import { pl } from "./pl";

const messagesByLocale: Record<Locale, Messages> = {
  hr,
  en,
  de,
  it,
  fr,
  es,
  pl,
};

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale];
}
