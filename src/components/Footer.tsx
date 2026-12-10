import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import Logo from "./Logo";
import CookieSettingsButton from "./CookieSettingsButton";
import { departments, site } from "@/data/site";

const quick = [
  ["About Us", "/about"], ["Facilities", "/facilities"], ["Services", "/services"], ["Doctors", "/doctors"],
  ["Timetable", "/timetable"], ["Patient Guide", "/patient-info"], ["Emergency", "/emergency"], ["Health Camps", "/events"],
  ["Testimonials", "/testimonials"], ["Gallery", "/gallery"], ["Pricing", "/pricing"], ["FAQ", "/faq"],
  ["Blog", "/blog"], ["Careers", "/careers"], ["Contact", "/contact"], ["Privacy", "/privacy"],
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/80">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">A full-service diagnostic center and medical care clinic providing fast, effective and affordable treatment by certified specialists.</p>
          <div className="mt-5 flex gap-3">{[Facebook, Instagram, Youtube, Linkedin].map((I, i) => <a key={i} href="#" aria-label="Social link" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-accent hover:text-white"><I className="h-4 w-4" /></a>)}</div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Quick Links</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {quick.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-brand">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Departments</h4>
          <ul className="space-y-2 text-sm">
            {departments.slice(0, 6).map((d) => <li key={d.slug}><Link href={`/departments/${d.slug}`} className="hover:text-brand">{d.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{site.address}</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-brand" /><a href={site.phoneHref}>{site.phone}</a></li>
            <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-brand" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-xs md:flex-row">
          <p>© {new Date().getFullYear()} {site.name} {site.suffix}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <CookieSettingsButton />
            <p>For emergencies call <a href={site.phoneHref} className="font-semibold text-white">{site.phone}</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
