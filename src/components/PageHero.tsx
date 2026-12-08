import Link from "next/link";
import Scene, { type SceneName } from "./Scene";

export default function PageHero({ title, crumbs = [], subtitle, scene = "building", slug, hue = 205 }: {
  title: string; crumbs?: { label: string; href?: string }[]; subtitle?: string; scene?: SceneName; slug?: string; hue?: number;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-navy-dark via-navy to-brand-dark text-white">
      <div className="par absolute -right-20 -top-24 hex h-96 w-96 bg-white/5" />
      <div className="par absolute left-1/3 top-16 hex h-24 w-24 bg-white/5" />
      <div className="float-html absolute right-[34%] bottom-10 hex h-10 w-10 bg-brand/40" />
      <div className="container-site relative grid items-center gap-8 py-14 md:grid-cols-[1fr_auto] md:py-20">
        <div>
          <h1 className="text-4xl font-light md:text-5xl">
            {title.split(" ").map((w, i) => <span key={i} className="word mr-3" style={{ animationDelay: `${0.1 + i * 0.09}s` }}>{w}</span>)}
          </h1>
          {subtitle && <p className="fade-up mt-3 max-w-2xl text-lg text-white/80" style={{ animationDelay: ".35s" }}>{subtitle}</p>}
          <nav aria-label="Breadcrumb" className="fade-up mt-5 flex flex-wrap items-center gap-2 text-sm text-white/80" style={{ animationDelay: ".45s" }}>
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2"><span>/</span>
                {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              </span>
            ))}
          </nav>
        </div>
        <div className="float-html relative hidden md:block">
          <div className="hex h-60 w-60 overflow-hidden bg-white/10 shadow-2xl ring-4 ring-white/25"><Scene name={scene} slug={slug} hue={hue} /></div>
        </div>
      </div>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-8 w-full" aria-hidden fill="none">
        <path className="ecg" pathLength={1} d="M0 20 H380 L400 6 L420 34 L445 0 L465 26 L480 20 H1200" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
      </svg>
    </section>
  );
}
