import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  BASE_URL,
  EMAIL,
  GITHUB_URL,
  KRATAK_OPIS,
  LINKEDIN_URL,
  NASLOV,
  OBLASTI_ZNANJA,
  STUDIO_URL,
} from "@/lib/profil";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `Mihajlo Stamenković — ${NASLOV}`,
    template: "%s — Mihajlo Stamenković",
  },
  description: KRATAK_OPIS,
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: "Mihajlo Stamenković",
    url: BASE_URL,
    title: `Mihajlo Stamenković — ${NASLOV}`,
    description: KRATAK_OPIS,
  },
  twitter: {
    card: "summary_large_image",
    title: `Mihajlo Stamenković — ${NASLOV}`,
    description: KRATAK_OPIS,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mihajlo Stamenković",
  jobTitle: NASLOV,
  description: KRATAK_OPIS,
  url: BASE_URL,
  email: `mailto:${EMAIL}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beograd",
    addressCountry: "RS",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Fakultet organizacionih nauka, Univerzitet u Beogradu",
  },
  knowsAbout: OBLASTI_ZNANJA,
  worksFor: {
    "@type": "Organization",
    name: "ejajti",
    url: STUDIO_URL,
    sameAs: [GITHUB_URL],
  },
  sameAs: [LINKEDIN_URL],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
