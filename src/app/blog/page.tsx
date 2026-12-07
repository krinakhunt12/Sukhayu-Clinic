import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { PostCard } from "@/components/Cards";
import { BlogGrid, Newsletter } from "@/components/Filters";
import { posts } from "@/data/site";

export const metadata: Metadata = { title: "Blog" };

export default function Blog() {
  return (
    <>
      <PageHero title="Blog" crumbs={[{ label: "Blog" }]} subtitle="Health advice and clinic news from our doctors." scene="brain" hue={260} />
      <section className="container-site pt-16"><Reveal variant="zoom"><p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand">Featured</p><PostCard p={posts[0]} wide /></Reveal></section>
      <section className="container-site py-16"><BlogGrid /></section>
      <section className="bg-navy py-14 text-white">
        <div className="container-site flex flex-col items-center justify-between gap-6 md:flex-row">
          <Reveal variant="left"><h2 className="text-3xl font-light">Get health tips in your inbox</h2><p className="mt-1 text-white/75">One useful email a month. No spam.</p></Reveal>
          <Reveal variant="right" className="w-full md:w-auto"><Newsletter /></Reveal>
        </div>
      </section>
    </>
  );
}
