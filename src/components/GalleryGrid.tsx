"use client";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Scene from "./Scene";
import { galleryScene } from "@/data/extra";
import { gallery, galleryCategories } from "@/data/site";

export default function GalleryGrid() {
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState<number | null>(null);
  const items = gallery.filter((g) => cat === "All" || g.cat === cat);

  useEffect(() => {
    if (sel === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSel(null);
      if (e.key === "ArrowRight") setSel((s) => (s === null ? s : (s + 1) % items.length));
      if (e.key === "ArrowLeft") setSel((s) => (s === null ? s : (s - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [sel, items.length]);

  const cur = sel !== null ? items[sel] : null;
  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {galleryCategories.map((c) => (
          <button key={c} onClick={() => { setCat(c); setSel(null); }}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${cat === c ? "bg-brand text-white shadow-sm" : "bg-soft text-ink/80 hover:bg-brand-light hover:text-brand-dark"}`}>{c}</button>
        ))}
      </div>
      <div key={cat} className="stagger grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {items.map((g, i) => (
          <button key={g.id} onClick={() => setSel(i)} className={`group relative block overflow-hidden rounded-2xl text-left shadow-sm ring-1 ring-black/5 transition hover:shadow-xl ${g.ratio === "tall" ? "row-span-2" : ""}`}>
            <div className={`img-zoom overflow-hidden ${g.ratio === "tall" ? "aspect-[3/4.2]" : "aspect-[4/3]"}`}><Scene name={galleryScene[g.id]} hue={g.hue} label={g.title} /></div>
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-navy-dark/90 p-3.5 text-sm font-medium text-white backdrop-blur-sm transition duration-300 group-hover:translate-y-0">{g.title}<span className="block text-xs font-normal text-white/70">{g.cat}</span></span>
          </button>
        ))}
      </div>
      {cur && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4" role="dialog" aria-modal onClick={() => setSel(null)}>
          <button className="absolute right-5 top-5 text-white" aria-label="Close"><X className="h-8 w-8" /></button>
          <button className="absolute left-4 text-white" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setSel((sel! - 1 + items.length) % items.length); }}><ChevronLeft className="h-10 w-10" /></button>
          <button className="absolute right-4 text-white" aria-label="Next" onClick={(e) => { e.stopPropagation(); setSel((sel! + 1) % items.length); }}><ChevronRight className="h-10 w-10" /></button>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-3xl">
            <div className="aspect-[4/3] w-full overflow-hidden"><Scene name={galleryScene[cur.id]} hue={cur.hue} label={cur.title} /></div>
            <p className="mt-3 text-center text-white">{cur.title} <span className="text-white/60">· {cur.cat}</span></p>
          </div>
        </div>
      )}
    </div>
  );
}
