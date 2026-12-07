"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import Scene from "./Scene";
import { days, departments, doctors } from "@/data/site";
import { Circle } from "lucide-react";

export default function TimetableView() {
  const [dept, setDept] = useState("all");
  const [day, setDay] = useState("all");

  const rows = useMemo(() => {
    const out: { day: string; time: string; doc: (typeof doctors)[number] }[] = [];
    doctors.forEach((d) => d.schedule.forEach((s) => out.push({ ...s, doc: d })));
    return out.filter((r) => (dept === "all" || r.doc.dept === dept) && (day === "all" || r.day === day));
  }, [dept, day]);

  const today = days[(new Date().getDay() + 6) % 7] ?? "Monday";
  const availToday = doctors.filter((d) => d.schedule.some((s) => s.day === today));

  const pill = (active: boolean) => `px-4 py-2 text-sm font-medium transition ${active ? "bg-brand text-white" : "bg-soft text-ink/80 hover:bg-brand-light"}`;

  return (
    <div>
      <div className="mb-10 border border-brand/30 bg-brand-light p-6">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-dark"><Circle className="h-3 w-3 animate-pulse fill-green-500 text-green-500" />Available today · {today}</p>
        {availToday.length === 0 ? <p className="text-sm text-muted">No scheduled sessions today. Emergency care is always open.</p> : (
          <div className="flex flex-wrap gap-4">{availToday.map((d) => (
            <Link key={d.slug} href={`/doctors/${d.slug}`} className="group flex items-center gap-3 bg-white py-2 pl-2 pr-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="block h-11 w-11 overflow-hidden rounded-full"><Scene name="doctor" slug={d.slug} hue={d.hue} /></span>
              <span className="text-sm"><span className="block font-medium group-hover:text-brand">{d.name}</span><span className="text-xs text-muted">{d.role}</span></span>
            </Link>))}</div>)}
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button className={pill(day === "all")} onClick={() => setDay("all")}>All days</button>
        {days.map((d) => <button key={d} className={pill(day === d)} onClick={() => setDay(d)}>{d}</button>)}
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button className={pill(dept === "all")} onClick={() => setDept("all")}>All departments</button>
        {departments.map((d) => <button key={d.slug} className={pill(dept === d.slug)} onClick={() => setDept(d.slug)}>{d.name}</button>)}
      </div>

      {rows.length === 0 ? <p className="py-10 text-center text-muted">No sessions match your filters.</p> : (
        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy text-white"><tr>
              <th className="px-5 py-3 font-semibold">Day</th><th className="px-5 py-3 font-semibold">Time</th>
              <th className="px-5 py-3 font-semibold">Doctor</th><th className="px-5 py-3 font-semibold">Department</th><th className="px-5 py-3" />
            </tr></thead>
            <tbody key={dept + day} className="stagger [&>tr]:table-row">
              {[...rows].sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day) || a.time.localeCompare(b.time)).map((r, i) => (
                <tr key={i} className="border-t border-slate-100 even:bg-soft/60 hover:bg-brand-light">
                  <td className="px-5 py-3.5 font-medium">{r.day}{r.day === today && <span className="ml-2 bg-green-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-green-700">Today</span>}</td>
                  <td className="px-5 py-3.5">{r.time}</td>
                  <td className="px-5 py-3.5"><Link href={`/doctors/${r.doc.slug}`} className="font-medium hover:text-brand">{r.doc.name}</Link></td>
                  <td className="px-5 py-3.5 text-muted">{departments.find((x) => x.slug === r.doc.dept)?.name}</td>
                  <td className="px-5 py-3.5 text-right"><Link href={`/appointment?doctor=${r.doc.slug}&dept=${r.doc.dept}`} className="text-xs font-semibold uppercase tracking-wider text-brand hover:underline">Book</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
