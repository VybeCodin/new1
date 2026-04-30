import type { MetadataRoute } from "next";

const baseUrl = "https://sobytes.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/projects",
    "/services",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
