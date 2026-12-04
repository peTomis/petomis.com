/**
 * Headline numbers shown in the About section. `key` points to
 * `about.stats.<key>.label` and `about.stats.<key>.context` in the `home`
 * translations.
 */
export const aboutStats = [
  { value: 7, prefix: "", suffix: "+", key: "years" },
  { value: 58, prefix: "", suffix: "k+", key: "bookings" },
  { value: 30, prefix: "", suffix: "×", key: "latency" },
  { value: 30, prefix: "−", suffix: "%", key: "apiRequests" },
] as const
