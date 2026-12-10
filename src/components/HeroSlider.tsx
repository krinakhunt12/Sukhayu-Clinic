"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, HeartPulse, ShieldCheck, Star } from "lucide-react";
import Scene, { type SceneName } from "./Scene";

const slides: { a: string; b: string; text: string; scene: SceneName; slug?: string; hue: number; cta: [string, string]; chip: string }[] = [
  { a: "Your Health,", b: "Our Priority", text: "Modern multi-specialty care with doctors who listen - under one roof.", scene: "doctor", slug: "dr-aarav-mehta", hue: 172, cta: ["Book Appointment", "/appointment"], chip: "Certified specialists" },
  { a: "Show Your Schedule", b: "With Timetable", text: "Organize and visualize your week with our built-in doctors' timetable.", scene: "calendar", hue: 188, cta: ["View Timetable", "/timetable"], chip: "Live availability" },
  { a: "Leading Care for", b: "Mom and Baby", text: "Our Family Birth Center offers comfort, safety and compassion at every stage.", scene: "family", hue: 158, cta: ["Maternity Care", "/departments/gynecology"], chip: "1,900 births a year" },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((p) => (p + 1) % slides.length), 7000); return () => clearInterval(t); }, [i]);
  const go = (n: number) => setI((n + slides.length) % slides.length);
  return (
    <section className="relative h-[36rem] overflow-hidden text-white md:h-[40rem]" aria-roledescription="carousel">
      {slides.map((s, idx) => {
        const on = idx === i;
        return (
          <div key={idx} aria-hidden={!on} className={`absolute inset-0 transition-opacity duration-1000 ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
            style={{ background: `linear-gradient(110deg, hsl(${s.hue} 62% 14%) 0%, hsl(${s.hue} 55% 24%) 55%, hsl(${s.hue + 8} 48% 36%) 100%)` }}>
            <div className="par absolute -right-24 top-6 hex h-[32rem] w-[32rem] bg-white/10" />
            <div className="par absolute right-1/3 bottom-0 hex h-56 w-56 bg-white/10" />
            <div className="float-html-2 absolute left-[48%] top-20 hex h-12 w-12 bg-white/20" />
            {on && (
              <div className="absolute inset-y-0 right-0 hidden w-[50%] items-center justify-center md:flex">
                <div className="relative h-[27rem] w-[27rem] fade-up">
                  <div className="absolute inset-0 hex bg-white/15 ring-1 ring-white/30 backdrop-blur-sm" />
                  <div className="absolute inset-3 hex overflow-hidden shadow-2xl ring-2 ring-white/40"><Scene name={s.scene} slug={s.slug} hue={s.hue} bare={false} className="ken-burns" /></div>
                  <div className="float-html absolute -left-8 top-14 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-ink shadow-xl ring-1 ring-black/5 backdrop-blur-md"><HeartPulse className="h-6 w-6 text-[#ff5d73]" /><div><p className="text-[11px] font-medium uppercase tracking-wider text-muted">Heart rate</p><p className="font-semibold text-navy">72 bpm</p></div></div>
                  <div className="float-html-2 absolute -right-4 bottom-24 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-ink shadow-xl ring-1 ring-black/5 backdrop-blur-md"><Star className="h-6 w-6 fill-[#ffb400] text-[#ffb400]" /><div><p className="text-[11px] font-medium uppercase tracking-wider text-muted">Patient rating</p><p className="font-semibold text-navy">4.9 / 5</p></div></div>
                  <div className="float-html absolute bottom-5 left-2 flex items-center gap-2 rounded-full bg-navy/95 px-4 py-2 text-sm font-medium shadow-xl ring-1 ring-white/15 backdrop-blur-md"><ShieldCheck className="h-4 w-4 text-brand" />{s.chip}</div>
                </div>
              </div>
            )}
            <div className="container-site relative flex h-full flex-col justify-center pb-24 md:max-w-none">
              <div className="max-w-xl" key={on ? `a${i}` : `b${idx}`}>
                {on && <>
                  <span className="fade-up mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-brand-light ring-1 ring-white/20 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {s.chip}
                  </span>
                  <h2 className="fade-up text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">{s.a}<br /><span className="font-light text-white/95">{s.b}</span></h2>
                  <p className="fade-up mt-5 max-w-lg text-lg leading-relaxed text-white/85 md:text-xl" style={{ animationDelay: ".2s" }}>{s.text}</p>
                  <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".4s" }}><Link href={s.cta[1]} className="btn btn-accent">{s.cta[0]}</Link></div>
                </>}
              </div>
            </div>
          </div>
        );
      })}
      <div className="container-site absolute inset-x-0 bottom-20 z-10 flex items-center gap-3 md:bottom-24">
        <button onClick={() => go(i - 1)} aria-label="Previous slide" className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-sm transition hover:bg-white hover:text-navy"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={() => go(i + 1)} aria-label="Next slide" className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-sm transition hover:bg-white hover:text-navy"><ChevronRight className="h-5 w-5" /></button>
        <div className="ml-3 flex gap-2">{slides.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className="relative h-1.5 w-12 overflow-hidden rounded-full bg-white/30">
            {n === i && <span key={i} className="absolute inset-0 origin-left rounded-full bg-white" style={{ animation: "lineProg 7s linear forwards" }} />}
            {n < i && <span className="absolute inset-0 rounded-full bg-white" />}
          </button>))}
        </div>
      </div>
      <style>{`@keyframes lineProg{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </section>
  );
}
