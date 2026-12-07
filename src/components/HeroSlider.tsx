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
              <div className="absolute inset-y-0 right-0 hidden w-[52%] items-center justify-center md:flex">
                <div className="relative h-[28rem] w-[28rem] fade-up">
                  <div className="absolute inset-0 hex bg-white/10 ring-1 ring-white/25" />
                  <div className="absolute inset-3 hex overflow-hidden"><Scene name={s.scene} slug={s.slug} hue={s.hue} bare={false} /></div>
                  <div className="float-html absolute -left-6 top-16 flex items-center gap-3 bg-white px-4 py-3 text-ink shadow-xl"><HeartPulse className="h-6 w-6 text-[#ff5d73]" /><div><p className="text-xs text-muted">Heart rate</p><p className="font-semibold">72 bpm</p></div></div>
                  <div className="float-html-2 absolute -right-2 bottom-24 flex items-center gap-3 bg-white px-4 py-3 text-ink shadow-xl"><Star className="h-6 w-6 fill-[#ffb400] text-[#ffb400]" /><div><p className="text-xs text-muted">Patient rating</p><p className="font-semibold">4.9 / 5</p></div></div>
                  <div className="float-html absolute bottom-6 left-2 flex items-center gap-2 bg-navy px-4 py-2.5 text-sm shadow-xl"><ShieldCheck className="h-4 w-4 text-brand" />{s.chip}</div>
                </div>
              </div>
            )}
            <div className="container-site relative flex h-full flex-col justify-center pb-24 md:max-w-none">
              <div className="max-w-xl" key={on ? `a${i}` : `b${idx}`}>
                {on && <>
                  <h2 className="fade-up text-5xl font-semibold leading-tight md:text-7xl">{s.a}<br /><span className="font-light">{s.b}</span></h2>
                  <p className="fade-up mt-5 max-w-lg text-xl text-white/90" style={{ animationDelay: ".2s" }}>{s.text}</p>
                  <div className="fade-up mt-8" style={{ animationDelay: ".4s" }}><Link href={s.cta[1]} className="btn btn-accent">{s.cta[0]}</Link></div>
                </>}
              </div>
            </div>
          </div>
        );
      })}
      <div className="container-site absolute inset-x-0 bottom-24 z-10 flex items-center gap-3 md:bottom-28">
        <button onClick={() => go(i - 1)} aria-label="Previous slide" className="grid h-10 w-10 place-items-center border border-white/50 hover:bg-white hover:text-navy"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={() => go(i + 1)} aria-label="Next slide" className="grid h-10 w-10 place-items-center border border-white/50 hover:bg-white hover:text-navy"><ChevronRight className="h-5 w-5" /></button>
        <div className="ml-3 flex gap-2">{slides.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className="relative h-1 w-12 overflow-hidden bg-white/30">
            {n === i && <span key={i} className="absolute inset-0 origin-left bg-white" style={{ animation: "lineProg 7s linear forwards" }} />}
            {n < i && <span className="absolute inset-0 bg-white" />}
          </button>))}
        </div>
      </div>
      <style>{`@keyframes lineProg{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </section>
  );
}
