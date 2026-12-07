import type { Metadata } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/fraunces/300.css";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import FloatingUI from "@/components/FloatingUI";
import { site } from "@/data/site";

const title = `${site.name} ${site.suffix} - ${site.tagline}`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name} ${site.suffix}` },
  description: "Multi-specialty clinic in Ahmedabad offering cardiology, pediatrics, maternity, dentistry, dermatology and in-house diagnostics.",
  openGraph: { title, description: site.tagline, type: "website", siteName: `${site.name} ${site.suffix}`, locale: "en_IN" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "MedicalClinic", name: `${site.name} ${site.suffix}`, url: site.url,
  telephone: site.phone, email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "12 Ring Road Square, Satellite", addressLocality: "Ahmedabad", addressRegion: "Gujarat", postalCode: "380015", addressCountry: "IN" },
  openingHours: ["Mo-Th 08:00-17:00", "Fr 09:00-18:00", "Sa 09:00-14:00"],
  medicalSpecialty: ["Cardiology", "Pediatrics", "Neurology", "Orthopedics", "Dentistry", "Gynecology", "Dermatology"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingUI />
        <noscript><style>{".rv,.word,.stagger>*{opacity:1!important;transform:none!important}"}</style></noscript>
      </body>
    </html>
  );
}
