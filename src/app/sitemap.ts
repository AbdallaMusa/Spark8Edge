import type { MetadataRoute } from "next";
import { routes, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const { home, training, talent, partnerships, about, contact, brief } = routes;
  return [home, training, talent, partnerships, about, contact, brief].map(path => ({
    url: new URL(path, siteConfig.url).href,
  }));
}
