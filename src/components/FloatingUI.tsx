"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

export default function FloatingUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  const [cookie, setCookie] = useState(false);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement; const y = window.scrollY;
      h.style.setProperty("--sy", String(y));
      setP(h.scrollHeight - h.clientHeight > 0 ? y / (h.scrollHeight - h.clientHeight) : 0);
      setShow(y > 600);
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    try { if (!localStorage.getItem("cookie-ok")) setCookie(true); } catch { setCookie(true); }
    return () => window.removeEventListener("scroll", on);
  }, []);
  const accept = () => { try { localStorage.setItem("cookie-ok", "1"); } catch {} setCookie(false); };
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-accent" style={{ transform: `scaleX(${p})` }} aria-hidden />
      <div className="fixed bottom-5 left-5 z-40 flex flex-col gap-3">
        <a href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-110"><MessageCircle className="h-6 w-6" /></a>
        <a href={site.phoneHref} aria-label="Call emergency" className="pulse-ring grid h-12 w-12 place-items-center rounded-full bg-[#e5484d] text-white shadow-xl"><Phone className="relative z-10 h-5 w-5" /></a>
      </div>
      <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-navy text-white shadow-xl transition ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}><ArrowUp className="h-5 w-5" /></button>
      {cookie && (
        <div className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-2xl flex-col items-start gap-3 rounded-2xl bg-navy-dark p-5 text-sm text-white shadow-2xl sm:flex-row sm:items-center md:left-24">
          <p className="flex-1 text-white/85">We use cookies to improve your experience. See our <Link href="/privacy" className="underline">privacy policy</Link>.</p>
          <button onClick={accept} className="btn btn-accent shrink-0 py-2">Got it</button>
        </div>
      )}
    </>
  );
}
