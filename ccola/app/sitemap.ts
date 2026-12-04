import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/site.config";

const ROUTES = ["/", "/music-videos", "/music-videos/start", "/marketing", "/marketing/start", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return ROUTES.map((path) => ({
    url: new URL(path, base).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.endsWith("/start") ? 0.6 : 0.8,
  }));
}
