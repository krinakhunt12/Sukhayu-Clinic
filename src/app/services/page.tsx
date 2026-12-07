import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import Scene from "@/components/Scene";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { CareSteps, CtaBand } from "@/components/Blocks";
import { departments } from "@/data/site";
import { deptScene } from "@/data/extra";

export const metadata: Metadata = { title: "Services" };

const extras = [
  { icon: "ambulance", t: "24/7 Emergency", d: "Round-the-clock emergency response and ambulance coordination." },
  { icon: "microscope", t: "Home Sample Collection", d: "Blood and urine sampling at your doorstep, reports online." },
  { icon: "shield", t: "Cashless Insurance", d: "Direct billing with major health insurance providers." },
  { icon: "calendar", t: "Teleconsultation", d: "Video consults for follow-ups and second opinions." },
];

export default function Services() {
  return (
    <>
      <PageHero title="Our Services" crumbs={[{ label: "Services" }]} subtitle="Comprehensive outpatient care, diagnostics and support." scene="room" hue={195} />
      <section className="container-site py-20">
        <SectionTitle eyebrow="Clinical Services" title="Everything you need, under one roof" />
        <div className="space-y-8">
          {departments.map((d, i) => (
            <Reveal key={d.slug} variant={i % 2 ? "right" : "left"} className={`grid overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:shadow-xl md:grid-cols-[2fr_3fr] ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
              <div className="img-zoom min-h-56 overflow-hidden"><Scene name={deptScene[d.slug]} hue={d.hue} label={d.name} /></div>
              <div className="p-7 md:p-9">
                <div className="flex items-center gap-4"><span className="hex grid h-14 w-14 place-items-center bg-brand-light text-brand"><Icon name={d.icon} className="h-6 w-6" /></span><h3 className="text-2xl font-light">{d.name}</h3></div>
                <p className="mt-4 text-muted">{d.short}</p>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{d.services.map((s) => <li key={s} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" />{s}</li>)}</ul>
                <Link href={`/departments/${d.slug}`} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">Explore department <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CareSteps dark />
      <section className="container-site py-20">
        <SectionTitle center eyebrow="Patient Support" title="Additional services" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {extras.map((e, i) => (
            <Reveal key={e.t} variant="flip" delay={i * 100} className="group bg-soft p-7 text-center transition hover:-translate-y-1 hover:bg-white hover:shadow-xl">
              <span className="hex pulse-ring mx-auto grid h-16 w-16 place-items-center bg-brand text-white"><Icon name={e.icon} className="relative z-10 h-7 w-7" /></span>
              <h3 className="mt-4 text-lg font-medium">{e.t}</h3><p className="mt-2 text-sm text-muted">{e.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
