import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { DoctorsGrid } from "@/components/Filters";
import { CtaBand } from "@/components/Blocks";

export const metadata: Metadata = { title: "Our Doctors" };

export default function Doctors() {
  return (
    <>
      <PageHero title="Our Doctors" crumbs={[{ label: "Doctors" }]} subtitle="Certified specialists who take the time to listen." scene="team" hue={210} />
      <section className="container-site py-16"><DoctorsGrid /></section>
      <section className="bg-navy py-12 text-white">
        <div className="container-site grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[[105, "Combined years of experience"], [8, "Specialities"], [52000, "Patients treated"], [49, "Average rating x10"]].map(([n, l]) => <Reveal key={String(l)} variant="zoom"><p className="text-4xl font-light"><Counter to={n as number} />{l === "Average rating x10" ? "" : "+"}</p><p className="mt-1 text-xs uppercase tracking-widest text-white/75">{l}</p></Reveal>)}
        </div>
      </section>
      <CtaBand title="Not sure which doctor to see?" text="Call reception and we'll match you with the right specialist." />
    </>
  );
}
