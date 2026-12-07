import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-accent text-center text-sm text-white">
      <Link href="/events" className="inline-flex items-center gap-2 px-4 py-2 font-medium hover:underline">
        Free Heart Health Camp · 17 January 2027 - register your interest <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
