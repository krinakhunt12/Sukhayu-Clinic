import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { ContactForm } from "@/components/Forms";
import { Branches } from "@/components/Blocks";
import { departments, site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  const info = [
    { I: MapPin, t: "Address", v: site.address },
    { I: Phone, t: "Phone", v: site.phone, href: site.phoneHref },
    { I: Mail, t: "Email", v: site.email, href: `mailto:${site.email}` },
    { I: Clock, t: "Hours", v: "Mon - Thu 8.00 - 17.00 · Fri 9.00 - 18.00 · Sat 9.00 - 14.00" },
  ];
  return (
    <>
      <PageHero title="Contact Us" crumbs={[{ label: "Contact" }]} subtitle="We usually reply within one working day." scene="reception" hue={200} />
      <section className="container-site py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {info.map(({ I, t, v, href }, i) => (
            <Reveal key={t} variant="flip" delay={i * 90} className="group bg-soft p-6 text-center transition hover:-translate-y-1 hover:bg-white hover:shadow-xl">
              <span className="hex pulse-ring mx-auto grid h-14 w-14 place-items-center bg-brand text-white"><I className="relative z-10 h-6 w-6" /></span>
              <h3 className="mt-3 font-semibold">{t}</h3>{href ? <a href={href} className="text-sm text-muted hover:text-brand">{v}</a> : <p className="text-sm text-muted">{v}</p>}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-site grid gap-12 pb-20 lg:grid-cols-5">
        <Reveal variant="left" className="lg:col-span-3"><SectionTitle title="Send us a message" /><ContactForm /></Reveal>
        <Reveal variant="right" className="lg:col-span-2">
          <SectionTitle title="Department lines" />
          <ul className="divide-y divide-slate-100 border border-slate-200 text-sm">
            {departments.map((d, i) => (
              <li key={d.slug}><Link href={`/departments/${d.slug}`} className="flex items-center justify-between gap-3 px-5 py-3 transition hover:bg-brand-light">
                <span className="flex items-center gap-3"><Icon name={d.icon} className="h-4 w-4 text-brand" />{d.name}</span><span className="text-muted">Ext. {101 + i}</span></Link></li>
            ))}
          </ul>
          <div className="mt-6 bg-[#e5484d] p-6 text-white"><p className="text-xs uppercase tracking-widest text-white/80">24/7 Emergency</p><a href={site.phoneHref} className="mt-1 block text-2xl font-light">{site.phone}</a></div>
        </Reveal>
      </section>

      <Branches />
      <section className="h-96 w-full">
        <iframe title="Clinic location map" className="h-full w-full border-0" loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=72.50%2C23.00%2C72.60%2C23.06&layer=mapnik" />
      </section>
    </>
  );
}
