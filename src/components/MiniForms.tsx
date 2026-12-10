"use client";
import { useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { departments } from "@/data/site";
import { sanitizeText } from "@/lib/security";

const Done = ({ t }: { t: string }) => (
  <div className="rounded-2xl border border-brand/30 bg-brand-light p-8 text-center"><CheckCircle2 className="mx-auto h-12 w-12 text-brand" /><p className="mt-3 text-lg">{t}</p></div>
);
const F = ({ l, children }: { l: string; children: React.ReactNode }) => <label className="block"><span className="mb-1.5 block text-sm font-semibold">{l}</span>{children}</label>;

async function postMiniForm(type: "apply" | "review", form: HTMLFormElement, extra?: Record<string, string>) {
  const fd = new FormData(form);
  const payload: Record<string, string> = { type, ...extra };
  fd.forEach((v, k) => { payload[k] = sanitizeText(String(v), 1000); });
  const res = await fetch("/api/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error ?? "Submission failed.");
  }
}

export function ApplyForm({ roles }: { roles: string[] }) {
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  if (ok) return <Done t="Application received - our HR team will be in touch." />;
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        setBusy(true);
        try {
          await postMiniForm("apply", e.currentTarget);
          setOk(true);
        } catch (ex) {
          setErr(ex instanceof Error ? ex.message : "Submission failed.");
        } finally {
          setBusy(false);
        }
      }}
      className="grid gap-5 md:grid-cols-2"
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <F l="Full name"><input required minLength={2} maxLength={100} name="name" className="input" /></F>
      <F l="Email"><input required type="email" maxLength={160} name="email" className="input" /></F>
      <F l="Phone"><input required type="tel" minLength={7} maxLength={20} pattern="[+\d\s()-]{7,20}" name="phone" className="input" /></F>
      <F l="Role"><select name="role" className="input">{roles.map((r) => <option key={r}>{r}</option>)}<option>Other / general application</option></select></F>
      <div className="md:col-span-2"><F l="Resume link or short note"><textarea name="note" maxLength={1000} rows={4} className="input" /></F></div>
      {err && <p role="alert" className="text-sm font-medium text-red-600 md:col-span-2">{err}</p>}
      <div className="md:col-span-2"><button disabled={busy} className="btn btn-primary disabled:opacity-60">{busy ? "Submitting..." : "Submit Application"}</button></div>
    </form>
  );
}

export function ReviewForm() {
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [r, setR] = useState(5);
  if (ok) return <Done t="Thank you for your feedback!" />;
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        setBusy(true);
        try {
          await postMiniForm("review", e.currentTarget, { rating: String(r) });
          setOk(true);
        } catch (ex) {
          setErr(ex instanceof Error ? ex.message : "Submission failed.");
        } finally {
          setBusy(false);
        }
      }}
      className="grid gap-5 md:grid-cols-2"
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <F l="Your name"><input required minLength={2} maxLength={100} name="name" className="input" /></F>
      <F l="Department"><select name="dept" className="input">{departments.map((d) => <option key={d.slug}>{d.name}</option>)}</select></F>
      <div className="md:col-span-2"><span className="mb-1.5 block text-sm font-semibold">Rating</span>
        <div className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} aria-label={`${n} stars`} onClick={() => setR(n)}><Star className={`h-7 w-7 transition hover:scale-125 ${n <= r ? "fill-[#ffb400] text-[#ffb400]" : "text-slate-300"}`} /></button>)}</div></div>
      <div className="md:col-span-2"><F l="Your experience"><textarea required minLength={5} maxLength={1000} name="experience" rows={4} className="input" /></F></div>
      {err && <p role="alert" className="text-sm font-medium text-red-600 md:col-span-2">{err}</p>}
      <div className="md:col-span-2"><button disabled={busy} className="btn btn-primary disabled:opacity-60">{busy ? "Sharing..." : "Share Review"}</button></div>
    </form>
  );
}
