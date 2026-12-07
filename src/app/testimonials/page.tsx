import type { Metadata } from "next";
import { Quote, Star } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Bar from "@/components/Bar";
import Counter from "@/components/Counter";
import SectionTitle from "@/components/SectionTitle";
import { ReviewForm } from "@/components/MiniForms";
import { CtaBand } from "@/components/Blocks";
import { reviews } from "@/data/extra";

export const metadata: Metadata = { title: "Patient Testimonials" };

const dist = [["5 stars", 82], ["4 stars", 14], ["3 stars", 3], ["2 stars", 1], ["1 star", 0]] as const;
const Stars = ({ n }: { n: number }) => <div className="flex">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className={`h-4 w-4 ${k < n ? "fill-[#ffb400] text-[#ffb400]" : "text-slate-300"}`} />)}</div>;

export default function Testimonials() {
  return (
    <>
      <PageHero title="Patient Testimonials" crumbs={[{ label: "Patients" }, { label: "Testimonials" }]} subtitle="Real experiences from the families we care for." scene="family" hue={330} />
      <section className="container-site grid items-center gap-10 py-16 md:grid-cols-3">
        <Reveal variant="zoom" className="bg-navy p-10 text-center text-white"><p className="text-7xl font-light">4.9</p><div className="mt-2 flex justify-center">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-5 w-5 fill-[#ffb400] text-[#ffb400]" />)}</div><p className="mt-2 text-sm text-white/80">from <Counter to={2480} /> reviews</p></Reveal>
        <Reveal variant="right" className="space-y-3 md:col-span-2">{dist.map(([l, v]) => <Bar key={l} label={l} value={v} />)}</Reveal>
      </section>
      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle center eyebrow="Stories" title="What patients say about us" />
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
            {reviews.map((r, i) => (
              <Reveal key={r.name} variant="up" delay={(i % 3) * 100} className="break-inside-avoid bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                <Quote className="h-7 w-7 text-brand/40" /><Stars n={r.rating} />
                <p className="mt-3 leading-relaxed text-ink/80">{r.text}</p>
                <div className="mt-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-semibold text-white">{r.name.split(" ").map((p) => p[0]).join("")}</span><div><p className="font-semibold">{r.name}</p><p className="text-xs text-muted">{r.role} · {r.dept}</p></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="container-site max-w-3xl py-20"><SectionTitle center title="Share your experience" /><ReviewForm /></section>
      <CtaBand />
    </>
  );
}
