import type { Metadata } from "next";
import { Briefcase, Clock, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import Scene from "@/components/Scene";
import SectionTitle from "@/components/SectionTitle";
import { ApplyForm } from "@/components/MiniForms";
import { benefits, jobs } from "@/data/extra";

export const metadata: Metadata = { title: "Careers" };

export default function Careers() {
  return (
    <>
      <PageHero title="Careers" crumbs={[{ label: "About", href: "/about" }, { label: "Careers" }]} subtitle="Build a meaningful career in a team that puts patients first." scene="team" hue={215} />
      <section className="container-site grid items-center gap-12 py-20 md:grid-cols-2">
        <Reveal variant="left" className="img-zoom aspect-[4/3] overflow-hidden shadow-xl"><Scene name="team" hue={205} /></Reveal>
        <Reveal variant="right">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">Work with us</p>
          <h2 className="text-3xl font-light">Care for people. Grow with purpose.</h2>
          <p className="mt-4 leading-relaxed text-muted">We are a growing team of 120+ doctors, nurses, technicians and support staff. We invest in training, respect your time and celebrate the work that happens quietly behind every good patient experience.</p>
        </Reveal>
      </section>
      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle center eyebrow="Benefits" title="Why people stay" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{benefits.map((b, i) => <Reveal key={b.t} variant="flip" delay={i * 100} className="bg-white p-7 text-center shadow-sm"><span className="hex pulse-ring mx-auto grid h-16 w-16 place-items-center bg-brand text-white"><Icon name={b.icon} className="relative z-10 h-7 w-7" /></span><h3 className="mt-4 text-lg font-medium">{b.t}</h3><p className="mt-2 text-sm text-muted">{b.d}</p></Reveal>)}</div>
        </div>
      </section>
      <section className="container-site py-20">
        <SectionTitle eyebrow="Open positions" title="Current openings" />
        <div className="space-y-4">
          {jobs.map((j, i) => (
            <Reveal key={j.t} variant="left" delay={i * 70} className="flex flex-col gap-3 border border-slate-200 p-6 transition hover:border-brand hover:shadow-lg md:flex-row md:items-center md:justify-between">
              <div><h3 className="text-xl font-medium">{j.t}</h3><p className="mt-1 text-sm text-muted">{j.d}</p></div>
              <div className="flex shrink-0 flex-wrap gap-4 text-xs uppercase tracking-wider text-muted"><span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-brand" />{j.dept}</span><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-brand" />{j.type}</span><span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-brand" />{j.exp}</span></div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-soft py-20"><div className="container-site max-w-3xl"><SectionTitle center title="Apply now" /><ApplyForm roles={jobs.map((j) => j.t)} /></div></section>
    </>
  );
}
