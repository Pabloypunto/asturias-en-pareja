import type { MetadataRoute } from "next";

const siteUrl = "https://asturias-en-pareja.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/4-dias-en-asturias-en-pareja/`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/fin-de-semana-en-asturias-en-pareja/`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/planes-en-pareja-en-asturias/`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/nuestra-mirada/`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/politica-de-cookies/`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
