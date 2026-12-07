import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { CtaBand } from "@/components/Blocks";

export const metadata: Metadata = { title: "Gallery" };

export default function Gallery() {
  return (
    <>
      <PageHero title="Gallery" crumbs={[{ label: "Gallery" }]} subtitle="A look inside our clinic, team and community events." scene="event" hue={190} />
      <section className="container-site py-16"><GalleryGrid /></section>
      <section className="bg-navy py-12 text-white">
        <div className="container-site grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[[12, "Health camps / year"], [35, "Treatment rooms"], [6, "Play & rest areas"], [1200, "Free checkups given"]].map(([n, l]) => <Reveal key={String(l)} variant="zoom"><p className="text-4xl font-light"><Counter to={n as number} /></p><p className="mt-1 text-xs uppercase tracking-widest text-white/75">{l}</p></Reveal>)}
        </div>
      </section>
      <CtaBand title="Come see us in person" text="Walk in or book a visit - we'd love to show you around." />
    </>
  );
}
