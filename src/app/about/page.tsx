import type { Metadata } from "next";
import Link from "next/link";
import { Award, Eye, HeartHandshake, Rocket, ShieldCheck, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import Scene from "@/components/Scene";
import SectionTitle from "@/components/SectionTitle";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import { DoctorCard } from "@/components/Cards";
import { CtaBand, DirectorNote, WhyUs } from "@/components/Blocks";
import { accreditations } from "@/data/extra";
import { doctors, site } from "@/data/site";

export const metadata: Metadata = { title: "About Us" };

const values = [
  { icon: HeartHandshake, t: "Compassion", d: "We treat people, not just conditions, with kindness and respect." },
  { icon: ShieldCheck, t: "Safety", d: "Strict clinical protocols and hygiene standards protect every patient." },
  { icon: Award, t: "Excellence", d: "Continuous training and modern equipment keep our care at its best." },
  { icon: Target, t: "Transparency", d: "Clear explanations and upfront pricing, always." },
];
const milestones = [
  ["2009", "Founded as a 3-doctor family practice", "reception"], ["2014", "Opened diagnostic lab and radiology suite", "lab"],
  ["2019", "Launched the Family Birth Center", "family"], ["2024", "Expanded to 8 specialist departments", "building"],
] as const;

export default function About() {
  return (
    <>
      <PageHero title="About Us" crumbs={[{ label: "About" }]} subtitle="Care built around families, since 2009." scene="building" />

      <section className="container-site grid gap-14 py-20 md:grid-cols-2 md:items-center">
        <Reveal variant="left" className="relative">
          <div className="img-zoom aspect-[4/3] overflow-hidden shadow-2xl"><Scene name="reception" hue={205} label="Our reception" /></div>
          <div className="float-html absolute -bottom-6 -right-4 bg-brand px-6 py-5 text-white shadow-xl"><p className="text-4xl font-light">60k+</p><p className="text-xs uppercase tracking-widest">Patients treated</p></div>
        </Reveal>
        <Reveal variant="right">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">Who we are</p>
          <h2 className="text-3xl font-light">A clinic that treats you like family</h2>
          <p className="mt-5 leading-relaxed text-muted">{site.name} {site.suffix} started with a simple idea: healthcare should be accessible, understandable and humane. Today we are a multi-specialty clinic with in-house diagnostics, a family birth center and a team of certified specialists.</p>
          <p className="mt-4 leading-relaxed text-muted">Our mission is to deliver fast, effective and affordable care while making sure every patient leaves informed and confident about the next step.</p>
          <Link href="/appointment" className="btn btn-primary mt-6">Book an Appointment</Link>
        </Reveal>
      </section>

      <DirectorNote />
      <section className="bg-soft py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {[{ I: Rocket, t: "Our Mission", d: "To make high-quality healthcare accessible, affordable and compassionate for every family we serve.", v: "left" }, { I: Eye, t: "Our Vision", d: "To be the most trusted neighbourhood clinic in Gujarat - known for listening first and treating with precision.", v: "right" }].map(({ I, t, d, v }) => (
            <Reveal key={t} variant={v as "left" | "right"} className="flex gap-5 bg-white p-8 shadow-sm">
              <span className="hex grid h-16 w-16 shrink-0 place-items-center bg-navy text-white"><I className="h-7 w-7" strokeWidth={1.4} /></span>
              <div><h3 className="text-xl font-medium">{t}</h3><p className="mt-2 text-muted">{d}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-site py-20">
        <SectionTitle center eyebrow="Our Values" title="What guides us every day" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: I, t, d }, i) => (
            <Reveal key={t} variant="flip" delay={i * 100} className="group border border-slate-200 p-7 text-center transition hover:-translate-y-1 hover:border-brand hover:shadow-xl">
              <span className="hex pulse-ring mx-auto grid h-16 w-16 place-items-center bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white"><I className="relative z-10 h-7 w-7" strokeWidth={1.5} /></span>
              <h3 className="mt-4 text-lg font-medium">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle eyebrow="Our Journey" title="Milestones" />
          <ol className="relative grid gap-8 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-brand/40 md:block" />
            {milestones.map(([y, t, sc], i) => (
              <Reveal as="li" key={y} variant="up" delay={i * 150} className="relative bg-white shadow-sm">
                <div className="aspect-[16/9] overflow-hidden"><Scene name={sc} hue={190 + i * 12} label={t} /></div>
                <div className="p-5"><p className="text-3xl font-light text-brand">{y}</p><p className="mt-1 text-sm text-muted">{t}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy py-14 text-white">
        <div className="container-site grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[[17, "Years of service"], [8, "Departments"], [40, "Specialists"], [60000, "Patients treated"]].map(([n, l]) => (
            <Reveal key={String(l)} variant="zoom"><p className="text-4xl font-light"><Counter to={n as number} />+</p><p className="mt-1 text-sm uppercase tracking-widest text-white/75">{l}</p></Reveal>
          ))}
        </div>
      </section>

      <WhyUs />

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle center eyebrow="Standards" title="Accreditations & partnerships" />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {accreditations.map(([a, b], i) => (
              <Reveal key={a} variant="hex" delay={i * 100} className="bg-white p-6 text-center shadow-sm">
                <Award className="mx-auto h-9 w-9 text-brand" strokeWidth={1.3} /><p className="mt-3 text-2xl font-light text-navy">{a}</p><p className="text-xs uppercase tracking-wider text-muted">{b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionTitle eyebrow="Leadership" title="Meet some of our doctors" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{doctors.slice(0, 4).map((d, i) => <Reveal key={d.slug} variant="zoom" delay={i * 100}><DoctorCard d={d} /></Reveal>)}</div>
      </section>
      <CtaBand />
    </>
  );
}
