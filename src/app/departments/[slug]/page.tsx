import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, CircleDot } from "lucide-react";
import PageHero from "@/components/PageHero";
import Scene from "@/components/Scene";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";
import SectionTitle from "@/components/SectionTitle";
import { DoctorCard, PostCard } from "@/components/Cards";
import { CareSteps, CtaBand } from "@/components/Blocks";
import { departments, doctors, getDepartment, posts, site } from "@/data/site";
import { categoryScene, deptExtra, deptScene } from "@/data/extra";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return departments.map((d) => ({ slug: d.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDepartment(slug);
  return {
    title: d?.name ?? "Department",
    description: d?.short,
    alternates: { canonical: `/departments/${slug}` },
    openGraph: { title: d?.name ?? "Department", description: d?.short, url: `/departments/${slug}` },
  };
}

export default async function DepartmentPage({ params }: Props) {
  const d = getDepartment((await params).slug);
  if (!d) notFound();
  const ex = deptExtra[d.slug];
  const team = doctors.filter((x) => x.dept === d.slug);
  const related = posts.filter((p) => categoryScene[p.category] === deptScene[d.slug]).slice(0, 3);

  return (
    <>
      <PageHero title={d.name} crumbs={[{ label: "Departments", href: "/departments" }, { label: d.name }]} subtitle={d.short} scene={deptScene[d.slug]} hue={d.hue} />

      <section className="container-site grid gap-12 py-20 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal variant="zoom" className="relative aspect-[16/8] overflow-hidden shadow-xl"><Scene name={deptScene[d.slug]} hue={d.hue} label={d.name} /></Reveal>
          <Reveal className="mt-10">
            <h2 className="text-3xl font-light">About the department</h2>
            <p className="mt-4 leading-relaxed text-muted">{d.description}</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {ex.stats.map(([v, l], i) => <Reveal key={l} variant="hex" delay={i * 100} className="bg-brand-light p-5 text-center"><p className="text-3xl font-light text-navy">{v}</p><p className="mt-1 text-xs uppercase tracking-wider text-muted">{l}</p></Reveal>)}
          </div>

          <h3 className="mt-12 text-2xl font-light">Services we offer</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {d.services.map((s, i) => <Reveal as="li" key={s} variant="left" delay={i * 70} className="group flex items-center gap-3 bg-soft px-5 py-4 transition hover:bg-brand hover:text-white"><Check className="h-4 w-4 text-brand group-hover:text-white" />{s}</Reveal>)}
          </ul>

          <h3 className="mt-12 text-2xl font-light">Conditions we treat</h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {ex.conditions.map((c, i) => <Reveal key={c} variant="zoom" delay={i * 60} className="flex items-center gap-2 border border-slate-200 px-4 py-2 text-sm"><CircleDot className="h-3.5 w-3.5 text-brand" />{c}</Reveal>)}
          </div>

          <h3 className="mb-5 mt-12 text-2xl font-light">Frequently asked</h3>
          <Accordion items={ex.faqs} />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <Reveal variant="right" className="bg-navy p-7 text-white">
            <Icon name={d.icon} className="mb-3 h-10 w-10 text-brand" strokeWidth={1.2} />
            <h3 className="text-xl font-light">Need an appointment?</h3>
            <p className="mt-2 text-sm text-white/80">Book online or call us on {site.phone}.</p>
            <Link href={`/appointment?dept=${d.slug}`} className="btn btn-primary mt-5">Book Now</Link>
          </Reveal>
          <Reveal variant="right" delay={100} className="border border-slate-200 p-7">
            <h3 className="mb-3 text-lg font-medium">Other departments</h3>
            <ul className="divide-y divide-slate-100 text-sm">
              {departments.filter((x) => x.slug !== d.slug).map((x) => <li key={x.slug}><Link href={`/departments/${x.slug}`} className="flex items-center gap-3 py-2.5 hover:text-brand"><Icon name={x.icon} className="h-4 w-4 text-brand" />{x.name}</Link></li>)}
            </ul>
          </Reveal>
          <Reveal variant="right" delay={200} className="bg-brand-light p-7">
            <h3 className="mb-3 text-lg font-medium">Opening hours</h3>
            {site.hours.map((h) => <p key={h.days} className="flex justify-between border-b border-brand/20 py-2 text-sm last:border-0"><span>{h.days}</span><span className="text-muted">{h.time}</span></p>)}
          </Reveal>
        </aside>
      </section>

      <CareSteps dark />

      {team.length > 0 && (
        <section className="container-site py-20">
          <SectionTitle eyebrow="Our Specialists" title={`${d.name} team`} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{team.map((t) => <Reveal key={t.slug} variant="zoom"><DoctorCard d={t} /></Reveal>)}</div>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-soft py-20">
          <div className="container-site">
            <SectionTitle eyebrow="Read more" title="Related articles" />
            <div className="grid gap-6 md:grid-cols-3">{related.map((p) => <Reveal key={p.slug}><PostCard p={p} /></Reveal>)}</div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
