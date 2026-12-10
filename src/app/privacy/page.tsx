import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections: [string, string][] = [
  ["Information we collect", "We collect the details you give us when you book an appointment, register as a patient or contact us - such as name, phone, email, health concerns and insurance information."],
  ["How we use it", "Your information is used to provide care, schedule visits, share reports, process payments and send reminders. We do not sell personal data."],
  ["Cookies & local caching", "We use strictly necessary cookies (such as sukhayu_consent) to store your privacy choices, and optional performance and personalization cookies to cache static assets efficiently and remember your preferred department or doctor for faster booking."],
  ["Medical confidentiality", "Clinical information is accessible only to the care team involved in your treatment and is protected by our professional confidentiality obligations."],
  ["Sharing", "We share data only with your consent, with insurers you ask us to bill, or where law requires it."],
  ["Security", "Records are stored on secured systems with role-based access, and staff receive regular privacy training."],
  ["Your choices", "You can request access, correction or a copy of your records, manage your cookie preferences at any time from the footer, and opt out of non-essential communication."],
  ["Contact", `Questions about privacy? Email ${site.email} or call ${site.phone}.`],
];

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy & Cookie Policy" crumbs={[{ label: "Privacy" }]} subtitle="How we handle your personal information and cookie preferences." scene="building" hue={215} />
      <section className="container-site max-w-3xl space-y-8 py-20">
        <p className="rounded-2xl bg-soft p-4 text-sm text-muted">Last updated: December 2026 · {site.name} {site.suffix}, Ahmedabad.</p>
        {sections.map(([t, d], i) => <Reveal key={t}><h2 className="text-2xl font-light text-navy"><span className="mr-3 text-brand">{i + 1}.</span>{t}</h2><p className="mt-2 leading-relaxed text-muted">{d}</p></Reveal>)}
      </section>
    </>
  );
}
