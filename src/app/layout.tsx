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
const description = "Multi-specialty clinic in Ahmedabad offering cardiology, neurology, pediatrics, orthopedics, maternity, dentistry, dermatology, and in-house NABL diagnostics.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name} ${site.suffix}` },
  description,
  keywords: [
    "Sukhayu Clinic", "multi-specialty clinic Ahmedabad", "cardiologist Ahmedabad",
    "pediatrician Satellite Ahmedabad", "family birth center", "diagnostic lab Ahmedabad",
    "dentist Ahmedabad", "orthopedics", "dermatology", "neurology",
  ],
  authors: [{ name: `${site.name} ${site.suffix}` }],
  creator: `${site.name} ${site.suffix}`,
  publisher: `${site.name} ${site.suffix}`,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    siteName: `${site.name} ${site.suffix}`,
    locale: "en_IN",
    images: [{ url: "/images/building.jpg", width: 1200, height: 675, alt: `${site.name} ${site.suffix} building` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/building.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "MedicalClinic", name: `${site.name} ${site.suffix}`, url: site.url,
  description,
  image: `${site.url}/images/building.jpg`,
  telephone: site.phone, email: site.email, priceRange: "₹₹",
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
