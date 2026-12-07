import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import Scene from "@/components/Scene";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { CtaBand } from "@/components/Blocks";
import { events } from "@/data/extra";

export const metadata: Metadata = { title: "Health Camps & Events" };

export default function Events() {
  return (
    <>
      <PageHero title="Health Camps & Events" crumbs={[{ label: "Patients" }, { label: "Events" }]} subtitle="Free screenings, workshops and awareness talks for the community." scene="event" hue={190} />
      <section className="container-site py-20">
        <SectionTitle eyebrow="Upcoming" title="Join us at our next event" />
        <div className="space-y-8">
          {events.map((e, i) => {
            const d = new Date(e.date);
            return (
              <Reveal key={e.id} variant={i % 2 ? "right" : "left"} className="grid overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:shadow-xl md:grid-cols-[18rem_1fr]">
                <div className="img-zoom relative min-h-48 overflow-hidden"><Scene name={e.scene} hue={e.hue} label={e.t} />
                  <div className="absolute left-4 top-4 bg-white px-4 py-2 text-center shadow-lg"><p className="text-3xl font-light leading-none text-navy">{d.getDate()}</p><p className="text-xs font-semibold uppercase tracking-wider text-brand">{d.toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</p></div></div>
                <div className="p-7">
                  <h3 className="text-2xl font-light">{e.t}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted"><span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" />{e.time}</span><span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand" />{e.place}</span><span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-brand" />{d.toLocaleDateString("en-IN", { weekday: "long" })}</span></div>
                  <p className="mt-3 text-muted">{e.d}</p>
                  <Link href="/contact" className="btn btn-primary mt-5">Register interest</Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CtaBand title="Want us at your society or workplace?" text="We organise corporate wellness days and community health camps." />
    </>
  );
}
