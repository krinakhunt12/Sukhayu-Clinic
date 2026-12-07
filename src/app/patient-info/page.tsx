import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileText, Scale, Wallet } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";
import SectionTitle from "@/components/SectionTitle";
import { CtaBand, InsurerMarquee } from "@/components/Blocks";
import { patientChecklist, rights } from "@/data/extra";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Patient Guide" };

const cols = [["Before your visit", "before"], ["What to bring", "bring"], ["After your visit", "after"]] as const;
const billing = [
  { q: "How does cashless insurance work?", a: "Share your insurance card at the desk. We send a pre-authorisation request and update you on approval, usually within a few hours for planned procedures." },
  { q: "Which payment modes do you accept?", a: "Cash, all major cards, UPI and net banking. Itemised bills are provided for every visit." },
  { q: "Will I get an estimate before treatment?", a: "Yes. For any procedure or package we give a written estimate and explain what is and is not included." },
  { q: "How do I get my medical records?", a: "Request them at the front desk or by email. Copies are provided within 2 working days, free for the first set." },
];

export default function PatientInfo() {
  return (
    <>
      <PageHero title="Patient Guide" crumbs={[{ label: "Patients" }, { label: "Patient Guide" }]} subtitle="Everything you need to know before, during and after your visit." scene="reception" hue={205} />
      <section className="container-site py-20">
        <SectionTitle center eyebrow="Your visit" title="A smooth visit, step by step" />
        <div className="grid gap-6 md:grid-cols-3">
          {cols.map(([t, k], i) => (
            <Reveal key={k} variant="flip" delay={i * 120} className="border-t-2 border-brand bg-white p-8 shadow-md">
              <h3 className="text-xl font-medium">{t}</h3>
              <ul className="mt-4 space-y-3 text-sm">{patientChecklist[k].map((x) => <li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{x}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <Reveal variant="left">
            <SectionTitle eyebrow="Billing & insurance" title="Clear costs, no surprises" />
            <Accordion items={billing} />
          </Reveal>
          <Reveal variant="right">
            <SectionTitle eyebrow="Your rights" title="Patient rights & responsibilities" />
            <ul className="space-y-3">{rights.map((r) => <li key={r} className="flex gap-3 bg-white p-4 shadow-sm"><Scale className="h-5 w-5 shrink-0 text-brand" /><span className="text-sm">{r}</span></li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="container-site grid gap-6 py-20 md:grid-cols-3">
        {[
          { I: Wallet, t: "Visiting hours", d: "Day-care and maternity: 11:00 - 13:00 and 17:00 - 19:00. Two visitors per patient." },
          { I: FileText, t: "Online reports", d: "Reports are emailed securely. Ask reception to enrol your email on your first visit." },
          { I: CheckCircle2, t: "Feedback", d: `Tell us how we did - email ${site.email} or use our reviews page.` },
        ].map(({ I, t, d }, i) => (
          <Reveal key={t} variant="up" delay={i * 100} className="flex gap-4 bg-soft p-6"><I className="h-7 w-7 shrink-0 text-brand" strokeWidth={1.4} /><div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></div></Reveal>
        ))}
      </section>
      <InsurerMarquee />
      <CtaBand title="Ready to visit?" text="Book your slot now - first-time patients get a free registration." />
    </>
  );
}
