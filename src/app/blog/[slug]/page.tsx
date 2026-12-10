import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, CheckCircle2, Clock, User } from "lucide-react";
import PageHero from "@/components/PageHero";
import Scene from "@/components/Scene";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { PostCard } from "@/components/Cards";
import { AuthorCard, CtaBand } from "@/components/Blocks";
import { Newsletter } from "@/components/Filters";
import { formatDate, getPost, posts } from "@/data/site";
import { categoryScene } from "@/data/extra";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return {
    title: p?.title ?? "Post",
    description: p?.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: p?.title ?? "Post",
      description: p?.excerpt,
      type: "article",
      publishedTime: p?.date,
      url: `/blog/${slug}`,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const idx = posts.findIndex((x) => x.slug === p.slug);
  const next = posts[(idx + 1) % posts.length];
  const related = posts.filter((x) => x.slug !== p.slug && x.category !== p.category).slice(0, 3);
  const takeaways = p.content.slice(1).map((c) => c.split(". ")[0].replace(/\.$/, ""));
  const scene = categoryScene[p.category] ?? "building";

  return (
    <>
      <PageHero title={p.title} crumbs={[{ label: "Blog", href: "/blog" }, { label: p.category }]} scene={scene} hue={p.hue} />
      <section className="container-site grid gap-12 py-16 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <Reveal variant="zoom" className="aspect-[16/8] overflow-hidden shadow-xl"><Scene name={scene} hue={p.hue} label={p.title} /></Reveal>
          <div className="my-6 flex flex-wrap gap-5 text-sm text-muted">
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-brand" />{formatDate(p.date)}</span>
            <span className="flex items-center gap-1.5"><User className="h-4 w-4 text-brand" />{p.author}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" />{p.readTime}</span>
          </div>
          <Reveal className="border-l-4 border-brand bg-brand-light p-6">
            <h3 className="mb-3 font-semibold">Key takeaways</h3>
            <ul className="space-y-2 text-sm">{takeaways.map((t) => <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{t}.</li>)}</ul>
          </Reveal>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink/85">
            {p.content.map((c, i) => <Reveal as="p" key={i} variant="up" className={i === 0 ? "text-xl text-ink first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-light first-letter:text-brand" : ""}>{c}</Reveal>)}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">{[p.category, "Health", "Prevention", "Wellness"].map((t) => <span key={t} className="bg-soft px-3 py-1 text-xs uppercase tracking-wider text-muted">#{t}</span>)}</div>
          <div className="mt-8"><AuthorCard name={p.author} /></div>
          <p className="mt-8 border-t border-slate-200 pt-6 text-sm text-muted">This article is for general information and is not a substitute for professional medical advice.</p>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <Reveal variant="right" className="border border-slate-200 p-7">
            <h3 className="mb-3 text-lg font-medium">Recent posts</h3>
            <ul className="divide-y divide-slate-100 text-sm">{posts.filter((x) => x.slug !== p.slug).slice(0, 4).map((x) => (
              <li key={x.slug}><Link href={`/blog/${x.slug}`} className="flex items-center gap-3 py-3 hover:text-brand"><span className="hex block h-12 w-12 shrink-0 overflow-hidden"><Scene name={categoryScene[x.category] ?? "building"} hue={x.hue} /></span>{x.title}</Link></li>))}</ul>
          </Reveal>
          <Reveal variant="right" delay={100} className="bg-navy p-7 text-white">
            <h3 className="text-xl font-light">Next article</h3><p className="mt-2 text-sm text-white/80">{next.title}</p>
            <Link href={`/blog/${next.slug}`} className="btn btn-primary mt-5">Read</Link>
          </Reveal>
        </aside>
      </section>

      <section className="bg-soft py-20">
        <div className="container-site">
          <SectionTitle eyebrow="Keep reading" title="You might also like" />
          <div className="grid gap-6 md:grid-cols-3">{related.map((x, i) => <Reveal key={x.slug} delay={i * 100}><PostCard p={x} /></Reveal>)}</div>
        </div>
      </section>
      <section className="bg-navy py-12 text-white"><div className="container-site flex flex-col items-center justify-between gap-5 md:flex-row"><h2 className="text-2xl font-light">Never miss a health tip</h2><Newsletter /></div></section>
      <CtaBand />
    </>
  );
}
