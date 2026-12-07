import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";
import { CtaBand } from "@/components/Blocks";
import { plans } from "@/data/site";

export const metadata: Metadata = { title: "Health Packages & Pricing" };

const compare: [string, boolean, boolean, boolean][] = [
  ["Blood tests", true, true, true], ["Doctor consultation", true, true, true], ["ECG", false, true, true],
  ["Dietitian consultation", false, true, true], ["Echocardiography", false, false, true], ["Ultrasound abdomen", false, false, true],
  ["Digital reports", true, true, true], ["Home sample collection", false, true, true],
];
const priceFaq = [
  { q: "Are consultation fees included?", a: "Yes, each package includes the consultations listed. Additional specialist visits are billed at standard rates." },
  { q: "Can I pay by insurance?", a: "Preventive packages are usually self-pay, but many insurers offer wellness reimbursement. We provide an itemised invoice for your claim." },
  { q: "Is there a family discount?", a: "Book three or more packages on the same day and receive 10% off." },
];

export default function Pricing() {
  return (
    <>
      <PageHero title="Health Packages" crumbs={[{ label: "About", href: "/about" }, { label: "Pricing" }]} subtitle="Transparent preventive-care packages with no hidden charges." scene="lab" hue={170} />
      <section className="container-site py-20">
        <SectionTitle center eyebrow="Pricing" title="Choose the right checkup for you" />
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} variant="up" delay={i * 130} className={`relative flex flex-col border bg-white p-8 transition hover:-translate-y-2 hover:shadow-2xl ${p.badge ? "border-brand shadow-xl lg:-translate-y-3" : "border-slate-200"}`}>
              {p.badge && <span className="absolute -top-3 left-8 bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">{p.badge}</span>}
              <h3 className="text-xl font-medium">{p.name}</h3>
              <p className="mt-4 text-5xl font-light text-navy">₹{p.price.toLocaleString("en-IN")}</p><p className="text-sm text-muted">per person</p>
              <ul className="my-6 flex-1 space-y-3 text-sm">{p.items.map((it) => <li key={it} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" />{it}</li>)}</ul>
              <Link href="/appointment" className={`btn justify-center ${p.badge ? "btn-primary" : "btn-navy"}`}>Book Package</Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle eyebrow="Compare" title="What's included" />
          <Reveal className="overflow-x-auto bg-white shadow-sm">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-navy text-white"><tr><th className="px-5 py-3">Test / service</th>{plans.map((p) => <th key={p.name} className="px-5 py-3 text-center">{p.name}</th>)}</tr></thead>
              <tbody>{compare.map(([n, ...v]) => (
                <tr key={n} className="border-t border-slate-100 even:bg-soft/60"><td className="px-5 py-3 font-medium">{n}</td>
                  {v.map((x, i) => <td key={i} className="px-5 py-3 text-center">{x ? <Check className="mx-auto h-4 w-4 text-brand" /> : <Minus className="mx-auto h-4 w-4 text-slate-300" />}</td>)}</tr>))}</tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="container-site max-w-3xl py-20">
        <SectionTitle center title="Pricing questions" />
        <Accordion items={priceFaq} />
        <p className="mt-8 text-center text-sm text-muted">Prices are indicative and may change. Consultation fees for individual departments are shared at reception.</p>
      </section>
      <CtaBand />
    </>
  );
}
