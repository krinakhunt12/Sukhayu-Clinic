"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, Phone, Mail, Clock } from "lucide-react";
import Logo from "./Logo";
import { departments, navigation, site } from "@/data/site";

type Child = { label: string; href: string };

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); setSub(null); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const kids = (c: unknown): Child[] =>
    c === "departments" ? departments.map((d) => ({ label: d.name, href: `/departments/${d.slug}` })) : (c as Child[]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-slate-200/80 bg-white/95 shadow-md backdrop-blur-md" : "bg-white shadow-sm"}`}>
      <div className="hidden bg-navy-dark text-xs text-white/85 md:block">
        <div className="container-site flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone className="h-3.5 w-3.5" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white"><Mail className="h-3.5 w-3.5" />{site.email}</a>
          </div>
          <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5" />Mon - Thu 8.00 - 17.00 · Fri 9.00 - 18.00</span>
        </div>
      </div>

      <div className={`container-site flex items-center justify-between transition-all ${scrolled ? "py-2" : "py-3"}`}>
        <Logo />
        <nav className="hidden items-stretch xl:flex" aria-label="Main">
          {navigation.map((item) => {
            const children = "children" in item ? kids(item.children) : null;
            const active = isActive(item.href);
            return (
              <div key={item.label} className="group relative">
                <Link href={item.href}
                  className={`relative flex h-14 items-center gap-1 px-2.5 text-[15px] font-medium transition ${active ? "text-brand after:absolute after:inset-x-2.5 after:bottom-2 after:h-0.5 after:rounded-full after:bg-brand" : "text-ink/80 hover:text-brand"}`}>
                  {item.label}{children && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
                </Link>
                {children && (
                  <div className="invisible absolute left-0 top-full min-w-56 translate-y-2 overflow-hidden rounded-b-2xl border-t-2 border-brand bg-white opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {children.map((c) => (
                      <Link key={c.href} href={c.href} className={`block px-5 py-3 text-sm hover:bg-brand-light hover:text-brand ${pathname === c.href ? "text-brand" : "text-ink/80"}`}>{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link href="/appointment" className="btn btn-accent ml-2 self-center whitespace-nowrap px-5">Book Now</Link>
        </nav>
        <button className="p-2 xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <nav className="max-h-[75vh] overflow-y-auto border-t border-slate-200 bg-white xl:hidden" aria-label="Mobile">
          {navigation.map((item) => {
            const children = "children" in item ? kids(item.children) : null;
            return (
              <div key={item.label} className="border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <Link href={item.href} className={`flex-1 px-5 py-4 text-base font-medium ${isActive(item.href) ? "text-brand" : ""}`}>{item.label}</Link>
                  {children && (
                    <button className="px-5 py-4" aria-label={`Toggle ${item.label}`} onClick={() => setSub(sub === item.label ? null : item.label)}>
                      <ChevronDown className={`h-4 w-4 transition ${sub === item.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {children && sub === item.label && (
                  <div className="bg-soft">
                    {children.map((c) => <Link key={c.href} href={c.href} className="block px-8 py-3 text-sm text-ink/80">{c.label}</Link>)}
                  </div>
                )}
              </div>
            );
          })}
          <div className="p-5"><Link href="/appointment" className="btn btn-accent w-full justify-center">Book Appointment</Link></div>
        </nav>
      )}
    </header>
  );
}
