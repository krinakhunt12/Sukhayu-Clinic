import type { MetadataRoute } from "next";
import { departments, doctors, posts, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const high = new Set(["", "/departments", "/doctors", "/appointment", "/services", "/timetable"]);
  const pages = ["", "/about", "/facilities", "/services", "/pricing", "/careers", "/departments", "/doctors", "/patient-info", "/emergency", "/events", "/testimonials", "/faq", "/timetable", "/gallery", "/blog", "/contact", "/appointment", "/privacy"];
  const dyn = [
    ...departments.map((d) => ({ path: `/departments/${d.slug}`, priority: 0.9, freq: "weekly" as const })),
    ...doctors.map((d) => ({ path: `/doctors/${d.slug}`, priority: 0.85, freq: "weekly" as const })),
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.7, freq: "monthly" as const })),
  ];
  const now = new Date();
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
      changeFrequency: (high.has(p) ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: p === "" ? 1.0 : high.has(p) ? 0.9 : 0.75,
    })),
    ...dyn.map((item) => ({
      url: `${site.url}${item.path}`,
      lastModified: now,
      changeFrequency: item.freq,
      priority: item.priority,
    })),
  ];
}
