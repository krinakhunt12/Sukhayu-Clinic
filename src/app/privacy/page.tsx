import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections: [string, string][] = [
  ["Information we collect", "We collect the details you give us when you book an appointment, register as a patient or contact us - such as name, phone, email, health concerns and insurance information."],
  ["How we use it", "Your information is used to provide care, schedule visits, share reports, process payments and send reminders. We do not sell personal data."],
  ["Medical confidentiality", "Clinical information is accessible only to the care team involved in your treatment and is protected by our professional confidentiality obligations."],
  ["Sharing", "We share data only with your consent, with insurers you ask us to bill, or where law requires it."],
  ["Security", "Records are stored on secured systems with role-based access, and staff receive regular privacy training."],
  ["Your choices", "You can request access, correction or a copy of your records, and opt out of non-essential communication at any time."],
  ["Contact", `Questions about privacy? Email ${site.email} or call ${site.phone}.`],
];

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ label: "Privacy" }]} subtitle="How we handle your information." scene="building" hue={215} />
      <section className="container-site max-w-3xl space-y-8 py-20">
        <p className="text-sm text-muted">Sample policy text - have it reviewed by your legal advisor before publishing.</p>
        {sections.map(([t, d], i) => <Reveal key={t}><h2 className="text-2xl font-light"><span className="mr-3 text-brand">{i + 1}.</span>{t}</h2><p className="mt-2 leading-relaxed text-muted">{d}</p></Reveal>)}
      </section>
    </>
  );
}
