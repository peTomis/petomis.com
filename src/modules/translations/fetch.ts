import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations"

/** Loads the page's namespaces for `locale` and its fallback (en-US) only:
 * switching language fetches the other page's props, so the other locale
 * never needs to ship with this one. */
export const fetchTranslations = (locale: string, namespaces: string[]) =>
  serverSideTranslations(locale, namespaces)
