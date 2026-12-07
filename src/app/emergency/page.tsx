import type { Metadata } from "next";
import { Ambulance, AlertTriangle, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Scene from "@/components/Scene";
import SectionTitle from "@/components/SectionTitle";
import { CtaBand } from "@/components/Blocks";
import { firstAid } from "@/data/extra";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Emergency Care" };

const signs = ["Chest pain or pressure", "Difficulty breathing", "Sudden weakness, slurred speech or facial droop", "Severe bleeding that will not stop", "Loss of consciousness", "Serious burns or head injury", "Severe allergic reaction", "Seizure lasting more than 5 minutes"];

export default function Emergency() {
  return (
    <>
      <PageHero title="Emergency Care" crumbs={[{ label: "Patients" }, { label: "Emergency" }]} subtitle="Fast, coordinated emergency response - every hour of every day." scene="heart" hue={350} />
      <section className="container-site grid gap-10 py-20 lg:grid-cols-5">
        <Reveal variant="left" className="relative overflow-hidden bg-[#e5484d] p-10 text-white lg:col-span-3">
          <div className="par absolute -right-10 -top-10 hex h-56 w-56 bg-white/10" />
          <Ambulance className="h-12 w-12" strokeWidth={1.2} />
          <p className="mt-4 text-sm uppercase tracking-widest text-white/80">24/7 emergency line</p>
          <a href={site.phoneHref} className="mt-1 block text-5xl font-light">{site.phone}</a>
          <p className="mt-4 max-w-lg text-white/90">Call first if you can - our team will advise you on the way, prepare the emergency bay and coordinate ambulance pickup within 10 km.</p>
          <a href={site.phoneHref} className="btn mt-6 bg-white text-[#e5484d] hover:bg-white/90"><Phone className="h-4 w-4" />Call now</a>
        </Reveal>
        <Reveal variant="right" className="img-zoom overflow-hidden lg:col-span-2"><div className="h-full min-h-64"><Scene name="room" hue={350} /></div></Reveal>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle eyebrow="Know the signs" title="Come in or call immediately if you have" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{signs.map((s, i) => <Reveal key={s} variant="zoom" delay={i * 60} className="flex gap-3 bg-white p-5 shadow-sm"><AlertTriangle className="h-5 w-5 shrink-0 text-[#e5484d]" /><span className="text-sm">{s}</span></Reveal>)}</div>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionTitle center eyebrow="First aid" title="While you wait for help" text="These are quick-start tips, not a replacement for professional care." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {firstAid.map((f, i) => (
            <Reveal key={f.t} variant="flip" delay={(i % 3) * 100} className="border-l-4 border-brand bg-white p-6 shadow-md"><h3 className="text-lg font-medium">{f.t}</h3><p className="mt-2 text-sm text-muted">{f.d}</p></Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Save our emergency number" text={`${site.phone} - available 24 hours, 7 days a week.`} />
    </>
  );
}
