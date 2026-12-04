import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/site.config";

const ROUTES = ["/", "/marketing", "/marketing/start", "/music-videos", "/music-videos/start", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return ROUTES.map((path) => ({
    url: new URL(path, base).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.endsWith("/start") ? 0.6 : 0.8,
  }));
}
