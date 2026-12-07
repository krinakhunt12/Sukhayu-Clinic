import Link from "next/link";
import { site } from "@/data/site";

export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="15" fill="#0f9d8c" />
      <circle cx="24" cy="15.5" r="5.2" fill="#ff7a59" />
      <path d="M24 39 C24 29 16.5 24.5 9.5 25.5 C9.5 33.5 15.5 39 24 39 Z" fill="#fff" />
      <path d="M24 39 C24 27.5 31.5 22 39 22.8 C39 32 32.5 39 24 39 Z" fill="#fff" fillOpacity=".88" />
      <path d="M24 39 V27" stroke="#0f9d8c" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} ${site.suffix} home`}>
      <LogoMark />
      <span className="leading-none">
        <span className={`font-display block text-[1.7rem] font-semibold tracking-tight ${light ? "text-white" : "text-navy"}`}>{site.name}</span>
        <span className={`mt-1 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[.22em] ${light ? "text-white/70" : "text-brand"}`}>{site.suffix} · Ahmedabad</span>
      </span>
    </Link>
  );
}
