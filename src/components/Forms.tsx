"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { departments, doctors } from "@/data/site";

function Done({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  return (
    <div className="border border-brand/30 bg-brand-light p-10 text-center">
      <CheckCircle2 className="mx-auto h-14 w-14 text-brand" />
      <h3 className="mt-4 text-2xl font-medium">{title}</h3>
      <p className="mt-2 text-muted">{text}</p>
      <button onClick={onReset} className="btn btn-primary mt-6">Send another</button>
    </div>
  );
}

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block"><span className="mb-1.5 block text-sm font-semibold">{label}</span>{children}</label>
);

export function AppointmentForm({ defaultDept = "", defaultDoctor = "" }: { defaultDept?: string; defaultDoctor?: string }) {
  const [sent, setSent] = useState(false);
  const [dept, setDept] = useState(defaultDept);
  const today = new Date().toISOString().split("T")[0];
  if (sent) return <Done title="Appointment request received" text="Our reception will confirm your slot by phone or email within a few hours." onReset={() => setSent(false)} />;
  return (
    <form onSubmit={(e) => { e.preventDefault(); /* TODO: POST to your API route / email service */ setSent(true); }} className="grid gap-5 md:grid-cols-2">
      <Field label="Full name"><input required name="name" className="input" placeholder="Your name" /></Field>
      <Field label="Phone"><input required type="tel" name="phone" className="input" placeholder="+91 ..." /></Field>
      <Field label="Email"><input type="email" name="email" className="input" placeholder="you@example.com" /></Field>
      <Field label="Department">
        <select required name="dept" value={dept} onChange={(e) => setDept(e.target.value)} className="input">
          <option value="">Select department</option>
          {departments.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
        </select>
      </Field>
      <Field label="Doctor">
        <select name="doctor" defaultValue={defaultDoctor} className="input">
          <option value="">Any available doctor</option>
          {doctors.filter((d) => !dept || d.dept === dept).map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
        </select>
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Date"><input required type="date" min={today} name="date" className="input" /></Field>
        <Field label="Time">
          <select required name="time" className="input"><option value="">Select</option>
            {["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>
      <div className="md:col-span-2"><Field label="Reason for visit"><textarea name="msg" rows={4} className="input" placeholder="Briefly describe your concern" /></Field></div>
      <div className="md:col-span-2"><button className="btn btn-primary">Request Appointment</button></div>
    </form>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <Done title="Message sent" text="Thank you for reaching out. We will reply shortly." onReset={() => setSent(false)} />;
  return (
    <form onSubmit={(e) => { e.preventDefault(); /* TODO: POST to your API route / email service */ setSent(true); }} className="grid gap-5 md:grid-cols-2">
      <Field label="Name"><input required className="input" placeholder="Your name" /></Field>
      <Field label="Email"><input required type="email" className="input" placeholder="you@example.com" /></Field>
      <div className="md:col-span-2"><Field label="Subject"><input className="input" placeholder="How can we help?" /></Field></div>
      <div className="md:col-span-2"><Field label="Message"><textarea required rows={6} className="input" placeholder="Write your message" /></Field></div>
      <div className="md:col-span-2"><button className="btn btn-primary">Send Message</button></div>
    </form>
  );
}
