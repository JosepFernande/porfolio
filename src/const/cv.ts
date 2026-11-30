/** CV files in /public are per language: -ES and -EN. Anything unknown falls back to ES. */
export function cvHref(locale: string): string {
  return `/CV-Josep-Fernandez-Ortega-${locale === "en" ? "EN" : "ES"}.pdf`;
}
