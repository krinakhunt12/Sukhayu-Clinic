import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TimetableView from "@/components/TimetableView";
import { CtaBand } from "@/components/Blocks";

export const metadata: Metadata = { title: "Doctors Timetable" };

export default function Timetable() {
  return (
    <>
      <PageHero title="Doctors Timetable" crumbs={[{ label: "Timetable" }]} subtitle="Filter by day or department and book your preferred slot." scene="calendar" hue={225} />
      <section className="container-site py-16"><TimetableView /></section>
      <CtaBand title="Can't find a convenient slot?" text="Call us - we often have same-day cancellations." />
    </>
  );
}
