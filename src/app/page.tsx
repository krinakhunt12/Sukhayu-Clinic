import Link from "next/link";
import { ArrowRight, Phone, Check, Quote, Star } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import Counter from "@/components/Counter";
import Icon from "@/components/Icon";
import Scene from "@/components/Scene";
import Bar from "@/components/Bar";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { DepartmentCard, DoctorCard, PostCard } from "@/components/Cards";
import { Branches, CareSteps, CtaBand, DirectorNote, InsurerMarquee, WhyUs } from "@/components/Blocks";
import QuickBook from "@/components/QuickBook";
import { departments, doctors, posts, site, stats, testimonials } from "@/data/site";
import { events, facilities } from "@/data/extra";
import { Calendar } from "lucide-react";

const bars = [["Remember the stay well", 92], ["Rate the kitchen well", 85], ["Nursing care satisfaction", 96]] as const;

export default function Home() {
  return (
    <>
      <HeroSlider />

      <QuickBook />

      <section className="container-site grid gap-5 pt-12 md:grid-cols-3">
        {[
          { bg: "bg-gradient-to-br from-brand to-brand-dark text-white shadow-lg shadow-brand/20", t: "Emergency Case", d: "If you need a doctor urgently outside of opening hours, call our emergency number for immediate service.", btn: <a href={site.phoneHref} className="btn btn-outline mt-6"><Phone className="h-4 w-4" />{site.phone}</a> },
          { bg: "bg-gradient-to-br from-navy to-navy-dark text-white shadow-lg shadow-navy/20", t: "Doctors Timetable", d: "See who is available today and book a slot with the doctor you prefer.", btn: <Link href="/timetable" className="btn btn-outline mt-6">View Timetable</Link> },
        ].map((b, i) => (
          <Reveal key={b.t} variant="up" delay={i * 120} className={`${b.bg} rounded-3xl p-8 ring-1 ring-white/10`}>
            <h3 className="font-display mb-3 text-2xl font-light">{b.t}</h3><p className="text-sm leading-relaxed text-white/90">{b.d}</p>{b.btn}
          </Reveal>
        ))}
        <Reveal variant="up" delay={240} className="rounded-3xl border border-brand/20 bg-brand-light/70 p-8 shadow-sm">
          <h3 className="font-display mb-3 text-2xl font-light text-navy">Opening Hours</h3>
          <ul className="text-sm">{site.hours.map((h) => <li key={h.days} className="flex justify-between border-b border-brand/15 py-2.5 last:border-0"><span className="text-ink/80">{h.days}</span><span className="font-semibold text-navy">{h.time}</span></li>)}</ul>
        </Reveal>
      </section>

      <section className="container-site grid gap-14 py-20 md:grid-cols-2 md:items-center">
        <Reveal variant="left" className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_24px_60px_-15px_rgba(18,63,60,0.22)] ring-1 ring-black/5"><Scene name="building" hue={200} label="Sukhayu clinic building" /></div>
          <div className="float-html absolute -bottom-6 -right-4 rounded-2xl bg-navy px-6 py-5 text-white shadow-xl ring-1 ring-white/10 md:-right-8"><p className="text-4xl font-light">17+</p><p className="text-xs uppercase tracking-widest text-white/80">Years of care</p></div>
          <div className="float-html-2 absolute -left-4 -top-4 -z-10 hex h-20 w-20 bg-brand/80" />
        </Reveal>
        <Reveal variant="right">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">Welcome to {site.name}</p>
          <h2 className="text-4xl font-light leading-tight">We Value Your Family&apos;s Health and Your Time</h2>
          <p className="mt-5 leading-relaxed text-muted">Welcome to {site.name} {site.suffix}, a full-service diagnostic center and medical care clinic in the heart of Ahmedabad. We provide fast, effective and affordable treatment for illnesses and injuries that need attention right away, delivered by certified specialists.</p>
          <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
            {["Certified specialist doctors", "In-house lab & imaging", "Cashless insurance support", "Same-day reports"].map((t) => <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" />{t}</li>)}
          </ul>
          <Link href="/about" className="btn btn-accent mt-6">About Us <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      <InsurerMarquee />
      <WhyUs />

      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-brand-dark py-20 text-white">
        <div className="par absolute -left-16 top-0 hex h-72 w-72 bg-white/5" />
        <div className="par absolute -right-10 bottom-0 hex h-96 w-96 bg-white/5" />
        <div className="container-site relative grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} variant="hex" delay={i * 120} className="text-center">
              <div className="hex pulse-ring mx-auto grid h-28 w-28 place-items-center bg-white/10 text-white"><Icon name={s.icon} className="relative z-10 h-10 w-10" strokeWidth={1.2} /></div>
              <p className="mt-4 text-4xl font-light"><Counter to={s.value} /></p>
              <p className="mt-1 text-sm uppercase tracking-widest text-white/80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle center eyebrow="Our Departments" title="Specialist care, all in one place" text="Eight departments working together so you never have to repeat your story." />
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">{departments.map((d, i) => <Reveal key={d.slug} variant="up" delay={(i % 4) * 100}><DepartmentCard d={d} /></Reveal>)}</div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <Reveal variant="left" className="img-zoom min-h-80 overflow-hidden md:min-h-[34rem]"><Scene name="family" hue={330} label="Family Birth Center" /></Reveal>
        <div className="flex items-center bg-white px-6 py-16 md:px-16">
          <Reveal variant="right" className="max-w-xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">Family Birth Center</p>
            <h2 className="text-3xl font-light">Leading Edge Care for Mom and Baby</h2>
            <p className="mt-5 leading-relaxed text-muted">The Family Birth Center at {site.name} is a unique, full-service unit offering moms-to-be leading edge care in a comfortable, nurturing setting. We offer care through delivery and post-natal treatment to ensure you a happy and the best possible birthing experience.</p>
            <div className="mt-8 space-y-5">{bars.map(([l, v]) => <Bar key={l} label={l} value={v} />)}</div>
            <Link href="/departments/gynecology" className="btn btn-primary mt-8">Maternity Services</Link>
          </Reveal>
        </div>
      </section>

      <CareSteps />

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle eyebrow="Meet the Team" title="Our Doctors" text="Experienced, approachable and committed to clear communication." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{doctors.slice(0, 4).map((d, i) => <Reveal key={d.slug} variant="zoom" delay={i * 100}><DoctorCard d={d} /></Reveal>)}</div>
          <div className="mt-10 text-center"><Link href="/doctors" className="btn btn-navy">All Doctors</Link></div>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionTitle center eyebrow="Testimonials" title="What our patients say" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} variant="flip" delay={i * 120}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 border-t-4 border-t-brand bg-white p-8 shadow-[0_4px_20px_-4px_rgba(18,63,60,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-8px_rgba(18,63,60,0.14)]">
                <div>
                  <Quote className="h-8 w-8 text-brand/35" />
                  <div className="mt-2 flex gap-0.5">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-[#ffb400] text-[#ffb400]" />)}</div>
                  <blockquote className="mt-4 leading-relaxed text-ink/85">{t.text}</blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5"><span className="grid h-11 w-11 place-items-center rounded-full bg-brand text-sm font-semibold text-white ring-4 ring-brand-light">{t.name.split(" ").map((p) => p[0]).join("")}</span><span><p className="font-semibold text-navy">{t.name}</p><p className="text-xs text-muted">{t.role}</p></span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle eyebrow="From the Blog" title="Latest health news & tips" />
          <div className="grid gap-6 md:grid-cols-3">{posts.slice(0, 3).map((p, i) => <Reveal key={p.slug} variant="up" delay={i * 110}><PostCard p={p} /></Reveal>)}</div>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionTitle eyebrow="Our Facilities" title="Spaces designed for comfort and accuracy" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.slice(0, 4).map((f, i) => (
            <Reveal key={f.t} variant="zoom" delay={i * 100}>
              <Link href="/facilities" className="group block overflow-hidden bg-white shadow-md transition hover:shadow-xl">
                <div className="img-zoom aspect-[4/3] overflow-hidden"><Scene name={f.scene} hue={f.hue} label={f.t} /></div>
                <div className="p-5"><h3 className="text-lg font-medium group-hover:text-brand">{f.t}</h3><p className="mt-1 text-sm text-muted">{f.d}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center"><Link href="/facilities" className="btn btn-navy">Explore all facilities</Link></div>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle eyebrow="Community" title="Upcoming health camps" />
          <div className="grid gap-6 md:grid-cols-3">
            {events.slice(0, 3).map((e, i) => {
              const d = new Date(e.date);
              return (
                <Reveal key={e.id} variant="up" delay={i * 110} className="flex gap-5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="hex grid h-20 w-20 shrink-0 place-items-center bg-brand text-center text-white"><div><p className="text-2xl font-light leading-none">{d.getDate()}</p><p className="text-[10px] uppercase tracking-wider">{d.toLocaleDateString("en-IN", { month: "short" })}</p></div></div>
                  <div><h3 className="font-medium">{e.t}</h3><p className="mt-1 flex items-center gap-1.5 text-xs text-muted"><Calendar className="h-3.5 w-3.5" />{e.time}</p><p className="mt-2 text-sm text-muted">{e.d.slice(0, 80)}...</p></div>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-8 text-center"><Link href="/events" className="btn btn-primary">All events</Link></div>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionTitle center eyebrow="Patient resources" title="Helpful links" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[["Patient Guide", "/patient-info", "Prepare for your visit"], ["Emergency Care", "/emergency", "Signs & first aid"], ["Health Packages", "/pricing", "Preventive checkups"], ["Careers", "/careers", "Join our team"]].map(([t, h, d], i) => (
            <Reveal key={t} variant="flip" delay={i * 90}><Link href={h} className="group block border border-slate-200 p-6 transition hover:border-brand hover:bg-brand hover:text-white"><h3 className="text-lg font-medium">{t}</h3><p className="mt-1 flex items-center justify-between text-sm text-muted group-hover:text-white/85">{d}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1.5" /></p></Link></Reveal>
          ))}
        </div>
      </section>

      <DirectorNote />
      <Branches />

      <CtaBand title="In case of emergency, we're always here" text={`Call ${site.phone} any time - day or night.`} />
    </>
  );
}
