import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Scene from "@/components/Scene";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import SectionTitle from "@/components/SectionTitle";
import { CtaBand } from "@/components/Blocks";
import { facilities } from "@/data/extra";

export const metadata: Metadata = { title: "Facilities" };

const equipment = ["Digital X-Ray", "2D Echo & Doppler", "Automated Haematology Analyser", "Treadmill Stress Test", "EEG / EMG", "Digital OPG", "Fetal Monitoring (CTG)", "Laser Dermatology"];

export default function Facilities() {
  return (
    <>
      <PageHero title="Our Facilities" crumbs={[{ label: "About", href: "/about" }, { label: "Facilities" }]} subtitle="Modern spaces and equipment designed around comfort and accuracy." scene="building" hue={195} />
      <section className="container-site py-20">
        <SectionTitle eyebrow="Take a tour" title="Designed for calm, built for precision" />
        <div className="space-y-10">
          {facilities.map((f, i) => (
            <Reveal key={f.t} variant={i % 2 ? "right" : "left"} className="grid items-center gap-8 md:grid-cols-2">
              <div className={`img-zoom aspect-[16/10] overflow-hidden shadow-xl ${i % 2 ? "md:order-2" : ""}`}><Scene name={f.scene} hue={f.hue} label={f.t} /></div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-brand">0{i + 1}</p>
                <h3 className="mt-1 text-3xl font-light">{f.t}</h3><p className="mt-3 text-muted">{f.d}</p>
                <ul className="mt-4 space-y-2 text-sm">{f.points.map((p) => <li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" />{p}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle center eyebrow="Technology" title="Equipment we use" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{equipment.map((e, i) => <Reveal key={e} variant="hex" delay={i * 60} className="bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">{e}</Reveal>)}</div>
        </div>
      </section>
      <section className="bg-navy py-12 text-white">
        <div className="container-site grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[[35, "Consultation rooms"], [12, "Beds in day-care"], [3, "Operation theatres"], [24, "Hour pharmacy"]].map(([n, l]) => <Reveal key={String(l)} variant="zoom"><p className="text-4xl font-light"><Counter to={n as number} /></p><p className="mt-1 text-xs uppercase tracking-widest text-white/75">{l}</p></Reveal>)}
        </div>
      </section>
      <CtaBand title="See it for yourself" text="Walk in during opening hours - our front desk will happily show you around." />
    </>
  );
}
