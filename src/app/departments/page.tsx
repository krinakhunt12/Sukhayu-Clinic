import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { DepartmentCard } from "@/components/Cards";
import { CareSteps, CtaBand } from "@/components/Blocks";
import { departments } from "@/data/site";

export const metadata: Metadata = { title: "Departments" };

export default function Departments() {
  return (
    <>
      <PageHero title="Departments" crumbs={[{ label: "Departments" }]} subtitle="Specialist teams, one coordinated approach to your care." scene="heart" hue={215} />
      <section className="container-site py-20">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">{departments.map((d, i) => <Reveal key={d.slug} delay={(i % 4) * 100} variant="up"><DepartmentCard d={d} /></Reveal>)}</div>
      </section>
      <section className="bg-navy py-12 text-white">
        <div className="container-site grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[[8, "Departments"], [40, "Specialists"], [48000, "Lab tests a year"], [24, "Hour emergency"]].map(([n, l]) => <Reveal key={String(l)} variant="zoom"><p className="text-4xl font-light"><Counter to={n as number} /></p><p className="mt-1 text-xs uppercase tracking-widest text-white/75">{l}</p></Reveal>)}
        </div>
      </section>
      <CareSteps />
      <CtaBand />
    </>
  );
}
