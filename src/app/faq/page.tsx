import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Scene from "@/components/Scene";
import { FaqView } from "@/components/Filters";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "FAQ" };

export default function Faq() {
  return (
    <>
      <PageHero title="Frequently Asked Questions" crumbs={[{ label: "About", href: "/about" }, { label: "FAQ" }]} scene="reception" hue={210} />
      <section className="container-site grid gap-12 py-20 lg:grid-cols-3">
        <Reveal className="lg:col-span-2"><FaqView /></Reveal>
        <Reveal variant="right" className="space-y-6">
          <div className="overflow-hidden bg-navy text-white">
            <div className="aspect-[16/10]"><Scene name="reception" hue={205} /></div>
            <div className="p-7"><h3 className="text-xl font-light">Still have questions?</h3><p className="mt-2 text-sm text-white/80">Our reception team is happy to help.</p>
              <a href={site.phoneHref} className="btn btn-primary mt-5"><Phone className="h-4 w-4" />{site.phone}</a>
              <Link href="/contact" className="mt-4 block text-sm underline underline-offset-4">Or send us a message</Link></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
