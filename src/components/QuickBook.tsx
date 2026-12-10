"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays, Stethoscope, UserRound } from "lucide-react";
import { departments, doctors } from "@/data/site";
import { getPref, savePref } from "@/lib/cookies";

export default function QuickBook() {
  const r = useRouter();
  const [dept, setDept] = useState("");
  const [doc, setDoc] = useState("");
  useEffect(() => {
    const savedDept = getPref("dept");
    const savedDoc = getPref("doctor");
    if (savedDept) setDept(savedDept);
    if (savedDoc) setDoc(savedDoc);
  }, []);
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    if (dept) savePref("dept", dept);
    if (doc) savePref("doctor", doc);
    const q = new URLSearchParams();
    if (dept) q.set("dept", dept);
    if (doc) q.set("doctor", doc);
    r.push(`/appointment${q.size ? `?${q}` : ""}`);
  };
  const sel = "w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-3 text-sm outline-none focus:border-brand";
  return (
    <form onSubmit={go} className="container-site relative z-20 -mt-10">
      <div className="grid gap-3 rounded-3xl bg-white/95 p-4 shadow-[0_20px_50px_-12px_rgba(18,63,60,0.22)] ring-1 ring-slate-900/5 backdrop-blur-md md:grid-cols-[1fr_1fr_1fr_auto] md:p-5">
        <label className="relative block"><Stethoscope className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand" /><select value={dept} onChange={(e) => { setDept(e.target.value); setDoc(""); }} className={sel} aria-label="Department"><option value="">Select department</option>{departments.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label>
        <label className="relative block"><UserRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand" /><select value={doc} onChange={(e) => setDoc(e.target.value)} className={sel} aria-label="Doctor"><option value="">Any doctor</option>{doctors.filter((d) => !dept || d.dept === dept).map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label>
        <label className="relative block"><CalendarDays className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand" /><input type="date" className={sel} aria-label="Preferred date" min={new Date().toISOString().split("T")[0]} /></label>
        <button className="btn btn-accent justify-center">Book appointment</button>
      </div>
    </form>
  );
}
