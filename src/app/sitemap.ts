import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

const ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/features", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/download", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/screenshots", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/documentation", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/documentation/installation", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/documentation/getting-started", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/documentation/typing", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/documentation/voice-typing", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/documentation/keyboard-shortcuts", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/changelog", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/roadmap", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/faq", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/support", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
  { path: "/community", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/contribute", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/license", priority: 0.5, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE.url}${route.path}`,
    lastModified: SITE.releaseDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
