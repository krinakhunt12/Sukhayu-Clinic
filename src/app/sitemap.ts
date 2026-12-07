import type { MetadataRoute } from "next";
import { departments, doctors, posts, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/facilities", "/services", "/pricing", "/careers", "/departments", "/doctors", "/patient-info", "/emergency", "/events", "/testimonials", "/faq", "/timetable", "/gallery", "/blog", "/contact", "/appointment", "/privacy"];
  const dyn = [...departments.map((d) => `/departments/${d.slug}`), ...doctors.map((d) => `/doctors/${d.slug}`), ...posts.map((p) => `/blog/${p.slug}`)];
  return [...pages, ...dyn].map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
