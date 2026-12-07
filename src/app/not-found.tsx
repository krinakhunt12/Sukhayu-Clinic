import Link from "next/link";
import PageHero from "@/components/PageHero";
import Ecg from "@/components/Ecg";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" crumbs={[{ label: "404" }]} scene="heart" hue={350} />
      <section className="container-site py-20 text-center">
        <p className="beat inline-block text-9xl font-light text-brand">404</p>
        <div className="mt-2 flex justify-center"><Ecg width={240} /></div>
        <p className="mt-6 text-muted">This page has flatlined - it does not exist or has moved.</p>
        <Link href="/" className="btn btn-primary mt-8">Back to Home</Link>
      </section>
    </>
  );
}
