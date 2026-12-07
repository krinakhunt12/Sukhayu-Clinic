import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Icon from "./Icon";
import Scene from "./Scene";
import Tilt from "./Tilt";
import { Department, Doctor, Post, formatDate, departments } from "@/data/site";
import { categoryScene, deptScene } from "@/data/extra";

export function DepartmentCard({ d }: { d: Department }) {
  return (
    <Tilt>
      <Link href={`/departments/${d.slug}`} className="group block overflow-hidden border border-slate-200 bg-white transition hover:border-brand hover:shadow-xl">
        <div className="img-zoom relative aspect-[16/10] overflow-hidden"><Scene name={deptScene[d.slug]} hue={d.hue} label={d.name} /></div>
        <div className="relative px-6 pb-6 pt-9">
          <span className="hex absolute -top-8 left-6 grid h-14 w-14 place-items-center bg-brand text-white shadow-lg transition group-hover:bg-navy"><Icon name={d.icon} className="h-6 w-6" /></span>
          <h3 className="text-xl font-medium">{d.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{d.short}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1.5" /></span>
        </div>
      </Link>
    </Tilt>
  );
}

export function DoctorCard({ d }: { d: Doctor }) {
  const dept = departments.find((x) => x.slug === d.dept);
  return (
    <Tilt>
      <Link href={`/doctors/${d.slug}`} className="group block overflow-hidden bg-white shadow-sm transition hover:shadow-xl">
        <div className="img-zoom relative aspect-[4/4.3] overflow-hidden">
          <Scene name="doctor" slug={d.slug} hue={d.hue} label={d.name} />
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-navy/90 py-3 text-xs font-semibold uppercase tracking-widest text-white transition group-hover:translate-y-0">View profile <ArrowRight className="h-3.5 w-3.5" /></span>
        </div>
        <div className="border-t-2 border-brand p-5">
          <h3 className="text-lg font-medium group-hover:text-brand">{d.name}</h3>
          <p className="text-sm text-muted">{d.role}</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-brand">{dept?.name} · {d.exp} yrs</p>
        </div>
      </Link>
    </Tilt>
  );
}

export function PostCard({ p, wide = false }: { p: Post; wide?: boolean }) {
  return (
    <Link href={`/blog/${p.slug}`} className={`group block overflow-hidden border border-slate-200 bg-white transition hover:shadow-xl ${wide ? "md:grid md:grid-cols-2" : ""}`}>
      <div className={`img-zoom relative overflow-hidden ${wide ? "min-h-64" : "aspect-[16/10]"}`}>
        <Scene name={categoryScene[p.category] ?? "building"} hue={p.hue} label={p.title} />
        <span className="absolute left-4 top-4 bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">{p.category}</span>
      </div>
      <div className="p-6 md:p-8">
        <div className="mb-2 flex items-center gap-3 text-xs uppercase tracking-wider text-muted"><span>{formatDate(p.date)}</span><span>·</span><span>{p.readTime}</span></div>
        <h3 className={`font-medium leading-snug group-hover:text-brand ${wide ? "text-3xl font-light" : "text-xl"}`}>{p.title}</h3>
        <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1.5" /></span>
      </div>
    </Link>
  );
}
