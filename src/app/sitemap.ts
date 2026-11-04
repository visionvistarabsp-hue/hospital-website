import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://narayanihospital.info",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}