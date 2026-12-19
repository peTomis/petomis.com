import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations"

export const fetchTranslations = (locale: string, keys: string[]) =>
  serverSideTranslations(locale, keys, null, ["en-US", "it-IT"])
