import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, Briefcase, GraduationCap, Languages, Star, Stethoscope, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import Scene from "@/components/Scene";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { DoctorCard } from "@/components/Cards";
import { CtaBand } from "@/components/Blocks";
import { days, departments, doctors, getDoctor, testimonials } from "@/data/site";
import { doctorExtra, deptScene } from "@/data/extra";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return doctors.map((d) => ({ slug: d.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDoctor(slug);
  return {
    title: d?.name ?? "Doctor",
    description: d?.bio,
    alternates: { canonical: `/doctors/${slug}` },
    openGraph: {
      title: d ? `${d.name} - ${d.role}` : "Doctor",
      description: d?.bio,
      url: `/doctors/${slug}`,
      images: [{ url: `/images/doctors/${slug}.jpg`, alt: d?.name ?? "Doctor" }],
    },
  };
}

export default async function DoctorPage({ params }: Props) {
  const d = getDoctor((await params).slug);
  if (!d) notFound();
  const dept = departments.find((x) => x.slug === d.dept)!;
  const ex = doctorExtra[d.slug];
  const others = doctors.filter((x) => x.slug !== d.slug).slice(0, 4);
  const first = d.name.split(" ")[1];

  return (
    <>
      <PageHero title={d.name} crumbs={[{ label: "Doctors", href: "/doctors" }, { label: d.name }]} subtitle={d.role} scene={deptScene[d.dept]} hue={d.hue} />
      <section className="container-site grid gap-12 py-20 md:grid-cols-3">
        <Reveal variant="left" className="md:sticky md:top-32 md:self-start">
          <div className="overflow-hidden shadow-2xl"><div className="aspect-[4/4.6]"><Scene name="doctor" slug={d.slug} hue={d.hue} label={d.name} /></div></div>
          <Link href={`/appointment?doctor=${d.slug}&dept=${d.dept}`} className="btn btn-primary mt-5 w-full justify-center">Book with Dr. {first}</Link>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[[Briefcase, `${d.exp}+`, "Years"], [Users, ex.patients, "Patients"], [Star, ex.rating, "Rating"]].map(([I, v, l]) => { const Ic = I as typeof Star; return (
              <div key={String(l)} className="bg-brand-light p-3"><Ic className="mx-auto h-4 w-4 text-brand" /><p className="mt-1 text-sm font-semibold">{String(v)}</p><p className="text-[10px] uppercase tracking-wider text-muted">{String(l)}</p></div>); })}
          </div>
        </Reveal>

        <div className="md:col-span-2">
          <Reveal>
            <Link href={`/departments/${dept.slug}`} className="text-sm font-semibold uppercase tracking-widest text-brand hover:underline">{dept.name}</Link>
            <h2 className="mt-1 text-4xl font-light">{d.name}</h2>
            <p className="mt-5 leading-relaxed text-muted">{d.bio}</p>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Reveal variant="up" className="bg-soft p-6">
              <h3 className="mb-4 flex items-center gap-2 font-medium"><GraduationCap className="h-5 w-5 text-brand" />Education</h3>
              <ol className="relative ml-2 space-y-4 border-l-2 border-brand/30 pl-5 text-sm text-muted">{d.education.map((e) => <li key={e} className="relative"><span className="hex absolute -left-[27px] top-1 h-3 w-3 bg-brand" />{e}</li>)}</ol>
            </Reveal>
            <Reveal variant="up" delay={100} className="bg-soft p-6">
              <h3 className="mb-3 flex items-center gap-2 font-medium"><Stethoscope className="h-5 w-5 text-brand" />Special interests</h3>
              <ul className="flex flex-wrap gap-2">{ex.interests.map((i) => <li key={i} className="bg-white px-3 py-1.5 text-sm shadow-sm">{i}</li>)}</ul>
              <h3 className="mb-2 mt-5 flex items-center gap-2 font-medium"><Languages className="h-5 w-5 text-brand" />Languages</h3>
              <p className="text-sm text-muted">{d.languages.join(", ")}</p>
            </Reveal>
          </div>

          <Reveal className="mt-6 bg-navy p-6 text-white">
            <h3 className="mb-3 flex items-center gap-2 font-medium"><Award className="h-5 w-5 text-brand" />Awards & recognition</h3>
            <ul className="space-y-2 text-sm text-white/85">{ex.awards.map((a) => <li key={a} className="flex items-center gap-2"><Star className="h-3.5 w-3.5 fill-[#ffb400] text-[#ffb400]" />{a}</li>)}</ul>
          </Reveal>

          <h3 className="mb-4 mt-12 text-2xl font-light">Weekly schedule</h3>
          <Reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {days.map((day) => { const s = d.schedule.find((x) => x.day === day); return (
              <div key={day} className={`border p-4 ${s ? "border-brand bg-brand-light" : "border-slate-200 bg-white opacity-60"}`}>
                <p className="text-sm font-semibold">{day}</p><p className="text-sm text-muted">{s ? s.time : "Not available"}</p>
              </div>); })}
          </Reveal>

          <h3 className="mb-4 mt-12 text-2xl font-light">Patient reviews</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {testimonials.slice(0, 2).map((t, i) => (
              <Reveal key={t.name} variant={i ? "right" : "left"} className="border border-slate-200 p-6">
                <div className="flex">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-[#ffb400] text-[#ffb400]" />)}</div>
                <p className="mt-3 text-sm text-ink/80">&ldquo;{t.text}&rdquo;</p><p className="mt-3 text-sm font-semibold">{t.name}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle eyebrow="More specialists" title="Other doctors you may need" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{others.map((o, i) => <Reveal key={o.slug} variant="zoom" delay={i * 90}><DoctorCard d={o} /></Reveal>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
