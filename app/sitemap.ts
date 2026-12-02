import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://anempty.com",
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://anempty.com/resume",
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
