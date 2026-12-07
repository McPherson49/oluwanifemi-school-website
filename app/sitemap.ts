import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";
import { gallery, images } from "@/lib/photos";

const priority: Record<string, number> = { "/": 1, "/admissions": 0.9, "/about": 0.8, "/academics": 0.8, "/contact": 0.7, "/gallery": 0.6 };

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((n) => ({
    url: `${site.url}${n.href === "/" ? "/" : `${n.href}/`}`,
    changeFrequency: n.href === "/admissions" || n.href === "/gallery" ? "weekly" : "monthly",
    priority: priority[n.href] ?? 0.5,
    images:
      n.href === "/gallery"
        ? gallery.map((g) => `${site.url}${g.src}`)
        : n.href === "/"
          ? [`${site.url}${images.hero.src}`]
          : undefined,
  }));
}

export const dynamic = "force-static";
