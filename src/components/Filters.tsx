"use client";
import { useMemo, useState } from "react";
import { Search, Send, CheckCircle2 } from "lucide-react";
import { DoctorCard, PostCard } from "./Cards";
import Accordion from "./Accordion";
import { departments, doctors, posts, faqs } from "@/data/site";

const pill = (a: boolean) => `px-4 py-2 text-sm font-medium transition ${a ? "bg-brand text-white" : "bg-soft hover:bg-brand-light"}`;

export function DoctorsGrid() {
  const [dept, setDept] = useState("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => doctors.filter((d) => (dept === "all" || d.dept === dept) && d.name.toLowerCase().includes(q.toLowerCase())), [dept, q]);
  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <button className={pill(dept === "all")} onClick={() => setDept("all")}>All</button>
          {departments.map((d) => <button key={d.slug} className={pill(dept === d.slug)} onClick={() => setDept(d.slug)}>{d.name.split(" ")[0]}</button>)}
        </div>
        <label className="relative block md:w-72"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search doctor by name" className="input pl-10" /></label>
      </div>
      {list.length === 0 ? <p className="py-16 text-center text-muted">No doctors match your search.</p> : (
        <div key={dept + q} className="stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{list.map((d) => <div key={d.slug}><DoctorCard d={d} /></div>)}</div>
      )}
    </div>
  );
}

export function BlogGrid() {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">{cats.map((c) => <button key={c} className={pill(cat === c)} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div key={cat} className="stagger grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((p) => <div key={p.slug}><PostCard p={p} /></div>)}</div>
    </div>
  );
}

export function FaqView() {
  const [q, setQ] = useState("");
  const items = faqs.filter((f) => (f.q + f.a).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <label className="relative mb-6 block"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions..." className="input pl-12" /></label>
      {items.length ? <Accordion key={q} items={items} /> : <p className="py-10 text-center text-muted">No questions found. Try another keyword or contact us.</p>}
    </div>
  );
}

export function Newsletter() {
  const [done, setDone] = useState(false);
  if (done) return <p className="flex items-center gap-2 text-white"><CheckCircle2 className="h-5 w-5" /> Thanks - you are subscribed!</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); /* TODO: connect to your email provider */ setDone(true); }} className="flex w-full max-w-md">
      <input required type="email" placeholder="Your email address" className="input min-w-0 flex-1 text-ink" />
      <button className="btn btn-primary shrink-0"><Send className="h-4 w-4" />Subscribe</button>
    </form>
  );
}
