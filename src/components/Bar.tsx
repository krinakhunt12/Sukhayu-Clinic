"use client";
import { useEffect, useRef, useState } from "react";

export default function Bar({ label, value }: { label: string; value: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref}>
      <div className="mb-1.5 flex justify-between text-sm font-medium"><span>{label}</span><span className="text-brand">{value}%</span></div>
      <div className="h-2 overflow-hidden bg-slate-200"><div className={`bar-fill h-full bg-gradient-to-r from-brand to-brand-dark ${on ? "in" : ""}`} style={{ width: `${value}%` }} /></div>
    </div>
  );
}
