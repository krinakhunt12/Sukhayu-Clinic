import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, PhoneCall, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import Scene from "@/components/Scene";
import Reveal from "@/components/Reveal";
import { AppointmentForm } from "@/components/Forms";
import { InsurerMarquee } from "@/components/Blocks";
import { getDoctor, site } from "@/data/site";

export const metadata: Metadata = { title: "Book an Appointment" };

type Props = { searchParams: Promise<{ dept?: string; doctor?: string }> };

export default async function Appointment({ searchParams }: Props) {
  const { dept = "", doctor = "" } = await searchParams;
  const doc = getDoctor(doctor);
  return (
    <>
      <PageHero title="Book an Appointment" crumbs={[{ label: "Contact", href: "/contact" }, { label: "Appointment" }]} subtitle="Pick a department, doctor and time - we will confirm shortly." scene="calendar" hue={205} />
      <section className="container-site grid gap-12 py-20 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ol className="mb-10 grid grid-cols-3 gap-3 text-center text-xs uppercase tracking-wider">
            {["Choose doctor", "Pick a time", "Get confirmation"].map((s, i) => (
              <li key={s} className="stagger"><span className="hex mx-auto mb-2 grid h-10 w-10 place-items-center bg-brand text-sm font-semibold text-white">{i + 1}</span>{s}</li>
            ))}
          </ol>
          <Reveal><AppointmentForm key={`${dept}-${doctor}`} defaultDept={dept} defaultDoctor={doctor} /></Reveal>
        </div>
        <aside className="space-y-4">
          {doc && (
            <Reveal variant="right" className="overflow-hidden border border-brand bg-white shadow-lg">
              <div className="aspect-[16/10]"><Scene name="doctor" slug={doc.slug} hue={doc.hue} /></div>
              <div className="p-5"><p className="text-xs uppercase tracking-widest text-brand">You are booking with</p><p className="text-xl font-medium">{doc.name}</p><p className="text-sm text-muted">{doc.role}</p><Link href={`/doctors/${doc.slug}`} className="mt-2 inline-block text-sm text-brand underline">View profile</Link></div>
            </Reveal>
          )}
          {[
            { I: CalendarCheck, t: "Quick confirmation", d: "We confirm most requests within a few hours." },
            { I: ShieldCheck, t: "Your data is private", d: "Details are used only to arrange your visit." },
            { I: PhoneCall, t: "Prefer to call?", d: `Reach reception on ${site.phone}.` },
          ].map(({ I, t, d }, i) => (
            <Reveal key={t} variant="right" delay={i * 100} className="flex gap-4 bg-soft p-6">
              <I className="h-7 w-7 shrink-0 text-brand" strokeWidth={1.5} /><div><h3 className="font-semibold">{t}</h3><p className="text-sm text-muted">{d}</p></div>
            </Reveal>
          ))}
        </aside>
      </section>
      <InsurerMarquee />
    </>
  );
}
