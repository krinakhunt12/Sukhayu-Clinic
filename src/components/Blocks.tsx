import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Scene from "./Scene";
import { site } from "@/data/site";
import { careSteps, insurers, whyUs } from "@/data/extra";

export function CtaBand({ title = "Ready to take care of your health?", text = "Book a visit in under a minute - we'll confirm shortly." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-navy-dark to-brand-dark text-white">
      <div className="par absolute -left-10 -top-10 hex h-48 w-48 bg-white/5" />
      <div className="container-site relative grid items-center gap-6 py-14 md:grid-cols-[1fr_auto]">
        <Reveal variant="left">
          <h2 className="text-3xl font-light">{title}</h2>
          <p className="mt-2 text-white/80">{text}</p>
        </Reveal>
        <Reveal variant="right" className="flex flex-wrap gap-3">
          <Link href="/appointment" className="btn btn-accent">Book Appointment <ArrowRight className="h-4 w-4" /></Link>
          <a href={site.phoneHref} className="btn btn-outline"><Phone className="h-4 w-4" />{site.phone}</a>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="container-site py-20">
      <SectionTitle center eyebrow="Why choose us" title="Care that feels different" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyUs.map((w, i) => (
          <Reveal key={w.t} variant="flip" delay={i * 90} className="group text-center">
            <span className="hex pulse-ring mx-auto grid h-24 w-24 place-items-center bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white"><Icon name={w.icon} className="relative z-10 h-9 w-9" strokeWidth={1.3} /></span>
            <h3 className="mt-5 text-lg font-medium">{w.t}</h3><p className="mt-2 text-sm text-muted">{w.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CareSteps({ dark = false }: { dark?: boolean }) {
  return (
    <section className={dark ? "bg-soft py-20" : "py-20"}>
      <div className="container-site">
        <SectionTitle center eyebrow="How it works" title="Your care journey in four steps" />
        <div className="relative grid gap-8 md:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-8 hidden border-t-2 border-dashed border-brand/40 md:block" />
          {careSteps.map((s, i) => (
            <Reveal key={s.t} variant="up" delay={i * 140} className="relative text-center">
              <span className="hex mx-auto grid h-16 w-16 place-items-center bg-navy text-2xl font-light text-white">{i + 1}</span>
              <h3 className="mt-4 text-lg font-medium">{s.t}</h3><p className="mx-auto mt-1 max-w-[14rem] text-sm text-muted">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InsurerMarquee() {
  const list = [...insurers, ...insurers];
  return (
    <section className="overflow-hidden border-y border-slate-200 bg-white py-6" aria-label="Accepted insurance providers">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[.3em] text-muted">Cashless treatment with leading insurers</p>
      <div className="marquee">
        {list.map((n, i) => <span key={i} className="mx-8 whitespace-nowrap text-2xl font-light text-slate-300 transition hover:text-brand">{n}</span>)}
      </div>
    </section>
  );
}

export function AuthorCard({ name = "Sukhayu Editorial Team" }: { name?: string }) {
  return (
    <div className="flex items-center gap-4 bg-soft p-5">
      <div className="hex h-16 w-16 shrink-0 overflow-hidden"><Scene name="doctor" slug="dr-aarav-mehta" hue={205} /></div>
      <div><p className="text-xs uppercase tracking-widest text-muted">Written by</p><p className="font-medium">{name}</p></div>
    </div>
  );
}

import { MapPin, Quote as QuoteIcon } from "lucide-react";
import { branches } from "@/data/extra";

export function Branches() {
  return (
    <section className="container-site py-20">
      <SectionTitle eyebrow="Our locations" title="Find a clinic near you" text="Three neighbourhood clinics across Ahmedabad, one shared patient record." />
      <div className="grid gap-6 md:grid-cols-3">
        {branches.map((b, i) => (
          <Reveal key={b.name} variant="up" delay={i * 110} className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_20px_-4px_rgba(18,63,60,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-8px_rgba(18,63,60,0.14)]">
            <div className="img-zoom aspect-[16/9] overflow-hidden bg-brand-light/40"><Scene name={b.scene} hue={b.hue} label={b.name} /></div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-navy transition group-hover:text-brand">{b.name}</h3>
              <p className="mt-2 flex gap-2 text-sm text-muted"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{b.address}</p>
              <p className="mt-1 text-sm text-muted">{b.hours} · {b.phone}</p>
              <div className="mt-4 flex flex-wrap gap-2">{b.tags.map((t) => <span key={t} className="pill bg-brand-light px-3 py-1 text-xs font-medium text-brand-dark">{t}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function DirectorNote() {
  return (
    <section className="bg-soft py-20">
      <div className="container-site grid items-center gap-12 md:grid-cols-[18rem_1fr]">
        <Reveal variant="left" className="mx-auto w-64 md:w-full"><div className="hex aspect-square overflow-hidden shadow-2xl ring-4 ring-white"><Scene name="doctor" slug="dr-aarav-mehta" hue={165} /></div></Reveal>
        <Reveal variant="right">
          <QuoteIcon className="h-10 w-10 text-accent" />
          <p className="font-display mt-3 text-2xl font-light leading-snug text-navy md:text-3xl">We built {site.name} for the way we would want our own families treated - unhurried, honest and close to home.</p>
          <p className="mt-5 font-semibold text-navy">Dr. Aarav Mehta</p><p className="text-sm text-muted">Founder & Medical Director</p>
        </Reveal>
      </div>
    </section>
  );
}
