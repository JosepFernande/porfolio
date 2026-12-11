import type { MetadataRoute } from "next";

const BASE_URL = "https://fernandezjosep.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: BASE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/proyectos`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/politica-de-privacidad`, lastModified, priority: 0.2 },
    { url: `${BASE_URL}/terminos-de-servicio`, lastModified, priority: 0.2 },
  ];
}
