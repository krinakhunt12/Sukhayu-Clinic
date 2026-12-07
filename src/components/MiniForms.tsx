"use client";
import { useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { departments } from "@/data/site";

const Done = ({ t }: { t: string }) => (
  <div className="border border-brand/30 bg-brand-light p-8 text-center"><CheckCircle2 className="mx-auto h-12 w-12 text-brand" /><p className="mt-3 text-lg">{t}</p></div>
);
const F = ({ l, children }: { l: string; children: React.ReactNode }) => <label className="block"><span className="mb-1.5 block text-sm font-semibold">{l}</span>{children}</label>;

export function ApplyForm({ roles }: { roles: string[] }) {
  const [ok, setOk] = useState(false);
  if (ok) return <Done t="Application received - our HR team will be in touch." />;
  return (
    <form onSubmit={(e) => { e.preventDefault(); /* TODO: send to your HR inbox / API */ setOk(true); }} className="grid gap-5 md:grid-cols-2">
      <F l="Full name"><input required className="input" /></F>
      <F l="Email"><input required type="email" className="input" /></F>
      <F l="Phone"><input required type="tel" className="input" /></F>
      <F l="Role"><select className="input">{roles.map((r) => <option key={r}>{r}</option>)}<option>Other / general application</option></select></F>
      <div className="md:col-span-2"><F l="Resume link or short note"><textarea rows={4} className="input" /></F></div>
      <div className="md:col-span-2"><button className="btn btn-primary">Submit Application</button></div>
    </form>
  );
}

export function ReviewForm() {
  const [ok, setOk] = useState(false);
  const [r, setR] = useState(5);
  if (ok) return <Done t="Thank you for your feedback!" />;
  return (
    <form onSubmit={(e) => { e.preventDefault(); /* TODO: save review */ setOk(true); }} className="grid gap-5 md:grid-cols-2">
      <F l="Your name"><input required className="input" /></F>
      <F l="Department"><select className="input">{departments.map((d) => <option key={d.slug}>{d.name}</option>)}</select></F>
      <div className="md:col-span-2"><span className="mb-1.5 block text-sm font-semibold">Rating</span>
        <div className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} aria-label={`${n} stars`} onClick={() => setR(n)}><Star className={`h-7 w-7 transition hover:scale-125 ${n <= r ? "fill-[#ffb400] text-[#ffb400]" : "text-slate-300"}`} /></button>)}</div></div>
      <div className="md:col-span-2"><F l="Your experience"><textarea required rows={4} className="input" /></F></div>
      <div className="md:col-span-2"><button className="btn btn-primary">Share Review</button></div>
    </form>
  );
}
