"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp, Cookie, MessageCircle, Phone, ShieldCheck, X } from "lucide-react";
import { site } from "@/data/site";
import { getConsent, saveConsent } from "@/lib/cookies";

export default function FloatingUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  const [banner, setBanner] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [personalization, setPersonalization] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const y = window.scrollY;
      h.style.setProperty("--sy", String(y));
      setP(h.scrollHeight - h.clientHeight > 0 ? y / (h.scrollHeight - h.clientHeight) : 0);
      setShow(y > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const existing = getConsent();
    if (!existing) {
      setBanner(true);
    } else {
      setAnalytics(existing.analytics);
      setPersonalization(existing.personalization);
    }

    const openPrefs = () => setPrefsOpen(true);
    window.addEventListener("open-cookie-settings", openPrefs);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("open-cookie-settings", openPrefs);
    };
  }, []);

  const acceptAll = () => {
    saveConsent({ analytics: true, personalization: true });
    setAnalytics(true);
    setPersonalization(true);
    setBanner(false);
    setPrefsOpen(false);
  };

  const essentialOnly = () => {
    saveConsent({ analytics: false, personalization: false });
    setAnalytics(false);
    setPersonalization(false);
    setBanner(false);
    setPrefsOpen(false);
  };

  const saveCustom = () => {
    saveConsent({ analytics, personalization });
    setBanner(false);
    setPrefsOpen(false);
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-accent" style={{ transform: `scaleX(${p})` }} aria-hidden />
      <div className="fixed bottom-5 left-5 z-40 flex flex-col gap-3">
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-110"><MessageCircle className="h-6 w-6" /></a>
        <a href={site.phoneHref} aria-label="Call emergency" className="pulse-ring grid h-12 w-12 place-items-center rounded-full bg-[#e5484d] text-white shadow-xl"><Phone className="relative z-10 h-5 w-5" /></a>
      </div>
      <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-navy text-white shadow-xl transition ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}><ArrowUp className="h-5 w-5" /></button>

      {banner && !prefsOpen && (
        <div role="dialog" aria-label="Cookie consent" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-navy-dark/95 p-5 text-sm text-white shadow-2xl backdrop-blur-md md:left-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <p className="leading-relaxed text-white/85">
                We use essential cookies for site security and optional cookies to remember your preferred clinic branch and improve performance. Read our{" "}
                <Link href="/privacy" className="font-medium text-brand-light underline hover:text-white">Privacy &amp; Cookie Policy</Link>.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button onClick={() => setPrefsOpen(true)} className="rounded-full border border-white/25 px-3.5 py-2 text-xs font-medium text-white/90 transition hover:bg-white/10">Customize</button>
              <button onClick={essentialOnly} className="rounded-full border border-white/25 px-3.5 py-2 text-xs font-medium text-white/90 transition hover:bg-white/10">Essential Only</button>
              <button onClick={acceptAll} className="btn btn-accent py-2 text-xs">Accept All</button>
            </div>
          </div>
        </div>
      )}

      {prefsOpen && (
        <div role="dialog" aria-modal aria-label="Cookie preferences" className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setPrefsOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-3xl bg-white p-6 text-ink shadow-2xl md:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5"><ShieldCheck className="h-5 w-5 text-brand" /><h3 className="text-xl font-semibold text-navy">Cookie Preferences</h3></div>
              <button onClick={() => setPrefsOpen(false)} aria-label="Close cookie preferences" className="rounded-full p-1.5 text-muted hover:bg-soft hover:text-navy"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4 rounded-2xl bg-soft p-4">
                <div><p className="font-semibold text-navy">Essential Cookies</p><p className="mt-1 text-xs text-muted">Required for navigation, booking form state, and security. Always active.</p></div>
                <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-dark">Always On</span>
              </div>
              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-brand/50">
                <div><p className="font-semibold text-navy">Performance &amp; Caching</p><p className="mt-1 text-xs text-muted">Helps us measure page load speed and optimize asset caching.</p></div>
                <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
              </label>
              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-brand/50">
                <div><p className="font-semibold text-navy">Personalization</p><p className="mt-1 text-xs text-muted">Remembers your preferred department and doctor for faster booking.</p></div>
                <input type="checkbox" checked={personalization} onChange={(e) => setPersonalization(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
              </label>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button onClick={essentialOnly} className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-ink hover:bg-soft">Essential Only</button>
              <button onClick={saveCustom} className="btn btn-navy py-2 text-xs">Save Preferences</button>
              <button onClick={acceptAll} className="btn btn-primary py-2 text-xs">Accept All</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
