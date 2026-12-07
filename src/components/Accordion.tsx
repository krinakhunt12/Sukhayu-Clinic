"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-slate-200 border border-slate-200 bg-white">
      {items.map((it, i) => (
        <div key={it.q}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-medium hover:text-brand">
            {it.q}
            {open === i ? <Minus className="h-5 w-5 shrink-0 text-brand" /> : <Plus className="h-5 w-5 shrink-0 text-brand" />}
          </button>
          {open === i && <p className="px-6 pb-6 text-muted">{it.a}</p>}
        </div>
      ))}
    </div>
  );
}
